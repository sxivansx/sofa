# Sofa

Turn any computer and a spare screen into a smart TV. Your phone is the remote.

![Sofa on the TV](site/img/tv-home.jpg)

## Get it

You need Chrome, Edge, Brave or Chromium on the computer. Windows already has Edge.

### Windows

1. Download [Sofa.exe](https://github.com/sxivansx/sofa/releases/latest/download/Sofa.exe) and open it.
2. If Windows says it protected your PC, click **More info**, then **Run anyway**.
3. Click **Allow** when it asks about the network, so your phone can connect.

### Mac

1. Download [Sofa-mac.zip](https://github.com/sxivansx/sofa/releases/latest/download/Sofa-mac.zip), open it, and drag **Sofa** into Applications.
2. Open Sofa. The first time, macOS blocks it. Click **Done**.
3. Go to **System Settings > Privacy & Security**, scroll down and click **Open Anyway**.

### Linux

On Ubuntu, Debian or Mint, paste this into a terminal:

```bash
wget -qO- https://github.com/sxivansx/sofa/releases/latest/download/setup-linux.sh | sh
```

It installs everything, including a browser if there isn't one, and opens Sofa when the computer starts. Then run `~/.local/bin/sofa`.

On other systems, download [sofa-linux](https://github.com/sxivansx/sofa/releases/latest/download/sofa-linux), then run `chmod +x sofa-linux && ./sofa-linux`.

### Then, on your phone

Your phone has to be on the same Wi-Fi as the TV.

**iPhone.** Point the camera at the code on the TV and open the link. There is no app to install. To keep it handy, tap **Share**, then **Add to Home Screen**. The first time you open it from there, tap **Get a code** and type the four digits the TV shows.

**Android.** Scan the code the same way, or use the app, which is in beta. Download [Sofa.apk](https://github.com/sxivansx/sofa/releases/latest/download/Sofa.apk) on your phone, open it, and allow the install when Android asks. It finds the TV by itself and asks for the code on the screen. Then you can tap **Share** in YouTube and pick **Play on the TV**.

To close Sofa, press Alt+F4, or Cmd+Q on a Mac.

## Use it

![The phone app](site/img/phone.jpg)

- **Play something.** Type a song, a video or a show on your phone and tap it. It plays on the TV.
- **Play your games.** Games you installed from Steam, Epic, GOG, Ubisoft, Rockstar or Xbox show up by themselves. Missing one? Add it in Settings on the phone, under **Games**. Play with a keyboard or a game controller. To come back, press Home on the phone, or on Windows hold Back and Start on the controller.
- **Use a game controller as the remote.** Plug one in and move around with it, in Sofa and in your apps.
- **Sign in without the fuss.** When the TV shows a box to type in, your phone is ready to type, with Next and Previous to move between boxes.
- **Change the computer's settings.** Open Wi-Fi, Bluetooth, display and sound from the TV or the phone. On a Mac, allow Sofa under Accessibility first, and on Linux install `xdotool`.
- **Get free games.** Pick one under **Get games**, such as SuperTuxKart or 0 A.D., and Sofa downloads it. On a Mac this needs [Homebrew](https://brew.sh), and on Linux it needs Flatpak.
- **Lie back.** Tap the remote icon for arrows, volume and a trackpad. In the Android app, your phone's own volume buttons work too.
- **Play from your phone.** Photos, videos and music, straight from your gallery.
- **Cast.** Sofa shows up in the Cast button of the YouTube app, and in many Android gallery and video apps.
- **Pass the aux.** Friends scan a second code and add videos to the queue. They can't touch anything else.
- **Watch your own videos.** Anything in the computer's Movies or Videos folder, with subtitles, from where you stopped.
- **Live TV**, from your own channel list.
- **When nobody is watching**, it is a clock with your photos and the weather.

![The phone as a controller](site/img/controller.jpg)

There are two home screens, one like a TV and one like a games console. Sofa asks which one you want each time it starts. You can switch later in the Settings row on the TV, or in Settings on the phone.

![The console home screen](site/img/tv-console.jpg)

To make Sofa offer itself when you plug in a TV, open Settings on the phone and set **When it starts** to **Ask when a TV is plugged in**.

## If something is wrong

| What happens | What to do |
|---|---|
| The phone can't connect | Check it is on the same Wi-Fi, and that you allowed Sofa on the network |
| Netflix looks soft | Streaming services limit quality in computer browsers. Sofa can't change that |
| A video file won't play | MP4 and WebM work best. Many MKV files don't |
| Nothing opens | Install Chrome, then open Sofa again |

Use Sofa on your home Wi-Fi. Anyone with the code on the TV can control it.

## Coming next

- An old Android phone as the TV box, in place of the computer
- The phone as a controller for installed games

## Credits

Shows from [TVmaze](https://www.tvmaze.com) (CC BY-SA). Game pictures from Steam and [Flathub](https://flathub.org). Weather data by [Open-Meteo.com](https://open-meteo.com) (CC BY 4.0). Type is Google Sans (OFL). Icons are Material Symbols (Apache 2.0). Hairpin is drawn with [three.js](https://threejs.org) (MIT). The Earth photo is by NASA. Logos and show pictures belong to their owners, and Sofa isn't connected with any of them.

Sofa itself is free under the [MIT licence](LICENSE).

Want to change the code? See [docs/building.md](docs/building.md).
