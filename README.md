<p align="center">
  <a href="https://andromon.netlify.app"><img src="docs/banner.png" alt="Andromon: your Android phone, on your computer" width="100%"></a>
</p>

<h3 align="center">Andromon: a free phone manager for Android, on Windows, macOS and Linux.</h3>

<p align="center">
  <a href="https://github.com/Deshan555/Andromon_Releases/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/Deshan555/Andromon_Releases?label=latest&labelColor=292A2C&color=9CD237"></a>
  <a href="stats/DOWNLOADS.md"><img alt="Downloads" src="https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/Deshan555/Andromon_Releases/master/stats/badge.json&labelColor=292A2C"></a>
  <img alt="License: GPL-3.0" src="https://img.shields.io/badge/license-GPL--3.0-E3F786?labelColor=292A2C">
  <img alt="No account, no ads" src="https://img.shields.io/badge/no%20account%20·%20no%20ads-E3F786?labelColor=292A2C">
</p>

<p align="center">
  <a href="#download"><b>⬇ Download</b></a>
  &nbsp;·&nbsp;
  <a href="#get-started-in-3-steps">Get started</a>
  &nbsp;·&nbsp;
  <a href="#guides-a-to-z">Guides A to Z</a>
  &nbsp;·&nbsp;
  <a href="https://andromon.netlify.app">Website</a>
  &nbsp;·&nbsp;
  <a href="https://andromon.netlify.app/guide/">Full user guide</a>
</p>

Plug in your phone, or connect over Wi‑Fi, and everything on it opens in one window: the screen, messages, photos, files, apps and more. No root and no account.

![Andromon's Overview page, with the phone's screen shown live](docs/desktop/overview.webp)

