# Puts a stand-in for GTA V on this computer the way Rockstar's launcher does. For tests only.
$dir = 'C:\Games\Grand Theft Auto V'
New-Item -ItemType Directory -Force $dir | Out-Null
Add-Type -OutputAssembly "$dir\PlayGTAV.exe" -OutputType WindowsApplication -ReferencedAssemblies System.Windows.Forms, System.Drawing -TypeDefinition @'
using System.Drawing;
using System.Windows.Forms;
static class Game {
  [System.STAThread]
  static void Main() {
    var f = new Form { Text = "Stand-in GTA", BackColor = Color.DarkGreen, FormBorderStyle = FormBorderStyle.None, WindowState = FormWindowState.Maximized };
    // Shows which key it got, and how often it was clicked, in its title.
    f.KeyDown += (s, e) => f.Text = "Stand-in GTA got " + e.KeyCode;
    f.MouseClick += (s, e) => f.Text = "Stand-in GTA was clicked";
    Application.Run(f);
  }
}
'@
$key = 'HKLM:\SOFTWARE\WOW6432Node\Rockstar Games\Grand Theft Auto V'
New-Item -Force $key | Out-Null
Set-ItemProperty $key InstallFolder $dir
