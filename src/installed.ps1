# What Windows knows about installed games and programs, as one line of JSON.
$ErrorActionPreference = 'SilentlyContinue'
$ProgressPreference = 'SilentlyContinue'
[Console]::OutputEncoding = New-Object Text.UTF8Encoding $false
$games = @(); $programs = @()
function Plain($s) { ($s -replace '[^\p{L}\p{N}]', '').ToLower() }

foreach ($root in 'HKLM:\SOFTWARE\WOW6432Node', 'HKLM:\SOFTWARE') {
  foreach ($k in Get-ChildItem "$root\Rockstar Games") {
    $dir = (Get-ItemProperty $k.PSPath).InstallFolder
    if (-not $dir -or $k.PSChildName -match 'Launcher|Social Club') { continue }
    # Their own starter if there is one, or else the biggest program there.
    $exes = Get-ChildItem -LiteralPath $dir -Filter *.exe
    $exe = $exes | Where-Object Name -like 'Play*' | Select-Object -First 1
    if (-not $exe) { $exe = $exes | Sort-Object Length -Descending | Select-Object -First 1 }
    if ($exe) { $games += @{ name = $k.PSChildName; from = 'Rockstar Games'; open = $exe.FullName; dir = $dir } }
  }
  foreach ($k in Get-ChildItem "$root\GOG.com\Games") {
    $p = Get-ItemProperty $k.PSPath
    if ($p.exe -and -not $p.dependsOn) { $games += @{ name = $p.gameName; from = 'GOG'; open = $p.exe; dir = $p.path } }
  }
  foreach ($k in Get-ChildItem "$root\Ubisoft\Launcher\Installs") {
    $dir = (Get-ItemProperty $k.PSPath).InstallDir
    if ($dir) { $games += @{ name = (Split-Path $dir.TrimEnd('/', '\') -Leaf); from = 'Ubisoft'; open = "uplay://launch/$($k.PSChildName)/0"; dir = $dir } }
  }
}

$menu = @(Get-StartApps | Where-Object { $_.Name -notmatch 'uninstall|readme|manual|website' })
foreach ($drive in Get-PSDrive -PSProvider FileSystem) {
  foreach ($d in Get-ChildItem -LiteralPath "$($drive.Root)XboxGames" -Directory) {
    $app = $menu | Where-Object { (Plain $_.Name) -eq (Plain $d.Name) } | Select-Object -First 1
    if ($app) { $games += @{ name = $app.Name; from = 'Xbox'; open = "shell:AppsFolder\$($app.AppID)"; dir = $d.FullName } }
  }
}

# The desktop first, because a shortcut there also says which folder the game is in.
$shell = New-Object -ComObject WScript.Shell
foreach ($desk in [Environment]::GetFolderPath('Desktop'), [Environment]::GetFolderPath('CommonDesktopDirectory')) {
  foreach ($f in Get-ChildItem -LiteralPath $desk -File | Where-Object Extension -in '.lnk', '.url') {
    $dir = $null
    if ($f.Extension -eq '.lnk') {
      $target = $shell.CreateShortcut($f.FullName).TargetPath
      if ($target -like '*.exe' -and $target -notlike "$env:windir\*") { $dir = Split-Path $target }
    }
    $programs += @{ name = $f.BaseName; open = $f.FullName; dir = $dir }
  }
}
foreach ($a in $menu) { $programs += @{ name = $a.Name; open = "shell:AppsFolder\$($a.AppID)" } }
# Windows can be slow to add a new program to the list above, but its shortcut is there at once.
foreach ($start in [Environment]::GetFolderPath('Programs'), [Environment]::GetFolderPath('CommonPrograms')) {
  foreach ($f in Get-ChildItem -LiteralPath $start -Filter *.lnk -File -Recurse | Where-Object BaseName -notmatch 'uninstall|readme|manual|website') {
    $programs += @{ name = $f.BaseName; open = $f.FullName }
  }
}

@{
  steam = (Get-ItemProperty 'HKCU:\Software\Valve\Steam').SteamPath
  data = $env:ProgramData
  games = $games
  programs = $programs
} | ConvertTo-Json -Depth 4 -Compress