This repository holds the downloads for every release, with checksums, and the guides below. The source code is in [Andromon_PC](https://github.com/Deshan555/Andromon_PC) (desktop app) and [Andromon-android](https://github.com/Deshan555/Andromon-android) (phone app).

## Download

<!-- downloads:start -->
**Andromon 2.0.2** (build 11) · released 2026-12-05 · [release notes](https://github.com/Deshan555/Andromon_Releases/releases/tag/v2.0.2) · [changelog](CHANGELOG.md)

| System | For | Download | Size |
|---|---|---|---:|
| **Windows** | Any Windows PC: one installer for every processor | [**Andromon-Setup-2.0.2.exe**](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.2/Andromon-Setup-2.0.2.exe) | 230 MB |
|  | 64-bit Intel or AMD (most PCs) | [**Andromon-Setup-2.0.2-x64.exe**](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.2/Andromon-Setup-2.0.2-x64.exe) | 118 MB |
|  | ARM64 (Snapdragon PCs) | [**Andromon-Setup-2.0.2-arm64.exe**](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.2/Andromon-Setup-2.0.2-arm64.exe) | 113 MB |
|  | 32-bit | [**Andromon-Setup-2.0.2-ia32.exe**](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.2/Andromon-Setup-2.0.2-ia32.exe) | 97 MB |
| **macOS** | Apple silicon (M1 and newer) | [**Andromon-2.0.2-arm64.dmg**](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.2/Andromon-2.0.2-arm64.dmg) | 118 MB |
|  | Intel Mac | [**Andromon-2.0.2-x64.dmg**](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.2/Andromon-2.0.2-x64.dmg) | 125 MB |
| **Linux** | Debian, Ubuntu, Mint (.deb), 64-bit Intel or AMD | [**Andromon-2.0.2-amd64.deb**](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.2/Andromon-2.0.2-amd64.deb) | 100 MB |
|  | Debian, Ubuntu (.deb), ARM64 | [**Andromon-2.0.2-arm64.deb**](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.2/Andromon-2.0.2-arm64.deb) | 95 MB |
|  | Any distribution (AppImage), 64-bit Intel or AMD | [**Andromon-2.0.2-x86_64.AppImage**](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.2/Andromon-2.0.2-x86_64.AppImage) | 123 MB |
|  | Any distribution (AppImage), ARM64 | [**Andromon-2.0.2-arm64.AppImage**](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.2/Andromon-2.0.2-arm64.AppImage) | 124 MB |
| **Android** | Andromon Companion, the phone app | [**Andromon-Companion-2.0.2.apk**](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.2/Andromon-Companion-2.0.2.apk) | 1.3 MB |
| **Web** | The web version, to host yourself (zip) | [**Andromon-Web-2.0.2.zip**](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.2/Andromon-Web-2.0.2.zip) | 2.4 MB |

Checksums: [SHA256SUMS.txt](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.2/SHA256SUMS.txt) · every release: [Releases](https://github.com/Deshan555/Andromon_Releases/releases)
<!-- downloads:end -->

**Which one do I need?**

- **Windows:** take the first installer if you aren't sure; it works on every PC.
- **macOS:** Apple menu › About This Mac shows *Chip: Apple M…* (Apple silicon) or *Processor: Intel*.
- **Linux:** the `.deb` for Debian, Ubuntu and their relatives; the AppImage runs elsewhere after `chmod +x Andromon-*.AppImage`.
- **Android:** you don't need to download the phone app. Andromon installs it over the cable when a page needs it, and that way Android also allows the SMS and call-log permissions. The APK is here for updates by hand.

**Check a download** (optional): compare its SHA-256 with `SHA256SUMS.txt`.

```sh
shasum -a 256 Andromon-*.dmg          # macOS
sha256sum Andromon-*.AppImage         # Linux
certutil -hashfile Andromon-Setup-*.exe SHA256   # Windows
```

## Get started in 3 steps

1. **Install Andromon** on your computer from the table above and open it.
2. **Turn on USB debugging** on the phone: Settings › About phone, tap *Build number* 7 times, then Settings › System › Developer options › *USB debugging*.
3. **Plug in the cable**, click **Connect phone** in Andromon and tap **Allow** on the phone.

That's all. After the first time Andromon connects by itself when the phone is plugged in. To go without the cable, see [Connecting a phone](#connecting-a-phone).

![The Connect your phone page](docs/desktop/connect-your-phone.webp)

## Guides A to Z

Every page of Andromon (the desktop app) and every screen of Andromon Companion (the phone app), in alphabetical order. **Desktop** and **Phone** say where each one lives. *Needs the Companion* marks desktop pages that read through the phone app; Andromon offers to install it the first time you open one.

The screenshots show an Android emulator with made-up sample data.

**A** [ADB shell](#adb-shell) · [AI apps (MCP)](#ai-apps-mcp) · [App testing](#app-testing) · [Apps](#apps) · [Automations](#automations)<br>
**B** [Backup & restore](#backup--restore) · [Battery](#battery) · [Battery saver](#battery-saver)<br>
**C** [Calendar](#calendar) · [Call log](#call-log) · [Cleaner](#cleaner) · [Connecting a phone](#connecting-a-phone) · [Contacts](#contacts) · [Controls](#controls)<br>
**D** [Debloat](#debloat) · [Developer tools](#developer-tools)<br>
**F** [F-Droid](#f-droid) · [Fake location](#fake-location) · [Files](#files) · [Folder sync](#folder-sync) · [Freezer](#freezer)<br>
**H** [Hardware test](#hardware-test)<br>
**M** [Memory](#memory) · [Messages](#messages) · [Music](#music)<br>
**N** [Network](#network) · [Notifications](#notifications)<br>
**O** [Overview](#overview)<br>
**P** [PC link](#pc-link) · [Permissions](#permissions) · [Photos](#photos) · [Privileged access](#privileged-access)<br>
**R** [Recover](#recover) · [ReVanced](#revanced)<br>
**S** [Screen mirror](#screen-mirror) · [Screenshot](#screenshot) · [SD card recovery](#sd-card-recovery) · [Settings](#settings) · [Shizuku](#shizuku) · [Stats](#stats) · [Storage](#storage)<br>
**T** [Test automation](#test-automation) · [Tools](#tools)<br>
**W** [Wallpapers & tones](#wallpapers--tones) · [Welcome tour](#welcome-tour) · [Wi‑Fi transfer](#wifi-transfer)<br>
**?** [If something doesn't work](#if-something-doesnt-work)<br>

---

### ADB shell

**Desktop** · Developer › Shell (shown when Settings › Appearance › Developer mode is on)

![ADB shell](docs/desktop/adb-shell.webp)

- Runs any `adb shell` command and shows its output.
- The chips under the box are ready-made commands: battery, the app on screen, memory, storage and more.
- **Save as snippet** keeps your own commands; ↑ and ↓ walk through earlier ones.

### AI apps (MCP)

**Desktop** · Settings › AI features

![Settings › AI features](docs/desktop/settings-ai-features.webp)

Andromon has an MCP server, so AI apps such as Claude Code, Claude Desktop, Cursor, LM Studio and Open WebUI can work with the connected phone. It is off until you turn it on.

1. Open Settings › AI features and click **Turn on AI features**.
2. Switch on **Let AI apps use Andromon**. The server runs at `http://127.0.0.1:39737/mcp`, on this computer only, with a secret token.
3. Choose what AI apps may do: **Only read**, **Make changes, asking me each time** (the default) or **Make changes without asking**.
4. Switch on each kind of personal data they may see: Screen, Notifications, Messages, Contacts, Call log, Calendar, Files. All start off.
5. Copy the ready-made setup for your AI app from **Connect an AI app**.

Good to know:

- **Manage apps** and **Shell commands** are separate switches, off at first. Uninstalling an app and clearing its data always ask you in Andromon, in every mode.
- Whatever a tool returns goes to the AI app and its provider. For the most private setup, use a model that runs on your computer.
- Everything AI apps did is listed in Recent activity. [The full MCP guide →](https://andromon.netlify.app/ai/)

### App testing

**Desktop** · Developer › App testing

![App testing: performance tests](docs/desktop/app-testing-performance.webp)

| Tab | What it does |
|---|---|
| **Performance tests** | Measures startup time (cold, warm, hot), scrolling smoothness and memory over repeated use, with limits and history. |
| **Security scan** | Checks an installed app or an APK file for common problems. [Screenshot](docs/desktop/app-testing-security-scan.webp) |
| **API calls** | Shows the HTTP/HTTPS requests the phone makes, through a proxy on the computer. [Screenshot](docs/desktop/app-testing-api-calls.webp) |
| **API tester** | Send requests yourself; keep them in collections with tests. [Screenshot](docs/desktop/app-testing-api-tester.webp) |
| **Traces** | Perfetto traces, method traces and heap dumps. [Screenshot](docs/desktop/app-testing-traces.webp) |

### Apps

**Desktop** · Device › Apps  |  **Phone** · Tools › Apps

![Apps on the desktop](docs/desktop/apps.webp)

On the computer:

- **User / System / All** chooses which apps are listed; search by name or package.
- **Install:** drop an `.apk`, several split `.apk` files, or an `.apks` / `.xapk` / `.apkm` bundle on the dashed box. A preview shows the app's name, version, permissions and whether it fits the phone before anything is installed.
- **Manage** opens a panel: force stop, clear data, disable or enable, export APK, uninstall, and a switch for each runtime permission.
- **Clear app caches** frees the caches of all apps at once.

<img src="docs/phone/apps.webp" alt="Apps on the phone" width="260" align="right">

On the phone:

- Sort by size, name, install date, last update, screen time or least recently used.
- Tap an app for its version, dates, where it was installed from, sizes, screen time and last use.
- Per app: Open, App info, Play Store, **Export APK** (to `Download/Andromon/APKs`) and Uninstall.
- Tick the circles to uninstall several apps in a row. Android asks for each one.

<br clear="both">

### Automations

**Desktop** · More tools › Automations

![Automations drawn as a diagram](docs/desktop/automations-diagram.webp)

Rules that do things for you, for example *when a phone connects, copy new photos and turn on Do Not Disturb*.

1. Click **New rule**, or start from one of the [ideas](docs/desktop/automations-ideas.webp).
2. Pick **When**: a phone connects or disconnects, the battery reaches or falls to a level, or free storage falls below a level.
3. Pick **Do**: tell me, copy new photos, back up the phone, sync folder pairs, Do Not Disturb on or off, open an app, turn on the phone RAM manager, or run a shell command.

The switch on a rule pauses it, **Run now** tries it straight away, and Recent activity lists what ran. The [Rules](docs/desktop/automations-rules.webp) tab shows the same rules as a list. Rules only run while Andromon is open; closing the window keeps it running in the menu bar or tray.

### Backup & restore

**Desktop** · Files & media › Backup & restore · *Needs the Companion*

![Back up this phone](docs/desktop/backup.webp)

- **Back up:** tick what to save (contacts, messages, call log, calendar, the list of apps, app installers, photos and videos), then **Back up now**. It goes into a new dated folder on the computer. Nothing on the phone is changed.
- **Restore:** open a backup folder, see what it holds and pick the parts to put back. Only what isn't on the phone yet is added; nothing is deleted or replaced. Apps come back without their data.
- **Automatic photo copy** shows whether new photos are copied each time the phone connects. It is a rule on the [Automations](#automations) page.

![Restore from a backup](docs/desktop/backup-restore.webp)

### Battery

**Desktop** · Device › Battery health  |  **Phone** · Tools › Battery

![Battery health on the desktop](docs/desktop/battery-health.webp)

On the computer, Battery health shows the battery's health and charge cycles (where the phone reports them), its condition, the charge right now with temperature and voltage, and a chart of the charge over the last days.

<img src="docs/phone/battery.webp" alt="Battery on the phone" width="260" align="right">

On the phone:

- The green card shows the charge level and whether the phone is charging.
- **Details:** temperature, voltage, power source, health, technology and charge cycles (Android 14+).
- **History:** charts of level and temperature over 24 hours or 7 days, average drain per hour and an estimate of the time left. The app samples about every 15 minutes, so the charts fill up over time.
- **App battery use** is Android's estimate per app since the last full charge. It needs [privileged access](#privileged-access).

<br clear="both">

### Battery saver

**Phone** · Tools › Battery saver

<img src="docs/phone/saver.webp" alt="Battery saver" width="260" align="right">

Each part says what it needs and is greyed out with the reason while that is missing.

- **Battery Saver:** Android's own, which limits background activity. It can also turn on by itself below a level you choose.
- **Deep sleep now** puts the phone into Android's deep idle mode at once; **When the screen turns off** does it every time.
- **Charging:** current and power, a reminder at a charge level you choose (70–95%), a fully-charged alert and an overheating alert.
- **Awake now** lists apps that keep the phone awake, with Stop.
- **App limits:** how much Android lets each app run in the background.

Deep sleep, Awake now and App limits need [privileged access](#privileged-access). In deep sleep, notifications and syncing are delayed; calls, SMS and alarms still arrive.

<br clear="both">

### Calendar

**Desktop** · Communication › Calendar · *Needs the Companion*

![Calendar](docs/desktop/calendar.webp)

- Shows the phone's calendars one month at a time; **Today** jumps back.
- Switch single calendars on and off, search all events, click an event for its details.
- **Export .ics** saves the calendars that are switched on. **Import .ics** adds events to a calendar you choose.

### Call log

**Desktop** · Communication › Call log · *Needs the Companion*

![Call log](docs/desktop/call-log.webp)

- Filter by All / Incoming / Outgoing / Missed; search by number or name.
- **Export CSV** saves the list; **Restore…** adds the calls from such a file that aren't in the log yet.
- **Call alerts on this computer:** incoming calls pop up in Andromon with Answer, Decline and Silence. Answering picks up on the phone; you still talk on the phone.

### Cleaner

**Phone** · Tools › Cleaner

<img src="docs/phone/cleaner.webp" alt="Cleaner" width="260" align="right">

Finds files that can be deleted safely.

1. The screen scans when it opens.
2. **Junk found** lists groups: caches on shared storage, thumbnails, log and temp files, empty folders, leftovers of uninstalled apps, old installers and screenshots, duplicates and large files.
3. Tap a group to see its files and tick what you want gone. Groups that could hold something you want start unticked.
4. **Clean** deletes what is ticked, after asking once more.

Apps' private caches, usually the largest part, can't be cleared by any app on the phone. Andromon on the computer can: [Apps](#apps) › Clear app caches.

<br clear="both">

### Connecting a phone

**Desktop** · Connect phone (top right)  |  **Phone** · PC link

![Connect your phone](docs/desktop/connect-your-phone.webp)

**With a USB cable**

1. On the phone: Settings › About phone, tap *Build number* 7 times.
2. Settings › System › Developer options: turn on *USB debugging*.
3. Plug in the cable, click **Connect phone**, pick the phone, then tap **Allow** on the phone. Tick *Always allow from this computer* to skip this next time.

**Without a cable** (Android 11 and newer; both on the same Wi‑Fi)

| Way | Steps |
|---|---|
| **Easiest** | Connect once with the cable and click **Use this phone without the cable** on the Overview. Afterwards, turn on the Wi‑Fi connection in the phone app's PC link screen. |
| **QR code** | Click **Connect over Wi‑Fi**. On the phone: Developer options › Wireless debugging › *Pair device with QR code*, and scan the code Andromon shows. |
| **6-digit code** | In the same window, choose *Pair with a 6-digit code* and type the address and code from the phone. |
| **By address** | Type the IP address and port from the Wireless debugging screen. For networks that hide devices from each other. |

You pair only once. The dot next to "Andromon" in the sidebar is green while a phone is connected.

### Contacts

**Desktop** · Communication › Contacts · *Needs the Companion*

![Contacts](docs/desktop/contacts.webp)

- Click a name to edit it: name, numbers, e‑mail addresses, company, birthday, note, favourite, photo.
- **New contact** adds one. Tick contacts to delete several at once.
- **Find duplicates** groups contacts that share a number, e‑mail address or name; you choose which to keep and the others are merged into it.
- **Import vCard / Export vCard** move contacts in and out as `.vcf` files, photos included.
- **Call** dials the number on the phone, after asking.

### Controls

**Desktop** · Device › Controls

![Controls](docs/desktop/controls.webp)

Switches for the phone's own settings. Every change applies to the phone at once.

| Group | Options |
|---|---|
| **Connectivity** | Wi‑Fi, mobile data, Bluetooth, airplane mode, location |
| **Display** | Dark theme, auto-rotate, brightness, animations, show taps, screen timeout, font size, resolution and DPI (with reset) |
| **System** | Do Not Disturb, stay awake while charging, media volume |
| **Power** | Wake, lock, restart (normal, recovery, bootloader), power off |

### Debloat

**Desktop** · Device › Debloat

![Debloat](docs/desktop/debloat.webp)

Removes apps that came pre-installed.

1. **Download the list:** a community list (Universal Android Debloater Next Generation) that says what each pre-installed package does and how safe it is to remove.
2. Start with the packages rated **Recommended**. Advanced, Expert and Unsafe carry more risk.
3. **Remove** uninstalls a package for your user; **Disable** switches it off without removing it.
4. **Restore** brings back anything removed or disabled. A factory reset also brings everything back.

### Developer tools

**Desktop** · Developer › Developer (shown when Settings › Appearance › Developer mode is on)

![Developer tools: Logcat](docs/desktop/developer-logcat.webp)

| Tab | What it does |
|---|---|
| **Logcat** | Live log with level filter, search, per-app filter, pause, save and a crash finder. |
| **Dev settings** | Android's developer options as switches. [Screenshot](docs/desktop/developer-dev-settings.webp) |
| **App tools** | Per app: permissions, save APK, intents and deep links, private storage. [Screenshot](docs/desktop/developer-app-tools.webp) |
| **Capture** | Screen recordings and bug reports. [Screenshot](docs/desktop/developer-capture.webp) |
| **Performance** | Live CPU, memory and frame graphs. [Screenshot](docs/desktop/developer-performance.webp) |
| **Network** | Port forwarding and a proxy setting. [Screenshot](docs/desktop/developer-network.webp) |
| **Input** | Type text on the phone and press its keys. [Screenshot](docs/desktop/developer-input.webp) |
| **Fake location** | See [Fake location](#fake-location). |
| **Phones** | Use several phones at once. [Screenshot](docs/desktop/developer-phones.webp) |

### F-Droid

**Desktop** · More tools › F-Droid  |  **Phone** · Tools › F-Droid

![F-Droid on the desktop](docs/desktop/fdroid.webp)

Browse and install free and open-source apps from F-Droid.

1. **Download the catalogue** (about 25 MB) once; **Check for new apps** updates it later.
2. Search, pick a category, and sort by Recently updated, Newest or A to Z.
3. Click an app for its screenshots, description, permissions and F-Droid's notes about it (ads, tracking…).
4. **Install** downloads the newest stable version that fits the phone and installs it.

<img src="docs/phone/f-droid.webp" alt="F-Droid on the phone" width="260" align="right">

The phone app has its own F-Droid screen, which downloads F-Droid's list of apps to the phone (Wi‑Fi is best).

**Updates** lists the phone's apps with a newer version. Without a phone you can still browse and **Save the APK…**. An app installed from the Play Store is often signed with a different key than F-Droid's build; Android then refuses the update and the page says so.

<br clear="both">

### Fake location

**Desktop** · Developer › Developer › Fake location

![Fake location](docs/desktop/developer-fake-location.webp)

- Pick a place on the map, or search for it, and the phone reports that position.
- Open a GeoJSON file and the phone moves along the route, at walking to motorway speed or your own, with play, pause and a slider.
- The map and search come from OpenStreetMap, so they need internet.

### Files

**Desktop** · Files & media › Files

![Files](docs/desktop/files.webp)

- Browse the phone's storage starting at `/sdcard`. Click a folder to open it, **Up** to go back.
- Download files to the computer, or delete them.
- **Upload here** copies files from the computer into the open folder.

### Folder sync

**Desktop** · Files & media › Folder sync

![Folder sync](docs/desktop/folder-sync.webp)

Keeps a folder on the computer and a folder on the phone the same.

1. Click **Add a folder pair** and choose the folder on the computer and the one on the phone.
2. Choose the direction with the arrows: computer → phone, phone → computer, or both ways.
3. **Sync now** copies what is missing. The line under each pair says when it last ran and what it did.

To sync without clicking, add *Sync folder pairs* to a rule in [Automations](#automations).

### Freezer

**Phone** · Tools › Freezer

<img src="docs/phone/freezer.webp" alt="Freezer" width="260" align="right">

Stops apps that run in the background without being used. Freezing is the same as *Force stop* in Android's App info: the app stays stopped until you open it again. Nothing is uninstalled.

- **Freeze now** stops the apps that are waiting.
- **How apps are stopped:** with [privileged access](#privileged-access) (silent), the accessibility method (the app presses Force stop for you), or by hand.
- Tap an app to choose its mode: **Always**, **When unused** (7 days by default) or **Never**.
- **Automatic:** freeze when the screen turns off, or when the battery drops below a level.
- Add a *Freeze now* shortcut to the home screen or a quick-settings tile.

Apps you are using right now are skipped. Freezing an app you open many times a day costs more battery than it saves.

<br clear="both">

### Hardware test

**Phone** · Tools › Hardware

<img src="docs/phone/hardware.webp" alt="Hardware test" width="260" align="right">

A checklist of 13 guided checks. Tap **Run** on a row.

- **Display colours** and **Touch grid** find dead pixels and dead touch areas; **Multi-touch** counts fingers.
- **Speaker**, **Earpiece** and **Microphone** (records 4 seconds and plays them back; nothing is saved).
- **Vibration**, **Volume buttons**, **Flashlight**.
- **Sensors:** live values of the motion, light, proximity and other sensors.
- **Cameras**, **Wi‑Fi / Bluetooth / GPS / NFC**, **Fingerprint:** what the phone reports having.

Where the phone can tell the result, it fills it in; otherwise you tap Passed or Failed. **Share summary** sends the results as text.

<br clear="both">

### Memory

**Desktop** · Device › Memory  |  **Phone** · Tools › Memory

![Memory on the desktop](docs/desktop/memory.webp)

On the computer, everything works over the cable alone:

- The big card shows RAM in use, how much is available and a verdict. The figures follow the phone every few seconds.
- **Apps in memory** lists every app with something running, biggest first, with its state: In use, Visible, Running, Recent or Cached.
- **Stop** force-stops one app. **Free memory** ends the background apps Android would close first.

<img src="docs/phone/memory.webp" alt="Memory on the phone" width="260" align="right">

On the phone:

- The green card shows RAM in use and a verdict; **Last minute** is a live chart.
- **Running apps** lists the apps in memory with Stop, and **Free memory** closes all background apps.

The phone's running-apps list needs [privileged access](#privileged-access): Android doesn't show other apps' memory to normal apps.

<br clear="both">

### Messages

**Desktop** · Communication › Messages · *Needs the Companion*

![Messages](docs/desktop/messages.webp)

- The left column lists conversations (SMS and MMS together), newest first. Pictures in MMS open or save with a click.
- Type at the bottom and click **Send** to reply. The phone sends it as a normal SMS, so your usual charges apply. Sending MMS is not supported.
- **New message** starts a conversation with any number.
- **Export XML** saves all messages in the format the "SMS Backup & Restore" app uses; **Export CSV** saves a spreadsheet file. **Restore…** adds the messages from such an XML file that aren't on the phone yet.

### Music

**Desktop** · Files & media › Music · *Needs the Companion*

![Music](docs/desktop/music.webp)

- Tabs for Songs, Artists, [Albums](docs/desktop/music-albums.webp) and Folders.
- Click a song to play it on the computer.
- Select songs to copy them to the computer or delete them. **Add music…** copies songs to the phone.
- **Find duplicates** finds identical files.

### Network

**Phone** · Tools › Network

<img src="docs/phone/network.webp" alt="Network" width="260" align="right">

- The green card shows the connection (Wi‑Fi or mobile data) and whether the internet works. Below it: signal, IP address, gateway, DNS and whether the connection is metered.
- **Speed test** measures ping, download and upload. It uses up to about 125 MB on Wi‑Fi and 35 MB on mobile data; Settings › *Save data on speed tests* always runs the shorter test.
- **Ping** checks how fast a host answers; **DNS lookup** shows the addresses behind a name.

<br clear="both">

### Notifications

**Desktop** · Communication › Notifications · *Needs the Companion*

![Notifications](docs/desktop/notifications.webp)

1. Turn on **Phone notifications on this computer**. Andromon then gives the phone app Android's "Notification access".
2. Every notification on the phone appears here and as a pop-up.
3. Reply from the computer where the app supports it, press the notification's own buttons, dismiss one or clear all.

Mute pop-ups per app, search, and filter by app.

### Overview

**Desktop** · the first page

![Overview](docs/desktop/overview.webp)

- A picture of your phone shows its screen as it is, live.
- Beside it: the model, Android version, how it is connected, storage and memory. Click a row to copy its value.
- **Shortcuts** open the pages you use most with one click.
- **Phone links** (needs the Companion): control what is playing on the phone, send a link or text to the phone, share the clipboard, and **Find my phone**, which rings at full volume even on silent.
- **Use this phone without the cable** is the one-time Wi‑Fi setup.

### PC link

**Phone** · the screen the app opens on

<p>
  <img src="docs/phone/pc-link-not-linked.webp" alt="PC link, waiting for a computer" width="260">
  <img src="docs/phone/pc-link.webp" alt="PC link, linked" width="260">
</p>

- The green card says **Linked**, **Ready**, **Locked** or **Off**. When linked, it shows the computer's name, USB or Wi‑Fi, and for how long. **Stop the link** turns it off.
- **How to connect** lists the steps for the cable and for Wi‑Fi. After the one-time setup in Andromon, one button turns the Wi‑Fi connection on and off.
- **Quick actions:** Send files, Send clipboard, Receive files, Scan code.
- **Activity** lists what the computer did ("Read your messages", "Sent 3 files…"), newest first.
- **What the computer can read** shows which data permissions are allowed, with Allow for the missing ones.

**Lock the PC link** (Settings › PC link): choose a 4-digit PIN, and a computer can read nothing until you unlock the link on the phone, with the PIN or your fingerprint. [Settings screenshot](docs/phone/settings-pc-link.webp)

### Permissions

**Phone** · Tools › Permissions

<img src="docs/phone/permissions.webp" alt="Permissions" width="260" align="right">

Shows which apps may use sensitive things.

- One row per group: Camera, Microphone, Location, Contacts, SMS, Call log, Phone, Files and media, Notification access, Accessibility services, Device admin, Display over other apps, Install unknown apps, All files access.
- The number is how many apps are allowed.
- Tap a group to see its apps. Tap an app to open Android's App info, where you can take the permission away.
- With [privileged access](#privileged-access), the list also shows when each app last used the camera, microphone, location, contacts, SMS and call log.

<br clear="both">

### Photos

**Desktop** · Files & media › Photos · *Needs the Companion*

![Photos](docs/desktop/photos.webp)

- Filter by All / Photos / Videos and by album, sort by date or size, search by name.
- Click a picture to view it full screen; the ← → keys move on.
- Click the circle on a thumbnail (or Ctrl/⌘-click) to select. Copy the selection to a folder on the computer, or delete it.
- **Add to phone…** puts pictures from the computer into the album you are viewing.
- **Find duplicates** finds identical files and keeps the oldest copy.

### Privileged access

**Phone** · Settings › Privileged access

<img src="docs/phone/settings-privileged-access.webp" alt="Privileged access" width="260" align="right">

Some features need more rights than Android gives a normal app: Memory's running apps, the Freezer's silent freezing, Deep sleep, app limits, per-app battery use and last-use times in Permissions. The app can borrow them in three ways, each until the phone restarts:

| Way | How to turn it on |
|---|---|
| **Shizuku** | Install the free Shizuku app and start it (Andromon's [Shizuku](#shizuku) page has Start Shizuku), then tap **Grant permission** here. |
| **Andromon helper** | In Andromon on the computer: Shizuku › *Phone RAM manager*. |
| **Root** | On rooted phones: Memory › *Use root instead*. |

Whichever way is used, the app can only run a fixed list of commands. It can't touch other apps' private data.

<br clear="both">

### Recover

**Phone** · Tools › Recover

<img src="docs/phone/recover.webp" alt="Recover" width="260" align="right">

Finds deleted photos, videos and files that are still on the phone:

- Android's 30-day trash,
- the recycle folders of gallery and file-manager apps,
- thumbnail copies.

Tick the items you want and tap **Recover**. They are copied to `Download/Andromon/Recovered`; the originals are not touched.

It can't undelete anything else: a phone's built-in storage is encrypted and freed space is wiped. For a memory card, use [SD card recovery](#sd-card-recovery) on the computer. Needs All files access.

<br clear="both">

### ReVanced

**Desktop** · More tools › ReVanced

![ReVanced](docs/desktop/revanced.webp)

Patches an app with ReVanced on the computer and installs the result.

1. **Download the patcher** (about 60 MB). It needs Java 17 or newer on the computer; the page tells you if it is missing.
2. Choose an app from the phone, or drop an `.apk` file.
3. Tick the patches you want (ReVanced's own choice is pre-ticked) and set their options.
4. **Patch**, then **Install on the phone** or **Save the APK…**.

The page can also install GmsCore and ReVanced Manager. Andromon never downloads the apps themselves.

### Screen mirror

**Desktop** · Device › Screen mirror

![Screen mirror](docs/desktop/screen-mirror.webp)

Shows the phone's screen live and lets you use it with the mouse and keyboard.

- **Before starting:** quality (Fast 720p, Balanced 1080p, Sharp), the screen or a camera (Android 12+), play the phone's sound on the computer (Android 11+), and turn the phone's own screen off while mirroring.
- **While mirroring:** click = tap, drag = swipe, wheel = scroll, right-click or Esc = Back, and typing goes to the phone. Text copied on either side is shared.
- **The panel on the right:** Back, Home, Recents, volume, Power, Notifications, Rotate, Save frame, Full screen and **Record**, which saves an MP4 with picture and sound.

More options are in [Settings › Screen mirror](docs/desktop/settings-screen-mirror.webp).

### Screenshot

**Desktop** · Device › Screenshot

![Screenshot](docs/desktop/screenshot.webp)

- **Take screenshot** captures what is on the phone's screen; **Save PNG** saves it to the computer.
- Settings › Screenshot sets the picture format and size, a clean status bar, copying or saving each screenshot, and blurring personal data.

### SD card recovery

**Desktop** · More tools › SD card recovery (works without a phone)

![SD card recovery](docs/desktop/sd-card-recovery.webp)

Recovers deleted photos, videos and files from a memory card or USB stick in this computer's card reader, or from an image file of one. The work is done by [PhotoRec](https://www.cgsecurity.org/wiki/PhotoRec), which Andromon downloads the first time.

1. **Recover from:** choose the card or USB drive (only removable drives are offered), or an image file.
2. **Look for:** choose the file types, and a folder on the computer for what is found.
3. **Recover:** start, and watch it work. The card is only read, never written to.

Stop using the card until you're done: every new photo can overwrite an old one.

Reading a whole drive needs administrator rights, so your system asks for them. It can't recover from a phone's built-in storage; for that, see [Recover](#recover).

### Settings

**Desktop** · Settings  |  **Phone** · Settings

![Settings on the desktop](docs/desktop/settings.webp)

On the computer, Settings opens on a list of categories. **Search settings** finds an option on any page, and you can change it right there in the results.

| Category | What is in it |
|---|---|
| [Appearance](docs/desktop/settings-appearance.webp) | Light or dark mode, colour theme, font, collapse the sidebar, Developer mode |
| [Accessibility](docs/desktop/settings-accessibility.webp) | Text size, zoom, bold text, high contrast, button size, reduce motion, blur personal data |
| [Running in the background](docs/desktop/settings-running-in-the-background.webp) | Keep running when the window is closed; start with the computer |
| [Saving files](docs/desktop/settings-saving-files.webp) | Ask where to save each file, or use one folder |
| [Phone link](docs/desktop/settings-phone-link.webp) | Connecting, the shared clipboard, call alerts, photo copy |
| [Notifications](docs/desktop/settings-notifications.webp) | Phone notifications on this computer, pop-ups, muted apps, quick replies |
| [Wi‑Fi transfer](docs/desktop/settings-wi-fi-transfer.webp) | The transfer method, and where received files go |
| [Screen mirror](docs/desktop/settings-screen-mirror.webp) | Picture, sound, clipboard, keyboard shortcuts |
| [Screenshot](docs/desktop/settings-screenshot.webp) | Picture format and size, clean status bar |
| [ADB shell](docs/desktop/settings-adb-shell.webp) | Line wrapping, text size, command times |
| [Downloads and sources](docs/desktop/settings-downloads-and-sources.webp) | What Andromon has downloaded, from where; update or remove each |
| [This computer](docs/desktop/settings-this-computer.webp) | adb and the other tools Andromon uses |
| [AI features](docs/desktop/settings-ai-features.webp) | See [AI apps (MCP)](#ai-apps-mcp) |
| [Feedback](docs/desktop/settings-feedback.webp) | Report a bug, send feedback |
| [About and updates](docs/desktop/settings-about-and-updates.webp) | Version, update check, source code and credits |

Settings are stored on this computer only.

<p>
  <img src="docs/phone/settings.webp" alt="Settings on the phone" width="260">
  <img src="docs/phone/settings-display.webp" alt="Display settings on the phone" width="260">
  <img src="docs/phone/settings-access.webp" alt="Access settings on the phone" width="260">
</p>

On the phone: **Display** (theme, text size, contrast, blur personal data), **PC link** (start when the app opens, lock with a PIN, clear the history), **Tools** (cleaning rules, large-file size, speed-test data), **Access** (the state of each access the app uses), **Privileged access**, **Feedback**, **User guide** and **About**.

### Shizuku

**Desktop** · More tools › Shizuku

![Shizuku](docs/desktop/shizuku.webp)

Shizuku is a free app that lends other apps on the phone the rights of adb. The phone app uses it so its Freezer, Memory and Battery saver work later without the computer.

- **Start Shizuku** starts it over the connection. It keeps running after you unplug, until the phone restarts.
- **Get Shizuku** opens its download page when the phone doesn't have it.
- After the first start, give the phone app its permission: Settings › Privileged access › **Grant permission**.
- **Phone RAM manager**, below on the same page, is Andromon's own helper for phones without Shizuku.

### Stats

**Phone** · Tools › Stats

<p>
  <img src="docs/phone/stats-usage.webp" alt="Stats: usage" width="200">
  <img src="docs/phone/stats-data.webp" alt="Stats: data" width="200">
  <img src="docs/phone/stats-storage.webp" alt="Stats: storage" width="200">
  <img src="docs/phone/stats-pc-link.webp" alt="Stats: PC link" width="200">
</p>

How apps use the phone, from Android's own records. The chips at the top choose the kind; Today / 7 days chooses the time.

| Kind | What it shows |
|---|---|
| **Usage** | Screen time and how often each app was opened. Needs usage access. |
| **Data** | Mobile data and Wi‑Fi per app, and per day for the last 7 days. Needs usage access. |
| **Battery** | Each app's use since the last full charge. Needs [privileged access](#privileged-access). |
| **Storage** | App, data and cache size of every app, the biggest first. |
| **PC link** | Sessions, time linked, requests by kind, and files sent and received. Kept on the phone for 30 days. |

### Storage

**Desktop** · Files & media › Storage map  |  **Phone** · Tools › Storage

![Storage map on the desktop](docs/desktop/storage-map.webp)

On the computer, the Storage map shows how full the phone is, its biggest parts, and a map of the folders where each box is as large as the space the folder takes. Click a box to go into that folder.

<img src="docs/phone/storage.webp" alt="Storage on the phone" width="260" align="right">

On the phone:

- Folders and files are listed largest first, each with a bar for its share.
- Tap a folder to go in; Back goes up. Tap a file to open it.
- The three dots delete a file or folder after a confirmation that names its path and size. Deleted items don't go to a recycle bin.
- With an SD card, a chip at the top switches between the storages.

<br clear="both">

### Test automation

**Desktop** · Developer › Test automation

![Test automation](docs/desktop/test-automation.webp)

1. **Record** a test by using an app on the live phone picture: tap, long-press, swipe, type, Back and Home.
2. Add checks ("this text is shown"), waits and screenshots; edit and reorder steps. Steps remember buttons by their name, not their position.
3. **Run** it again whenever the app changes, or **Run all**.
4. Export an HTML report or JUnit XML. Tests can be imported and exported as JSON.

### Tools

**Phone** · Tools

<p>
  <img src="docs/phone/tools-dashboard.webp" alt="Tools: dashboard" width="260">
  <img src="docs/phone/tools-all-tools.webp" alt="Tools: all tools" width="260">
</p>

- **Dashboard** shows how the phone is doing: three rings for Health, Memory and Battery, a storage donut, the battery over the last 24 hours and screen time over the last 7 days. Tap any of them to open its screen.
- **All tools** lists every tool as a tile that shows its current state: Memory, Cleaner, Battery, Battery saver, Freezer, Network, Apps, Stats, Storage, F-Droid, Recover, Permissions and Hardware.

### Wallpapers & tones

**Desktop** · More tools › Wallpapers & tones

![Wallpapers](docs/desktop/wallpapers.webp)

- **Wallpapers** shows the phone's home-screen and lock-screen wallpapers. Drop a picture on a screen to use it there, or use **Set one picture for both…**. The arrows under each screen save the current wallpaper to the computer or set a new one.
- [**Ringtones & sounds**](docs/desktop/ringtones-and-sounds.webp) shows the phone's ringtone, notification sound and alarm sound, and lists every tone on the phone. Play a tone, save it to the computer or set it; **Add tones…** copies your own to the phone.

### Welcome tour

**Phone** · the first time the app opens

<p>
  <img src="docs/phone/welcome-tour-1.webp" alt="Welcome tour, page 1" width="200">
  <img src="docs/phone/welcome-tour-2.webp" alt="Welcome tour, page 2" width="200">
  <img src="docs/phone/welcome-tour-6.webp" alt="Welcome tour: Allow what you'll use" width="200">
  <img src="docs/phone/welcome-tour-7.webp" alt="Welcome tour: Protect the PC link" width="200">
</p>

- A short tour explains what the app does.
- **Allow what you'll use** lists the accesses the app uses, each with what it is for. Nothing there is required: each feature also asks when you first use it.
- **Protect the PC link** offers a 4-digit PIN, so a computer can read nothing until you unlock the link on the phone.
- **Skip** ends the tour; Settings › About › *Welcome tour* shows it again.

### Wi‑Fi transfer

**Desktop** · Files & media › Wi‑Fi transfer  |  **Phone** · Transfer

![Wi‑Fi transfer on the desktop](docs/desktop/wifi-transfer.webp)

Moves files between the phone and the computer over Wi‑Fi, in both directions, with no cable and no debugging.

**Computer → phone**

1. On the phone, open **Transfer › Receive** and turn on receiving.
2. On the computer, turn on the **Wi‑Fi transfer** switch. The phone appears on the radar.
3. Click the phone, or drop files on it.
4. Tap **Accept** on the phone. Files go to `Download/Andromon`.

**Phone → computer**

1. On the computer, turn on the **Wi‑Fi transfer** switch.
2. On the phone, open **Transfer › Send** and pick Files, Photos, Videos or Apps, or use Share › Andromon from any app.
3. Tap the computer in the list, then **Send**, and accept on the computer.

<p>
  <img src="docs/phone/transfer-receive.webp" alt="Transfer: receive" width="260">
  <img src="docs/phone/transfer-send.webp" alt="Transfer: send" width="260">
</p>

- Nothing listens on the network while the switches are off, and every transfer has to be accepted.
- **Direct link** has the computer join a private Wi‑Fi the phone opens for the transfer, which is faster for big files.
- If the phone doesn't find the computer, use **Enter address** or **Scan code**.

---

## If something doesn't work

| Problem | Try this |
|---|---|
| No Android phone found | Use a cable that carries data (some only charge). Check that USB debugging is on. On Windows, phones with Android 9 or older may need the maker's USB driver. |
| The phone never asks "Allow USB debugging?" | Unplug and plug in again with the phone unlocked. In Developer options, *Revoke USB debugging authorisations*, then reconnect. |
| A page says the companion is missing or outdated | Click **Install companion** (or **Update**). It takes a few seconds over the cable. |
| The phone isn't listed for Wi‑Fi | Both devices must be on the same Wi‑Fi. Wireless debugging switches itself off when the phone leaves the network or restarts: turn it on again in the phone app's PC link screen. On guest or office networks use *Connect by address*. |
| An install is refused | Look at the phone: it may be asking to allow the install. "Signed with a different key" means the app is already there from another source: uninstall it first. |
| Screen mirror has no sound | Sound needs Android 11 or newer. |

Still stuck? [Report a bug](https://github.com/Deshan555/Andromon_Releases/issues/new/choose) or ask in [Discussions](https://github.com/Deshan555/Andromon_Releases/discussions).

## More

- [Changelog](CHANGELOG.md): every release, newest first
- [Download counts](stats/DOWNLOADS.md)
- [Website](https://andromon.netlify.app) · [Full user guide](https://andromon.netlify.app/guide/) · [AI apps (MCP)](https://andromon.netlify.app/ai/)
- Source code: [Andromon_PC](https://github.com/Deshan555/Andromon_PC) · [Andromon-android](https://github.com/Deshan555/Andromon-android) · [Andromon_Web](https://github.com/Deshan555/Andromon_Web)

<p align="center"><sub>Free and open source (GPL-3.0). No account, no ads, no analytics.</sub></p>
