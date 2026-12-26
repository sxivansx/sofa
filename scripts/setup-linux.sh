#!/bin/sh
# Turns a Debian, Ubuntu or Mint computer into a TV. Run it as yourself, not root,
# from the folder that has the sofa program in it:
#   sh setup-linux.sh
# It installs a browser and screen mirroring, stops the screen from locking, and
# opens Sofa at login. Running it again is safe.
set -eu
say() { printf '\n%s\n' "$*"; }

[ "$(id -u)" != 0 ] || { echo "Run this as your normal user. It asks for sudo when it needs it."; exit 1; }
command -v apt-get >/dev/null || { echo "This script is for Debian, Ubuntu and Mint."; exit 1; }
here=$(cd "$(dirname "$0")" && pwd)
for f in "$here/sofa" "$here/../dist/sofa-linux-x64" "$here/../target/release/sofa"; do
  if [ -f "$f" ]; then bin=$f; break; fi
done
[ -n "${bin:-}" ] || { echo "Put the sofa program next to this script first."; exit 1; }

say "Installing screen mirroring"
sudo apt-get update -q
# The iPhone part is optional, so an old system without it still gets the rest.
sudo apt-get install -y uxplay avahi-daemon gstreamer1.0-plugins-good gstreamer1.0-plugins-bad gstreamer1.0-libav \
  || echo "Skipped: this system has no UxPlay. Everything except iPhone mirroring will work."

# Ubuntu's own Chromium is a Snap, which isn't allowed to open Sofa's folder.
browser() { command -v google-chrome-stable || command -v google-chrome || command -v brave-browser || command -v microsoft-edge-stable; }
if ! browser >/dev/null; then
  if [ "$(dpkg --print-architecture)" = amd64 ]; then
    say "Installing Google Chrome from google.com"
    tmp=$(mktemp -d)
    sudo apt-get install -y wget
    wget -q -O "$tmp/chrome.deb" https://dl.google.com/linux/direct/google-chrome-stable_current_amd64.deb
    chmod 755 "$tmp"
    sudo apt-get install -y "$tmp/chrome.deb"
    rm -r "$tmp"
  else
    say "Installing Chromium"
    sudo apt-get install -y chromium
  fi
fi

say "Installing Sofa"
mkdir -p "$HOME/.local/bin"
install -m 755 "$bin" "$HOME/.local/bin/sofa"
"$HOME/.local/bin/sofa" autostart on

if command -v gsettings >/dev/null && gsettings writable org.gnome.desktop.session idle-delay >/dev/null 2>&1; then
  say "Keeping the screen on"
  gsettings set org.gnome.desktop.session idle-delay 0 || true
  gsettings set org.gnome.desktop.screensaver lock-enabled false || true
  gsettings set org.gnome.settings-daemon.plugins.power sleep-inactive-ac-type nothing || true
fi

if command -v ufw >/dev/null && sudo ufw status | grep -q "Status: active"; then
  say "Letting phones on your network through the firewall"
  for net in 192.168.0.0/16 10.0.0.0/8 172.16.0.0/12; do
    sudo ufw allow from $net to any port 4040 proto tcp
    sudo ufw allow from $net to any port 7100:7102 proto tcp
    sudo ufw allow from $net to any port 7100:7102 proto udp
    sudo ufw allow from $net to any port 1900,5353 proto udp
  done
fi

say "Done. Start it now with:  ~/.local/bin/sofa"
echo "To make it open by itself after switching on, also turn on automatic login in the system's user settings."
