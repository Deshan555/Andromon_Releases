# Changelog

Every Andromon release, newest first. Written by the build; don't edit by hand.

## v2.0.2 (build 11) · 2026-12-05

Andromon 2.0.2 has a redesigned Overview that shows your phone's screen live, clearer step-by-step pages, fake-location routes and a refreshed phone app.

### New

- **Live Overview**: the home page is built around a picture of your phone showing its screen as it is, with its details, storage and memory, eight shortcuts and Phone links.
- **Fake location routes**: open a GeoJSON file and the phone moves along it, at walking to motorway speed or your own, with play, pause and a slider.
- **AI apps can manage apps** (MCP): a new Manage apps switch in Settings › AI features, off at first, lets AI apps close, turn off or on, uninstall and restore apps, clear their data and change permissions. Uninstalling and clearing data always ask you in Andromon.
- **Automations diagram**: see each rule as a branch from what triggers it.
- **Choose the font** in Settings › Appearance: Poppins, DM Sans or your computer's own.

### Changed

- **Developer mode**: Test automation, App testing, Developer and Shell show when Settings › Appearance › Developer mode is on. It stays on if you already had that group open.
- ReVanced, F-Droid, Shizuku, Automations, SD card recovery and Wallpapers & tones are in a folded More tools group in the sidebar.
- Andromon now shares the phone with Android Studio's adb instead of closing it. Settings › Phone link › Keep other programs off the phone brings back the old behaviour.
- Backup & restore and SD card recovery are now step by step.
- Redesigned Folder sync, Storage map and Notifications pages.
- New app and tray icons.

### Fixed

- Over Wi‑Fi, some phones failed about half of the requests with "Socket open failed", and the phone app seemed not to be running.
- A lost Wi‑Fi connection could leave the phone app unable to answer the computer.
- Reopening the phone app from the computer starts the link again.

### Removed

- Ask your phone (the Ollama assistant) and voice typing. AI access (MCP) stays.

### Phone app 2.0.2

- New launcher icon, with a Santa hat from 22 to 28 December.
- Redesigned PC link screen, and a status card on each tool screen.
- Redesigned Transfer, which now sends videos and apps too.
- The app can follow the computer's colour theme.
- How-to texts moved to Settings › User guide, opened from Guide buttons.
- Stats moved from the bottom bar to Tools.
- Direct link has a switch.

### Every change

#### Desktop and web

- Release 2.0.2 with companion 2.0.2 (`c285fc5`)
- Release 2.1.0 with companion 2.1.0 (`581b989`)
- Fix Screen mirror failing to start from the Overview (`b8fe2af`)
- Retake the user guide screenshots of every page (`d91fa76`)
- Follow a GeoJSON route in Fake location (`0ab982e`)
- Add smoke tests that drive the app from source (`18614d7`)
- Make the sidebar text smaller (`0f328a7`)
- Let people choose the app's font (`cdb0d61`)
- Make Phone links three compact cards with icon buttons (`d950357`)
- Show the Overview shortcuts on light grey tiles (`fa7b0c6`)
- Draw the Overview's phone as tall as its card (`8b8035d`)
- Show the phone's screen live on the Overview (`d6bd8c8`)
- Redesign the Overview around a picture of the phone (`85b7e18`)
- Draw automations as a diagram (`4db7d9e`)
- Show SD card recovery as three steps (`cc030e8`)
- Show Backup & restore as steps (`8300f9b`)
- Redesign Folder sync (`dafe1bb`)
- Redesign the Storage map (`d583c17`)
- Hide the album and sort menus until there are photos (`c692c95`)
- Tidy the Notifications page (`02da984`)
- Use new app and tray icons (`3e274ec`)
- Add Developer mode and a folded More tools group to the sidebar (`cda11cc`)
- Send ADB service names with a closing NUL (`2e5ca94`)
- Share the phone with Android Studio's adb instead of closing it (`22b69cc`)
- Move the app's styles out of index.html into renderer/css (`312c19e`)
- Split app.js into modules (`96a3e80`)
- Stamp every build with the commit it was made from (`5cb5e39`)
- Send the colour theme to the phone's companion (`d0465b3`)
- style: update backup UI styles and add icon support to backup tiles (`11a148f`)
- Let AI apps manage the phone's apps through MCP (`9ed4c34`)
- Remove Ask your phone (`0924466`)
- Remove voice typing (`1ca3674`)

#### Phone app 2.0.2 (build 14)

- Add store screenshots for F-Droid and Google Play (`7312576`)
- Retake the user guide screenshots of every screen (`b9be17a`)
- Redesign Transfer, and send videos and apps too (`2ca012d`)
- Show the PC link as a picture of the laptop and this phone (`b68b203`)
- Open the other tools with their own status card and Guide buttons (`5790f14`)
- Redesign Battery, Saver, Network, Cleaner and Freezer as dashboards (`858dfad`)
- Add a shared status card for the tools, and redesign Memory on it (`b7abdfa`)
- Show which git commit a build was made from (`12c93d1`)
- Give the app a new launcher icon, with a Christmas-week version (`3bffe91`)
- Turn Direct link on and off with a switch (`f5828e7`)
- Move how-to text into a new Settings › User guide (`167f304`)
- Show the Health gauge like Memory and Battery (`1ef5110`)
- Make the PC link card compact, with a two-way progress bar (`471b75c`)
- Follow the computer's colour theme (`6a21685`)
- Animate the PC link card while a computer is linked (`818eeb1`)
- Rework the PC link screen around the link's state (`8cb9cb2`)
- Take Stats out of the bottom bar (`9eb0184`)
- Revert "Float the bottom bar" (`a9e0671`)
- Float the bottom bar (`d279eac`)
- Keep settings reads and scheduling off the first screen (`1ab0d7e`)
- Find main-thread stalls in debug builds; let release builds be profiled (`446b986`)
- Don't let silent PC connections block the link (`28b1ab8`)
- Start the link when Andromon reopens the app that is already open (`ee4aa54`)

### Downloads

- Linux x64 (deb): [Andromon-2.0.2-amd64.deb](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.2/Andromon-2.0.2-amd64.deb), 104.5 MB
- Linux arm64 (AppImage): [Andromon-2.0.2-arm64.AppImage](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.2/Andromon-2.0.2-arm64.AppImage), 130.1 MB
- Linux arm64 (deb): [Andromon-2.0.2-arm64.deb](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.2/Andromon-2.0.2-arm64.deb), 99.4 MB
- macOS arm64 (dmg): [Andromon-2.0.2-arm64.dmg](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.2/Andromon-2.0.2-arm64.dmg), 124.2 MB
- macOS x64 (dmg): [Andromon-2.0.2-x64.dmg](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.2/Andromon-2.0.2-x64.dmg), 131.4 MB
- Linux x64 (AppImage): [Andromon-2.0.2-x86_64.AppImage](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.2/Andromon-2.0.2-x86_64.AppImage), 128.9 MB
- Android (apk): [Andromon-Companion-2.0.2.apk](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.2/Andromon-Companion-2.0.2.apk), 1.4 MB
- Windows arm64 (exe): [Andromon-Setup-2.0.2-arm64.exe](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.2/Andromon-Setup-2.0.2-arm64.exe), 118.1 MB
- Windows ia32 (exe): [Andromon-Setup-2.0.2-ia32.exe](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.2/Andromon-Setup-2.0.2-ia32.exe), 102.2 MB
- Windows x64 (exe): [Andromon-Setup-2.0.2-x64.exe](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.2/Andromon-Setup-2.0.2-x64.exe), 124.0 MB
- Windows (exe): [Andromon-Setup-2.0.2.exe](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.2/Andromon-Setup-2.0.2.exe), 241.3 MB
- Web (zip): [Andromon-Web-2.0.2.zip](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.2/Andromon-Web-2.0.2.zip), 2.5 MB

The web build runs in Chrome or Edge: unzip it and upload the files to any static host.

## v2.0.1 (build 10) · 2026-11-30

A new version of the phone app.

### Phone app 2.0.1

- Report a bug and Send feedback no longer close the app on Android 8.

### Desktop

- Comes with phone app 2.0.1 and offers to update the phone app on connected phones.

### Every change

#### Desktop and web

- Release 2.0.1 with companion 2.0.1 (`2835b76`)

#### Phone app 2.0.1 (build 13)

- Fix the lint errors that failed the companion build (`fc14bcb`)

### Downloads

- Linux x64 (deb): [Andromon-2.0.1-amd64.deb](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.1/Andromon-2.0.1-amd64.deb), 108.5 MB
- Linux arm64 (AppImage): [Andromon-2.0.1-arm64.AppImage](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.1/Andromon-2.0.1-arm64.AppImage), 135.5 MB
- Linux arm64 (deb): [Andromon-2.0.1-arm64.deb](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.1/Andromon-2.0.1-arm64.deb), 103.3 MB
- macOS arm64 (dmg): [Andromon-2.0.1-arm64.dmg](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.1/Andromon-2.0.1-arm64.dmg), 130.6 MB
- macOS x64 (dmg): [Andromon-2.0.1-x64.dmg](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.1/Andromon-2.0.1-x64.dmg), 137.8 MB
- Linux x64 (AppImage): [Andromon-2.0.1-x86_64.AppImage](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.1/Andromon-2.0.1-x86_64.AppImage), 134.3 MB
- Android (apk): [Andromon-Companion-2.0.1.apk](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.1/Andromon-Companion-2.0.1.apk), 1.5 MB
- Windows arm64 (exe): [Andromon-Setup-2.0.1-arm64.exe](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.1/Andromon-Setup-2.0.1-arm64.exe), 121.2 MB
- Windows ia32 (exe): [Andromon-Setup-2.0.1-ia32.exe](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.1/Andromon-Setup-2.0.1-ia32.exe), 105.3 MB
- Windows x64 (exe): [Andromon-Setup-2.0.1-x64.exe](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.1/Andromon-Setup-2.0.1-x64.exe), 127.2 MB
- Windows (exe): [Andromon-Setup-2.0.1.exe](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.1/Andromon-Setup-2.0.1.exe), 247.6 MB
- Web (zip): [Andromon-Web-2.0.1.zip](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.1/Andromon-Web-2.0.1.zip), 7.6 MB

The web build runs in Chrome or Edge: unzip it and upload the files to any static host.

## v2.0.0 (build 9) · 2026-11-30

Andromon 2.0 is the biggest update yet: new AI features that run on your own computer, automations, search across everything, and a fresh look for most pages.

### New

- **AI features** (off until you turn them on in Settings › AI features):
  - **Ask your phone**: a built-in assistant that answers questions about your phone and acts on it. It runs on your own computer with [Ollama](https://ollama.com), so nothing leaves it. Open it with Ctrl/⌘ + J.
  - **Voice typing**: speak instead of typing in messages, notification replies, the screen mirror and any text field (Ctrl/⌘ + Shift + Space). Speech becomes text on this computer with Whisper.
  - **AI access (MCP)**: lets AI apps such as Claude Desktop, Claude Code, LM Studio and Cursor use the connected phone. You choose what they may see and whether they must ask before making changes.
- **Automations**: rules that run on their own when a phone connects or disconnects, the battery or free storage reaches a level, a notification arrives, an app is installed, the phone joins a Wi‑Fi network, or at a time of day. They can alert you, copy new photos, back up the phone, sync folders, turn on Do Not Disturb, open an app and more.
- **Search everything** (Ctrl/⌘ + K): one box that finds pages, settings and quick actions, and, with a phone connected, its apps, files, contacts and messages.
- **Runs in the background**: closing the window keeps Andromon running in the menu bar or system tray, so automations and AI access keep working. It can also start with your computer.
- **Wallpapers & tones**: save the phone's home and lock screen wallpapers or set new ones from this computer, and play, save, add and choose its ringtones, notification and alarm sounds.
- **Photo editor** (Photos › Edit): rotate, flip, crop, and adjust brightness, contrast, saturation and warmth, all on this computer.
- **Custom colour theme**: pick any colour and Andromon makes matching light and dark shades that stay readable.

### Improved

- Settings are sorted into categories, each on its own page, like on a phone.
- Reworked Files, Notifications, Wi‑Fi transfer and Controls pages. Controls now has Quick actions.
- Music has a ten-band equalizer with presets.
- Andromon asks in a confirmation dialog before anything is deleted or changed.
- Toolbars use icons that show their name when you point at them, and empty lists show a picture.
- Report a bug and Send feedback have moved into Settings.
- Andromon is now licensed under GPL-3.0, like the phone app.

### Phone app 2.0

- Lets Andromon on the computer save and set the phone's wallpapers.
- Reworked Transfer screen.
- Report a bug and Send feedback on their own page in Settings.

### Every change

#### Desktop and web

- Skip onnxruntime-node's CUDA download in the release build (`85faf41`)
- Release 2.0.0 with companion 2.0.0 (`655ad20`)
- Put a version's own release notes above its list of commits (`0809f83`)
- Make AI features opt-in, and add voice typing (`fc7f53b`)
- Keep running in the menu bar or system tray (`7b60d53`)
- Add Ask your phone: a private assistant with Ollama (`d7fa288`)
- Start the companion on the Wallpapers page and try again when it's unreachable (`d72514d`)
- Add a Wallpapers & tones page (`a4fa877`)
- Describe the new and reworked pages in the README (`c53f0de`)
- Mark the Developer tools as beta (`618238d`)
- Give Test automation tabs and icon buttons (`2442d23`)
- Show a picture on empty lists (`960f694`)
- Move Feedback into Settings, and show Downloads only while one runs (`18731b7`)
- Group the buttons at the top into one row of icons (`f8a0ac1`)
- Rework the Wi‑Fi transfer page (`606bf29`)
- Add a photo editor (`3476932`)
- Rework the Notifications page (`4a93ca6`)
- Rebuild the Controls page and add Quick actions (`784559d`)
- Add AI access: an MCP server for AI apps (`e5ceec6`)
- Add Search everything (Ctrl/Cmd + K) (`6f6890c`)
- Add an Automations page (`36f1210`)
- Rework the Files page (`bb106b3`)
- Add an equalizer and icon toolbar to Music (`7ff11c8`)
- Add icon buttons that name themselves, and page tabs (`970b209`)
- Ask in a confirmation dialog instead of two-click buttons (`2d8ff90`)
- Add a custom colour theme (`6465560`)
- Sort Settings into categories, each on its own page (`11f367e`)
- Add a design guide for the desktop app (`f1a59b1`)
- feat: automate publishing issue templates and enabling discussions in releases repo (`09321f2`)
- Add Report a bug and Send feedback, which open GitHub filled in (`a419b76`)
- feat: add automated daily download stats workflow and script (`f004d0f`)
- feat: add automated release download statistics tracking and reporting (`02b67d4`)
- Say Linux in the README's opening line (`195c5de`)
- License Andromon under GPL-3.0, like the companion app (`2fe1e6d`)

#### Phone app 2.0.0 (build 12)

- Rework the Transfer screen (`1238a75`)
- Give Feedback its own page in Settings (`28a85d1`)
- Add wallpaper methods for the PC's Wallpapers & tones page (`38d627f`)
- Add Report a bug and Send feedback to Settings › About (`178c1cf`)
- Add a UI and theming guide for the companion app (`a6b3c55`)
- Point the README's downloads to Andromon_Releases (`8decb9d`)

### Downloads

- Linux x64 (deb): [Andromon-2.0.0-amd64.deb](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.0/Andromon-2.0.0-amd64.deb), 108.5 MB
- Linux arm64 (AppImage): [Andromon-2.0.0-arm64.AppImage](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.0/Andromon-2.0.0-arm64.AppImage), 135.5 MB
- Linux arm64 (deb): [Andromon-2.0.0-arm64.deb](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.0/Andromon-2.0.0-arm64.deb), 103.3 MB
- macOS arm64 (dmg): [Andromon-2.0.0-arm64.dmg](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.0/Andromon-2.0.0-arm64.dmg), 130.6 MB
- macOS x64 (dmg): [Andromon-2.0.0-x64.dmg](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.0/Andromon-2.0.0-x64.dmg), 137.8 MB
- Linux x64 (AppImage): [Andromon-2.0.0-x86_64.AppImage](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.0/Andromon-2.0.0-x86_64.AppImage), 134.3 MB
- Android (apk): [Andromon-Companion-2.0.0.apk](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.0/Andromon-Companion-2.0.0.apk), 1.5 MB
- Windows arm64 (exe): [Andromon-Setup-2.0.0-arm64.exe](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.0/Andromon-Setup-2.0.0-arm64.exe), 121.2 MB
- Windows ia32 (exe): [Andromon-Setup-2.0.0-ia32.exe](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.0/Andromon-Setup-2.0.0-ia32.exe), 105.3 MB
- Windows x64 (exe): [Andromon-Setup-2.0.0-x64.exe](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.0/Andromon-Setup-2.0.0-x64.exe), 127.2 MB
- Windows (exe): [Andromon-Setup-2.0.0.exe](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.0/Andromon-Setup-2.0.0.exe), 247.6 MB
- Web (zip): [Andromon-Web-2.0.0.zip](https://github.com/Deshan555/Andromon_Releases/releases/download/v2.0.0/Andromon-Web-2.0.0.zip), 7.6 MB

The web build runs in Chrome or Edge: unzip it and upload the files to any static host.

## v1.0.5 (build 5) · 2026-11-19

### Desktop and web

- Release 1.0.5 with companion 1.0.5 (`97f5aad`)
- Record the phone app's version from the APK that is shipped (`bc8f0c7`)
- Deploy the web version to Netlify with each release, or on its own (`c4eabf9`)

### Phone app 1.0.5 (build 11)

- Check Andromon_Releases for a newer companion and install it when the person agrees (`85d1d4a`)
- Add a switch to show or hide LeakCanary's Leaks icon in debug builds (`858ee85`)
- Make Not now as big as Use fingerprint on the fingerprint offer (`5595bbe`)
- Offer the PC link lock in the welcome tour (`4ed046e`)
- Add a PIN and fingerprint lock for the PC link (`f64a63a`)
- Show the tour's pictures without a box and use a round arrow button (`0f9a5e3`)
- Retake the Tools screenshot with the chart Dashboard (`3cab795`)
- Make the Tools Dashboard charts only (`261fc47`)
- Split Tools into Dashboard and All tools tabs (`76f79e7`)
- Drop the PC link's "All set" badge and the unused splash robot (`4fc5f71`)
- Chart the Cleaner's junk by group and what is selected (`0bbb0a0`)
- Show fewer badges: drop the ones that repeat what the screen already says (`7bd8a0d`)
- Show placeholder rows and progress circles while screens load (`1684a36`)
- Turn the Tools hero card into a carousel that moves on every 10 seconds (`30d262d`)
- Draw the progress rings with a thicker stroke (`fae64ae`)
- Collect the app's permissions in the tour and ask where they're needed (`6a781a5`)
- Give the welcome tour light haptic feedback (`e6431bf`)
- Show the logo with a progress bar for five seconds at start (`a20e541`)
- Retake the guide's screenshots on a real phone (`f664a0d`)
- Keep the PC link stopped after Stop (`0dd4fc2`)
- Add a welcome tour for the first start (`33cea15`)
- Show the Andromon logo while the app starts (`7eaf924`)
- Add Blur personal data, so screenshots are safe to share (`c89186f`)
- Open on PC link, with Transfer, Tools and Stats in the bottom bar (`75727d0`)
- Fix smaller problems in Battery saver, Finish setup, Memory, Apps and Cleaner (`c2676bf`)
- Keep the PC link answering while streams are open (`b4e9a93`)
- Update all F-Droid apps in one go (`86e4bac`)
- Watch the clipboard for Andromon's clipboard sync (`cd17ec8`)
- Find similar photos for Andromon (`be5691e`)
- Show battery capacity, and give Andromon the battery's health (`94f6728`)
- Prepare the F-Droid listing and say where to get the app (`eb2da40`)
- Add F-Droid: browse and install apps from F-Droid's catalogue (`1f1c0ad`)
- Add Recover: deleted photos and files still on the phone (`12594bf`)
- Keep crash reports on the phone (`e84570f`)
- Let automation apps switch the link, Wi-Fi receive and the Freezer (`30eb485`)
- Show DNS records in Network › Look up (`23b8b51`)
- Show the trackers in an app's code (`2a6436f`)
- Make and open zip archives in Storage (`4381332`)
- Add Scan code to Send (`99bf396`)
- Encrypt the Wi-Fi transfer key with the Android Keystore (`37bdaf8`)
- Start the privileged helper as root through libsu (`2ed8fe7`)
- Let the PC link start again after it is turned off (`7752b0a`)
- Split Settings into pages and trim the bottom bar (`636a8c8`)
- Rename the app to Andromon Companion (`7277207`)
- Say in the README where to download the builds (`9256e21`)

### Downloads

- Linux x64 (deb): [Andromon-1.0.5-amd64.deb](https://github.com/Deshan555/Andromon_Releases/releases/download/v1.0.5/Andromon-1.0.5-amd64.deb), 104.6 MB
- Linux arm64 (AppImage): [Andromon-1.0.5-arm64.AppImage](https://github.com/Deshan555/Andromon_Releases/releases/download/v1.0.5/Andromon-1.0.5-arm64.AppImage), 129.9 MB
- Linux arm64 (deb): [Andromon-1.0.5-arm64.deb](https://github.com/Deshan555/Andromon_Releases/releases/download/v1.0.5/Andromon-1.0.5-arm64.deb), 99.5 MB
- macOS arm64 (dmg): [Andromon-1.0.5-arm64.dmg](https://github.com/Deshan555/Andromon_Releases/releases/download/v1.0.5/Andromon-1.0.5-arm64.dmg), 125.1 MB
- macOS x64 (dmg): [Andromon-1.0.5-x64.dmg](https://github.com/Deshan555/Andromon_Releases/releases/download/v1.0.5/Andromon-1.0.5-x64.dmg), 132.4 MB
- Linux x64 (AppImage): [Andromon-1.0.5-x86_64.AppImage](https://github.com/Deshan555/Andromon_Releases/releases/download/v1.0.5/Andromon-1.0.5-x86_64.AppImage), 128.7 MB
- Android (apk): [Andromon-Companion-1.0.5.apk](https://github.com/Deshan555/Andromon_Releases/releases/download/v1.0.5/Andromon-Companion-1.0.5.apk), 1.5 MB
- Windows arm64 (exe): [Andromon-Setup-1.0.5-arm64.exe](https://github.com/Deshan555/Andromon_Releases/releases/download/v1.0.5/Andromon-Setup-1.0.5-arm64.exe), 117.8 MB
- Windows ia32 (exe): [Andromon-Setup-1.0.5-ia32.exe](https://github.com/Deshan555/Andromon_Releases/releases/download/v1.0.5/Andromon-Setup-1.0.5-ia32.exe), 101.9 MB
- Windows x64 (exe): [Andromon-Setup-1.0.5-x64.exe](https://github.com/Deshan555/Andromon_Releases/releases/download/v1.0.5/Andromon-Setup-1.0.5-x64.exe), 123.7 MB
- Windows (exe): [Andromon-Setup-1.0.5.exe](https://github.com/Deshan555/Andromon_Releases/releases/download/v1.0.5/Andromon-Setup-1.0.5.exe), 240.7 MB
- Web (zip): [Andromon-Web-1.0.5.zip](https://github.com/Deshan555/Andromon_Releases/releases/download/v1.0.5/Andromon-Web-1.0.5.zip), 2.2 MB

The web build runs in Chrome or Edge: unzip it and upload the files to any static host.

## v1.0.4 (build 2) · 2026-11-19

### Desktop and web

- Release from the automation branch; the release branch is gone (`9863b7e`)
- Publish a release when a new version is pushed to the automation branch (`ff51d2c`)
- Remove the GitHub Actions build; releases are built in Andromon_Releases (`cfd3511`)
- Publish releases in Andromon_Releases, built from the release branch (`1e88e2f`)
- Let the release manifest link downloads and commits to separate repositories (`8d9f412`)
- Build a new release by itself when the version in package.json changes (`65d136a`)
- Keep the release manifest and notes in build/ out of git (`0d9650d`)
- List the phone app and web build in the release manifest and changelog (`b685db9`)
- Offer the 32-bit Windows build its own installer in the update check (`7099546`)
- Keep web build zips in build/ out of git (`9671407`)
- Release 1.0.4 with companion 1.0.4 (`96203a4`)
- Keep the installers release.py makes in build/ (`06139ee`)
- Bundle companion 0.35.0 (`330c10d`)

### Phone app 0.29.0

- Check and build the app with GitHub Actions (`6df021b`)
- Point the hints to Droid Desk's Shizuku page (`52c7ebd`)
- Add a user guide with screenshots (`af538d8`)
- Replace the launcher icon with the robot artwork (`f332c50`)
- Add accessibility options to Settings: text size, high contrast, bold text, reduce motion (`bc2f92e`)
- Add the Freezer and Battery saver tools (`c3ff0c1`)
- Add privileged access through Shizuku (`fd10aa1`)
- Dock the bottom bar, simplify the PC link screen, add a design guide (`bc80fa1`)
- Switch the app's icons to Lucide outlines (`ca4138d`)
- Droid Desk Companion: Android helper app for Droid Desk (`5cd2077`)

The list shows the phone app's latest commits, not everything before it.

### Downloads

- Linux x64 (deb): [Andromon-1.0.4-amd64.deb](https://github.com/Deshan555/Andromon_Releases/releases/download/v1.0.4/Andromon-1.0.4-amd64.deb), 104.4 MB
- Linux arm64 (AppImage): [Andromon-1.0.4-arm64.AppImage](https://github.com/Deshan555/Andromon_Releases/releases/download/v1.0.4/Andromon-1.0.4-arm64.AppImage), 129.9 MB
- Linux arm64 (deb): [Andromon-1.0.4-arm64.deb](https://github.com/Deshan555/Andromon_Releases/releases/download/v1.0.4/Andromon-1.0.4-arm64.deb), 99.3 MB
- macOS arm64 (dmg): [Andromon-1.0.4-arm64.dmg](https://github.com/Deshan555/Andromon_Releases/releases/download/v1.0.4/Andromon-1.0.4-arm64.dmg), 125.1 MB
- macOS x64 (dmg): [Andromon-1.0.4-x64.dmg](https://github.com/Deshan555/Andromon_Releases/releases/download/v1.0.4/Andromon-1.0.4-x64.dmg), 132.3 MB
- Linux x64 (AppImage): [Andromon-1.0.4-x86_64.AppImage](https://github.com/Deshan555/Andromon_Releases/releases/download/v1.0.4/Andromon-1.0.4-x86_64.AppImage), 128.7 MB
- Android (apk): [Andromon-Companion-1.0.4.apk](https://github.com/Deshan555/Andromon_Releases/releases/download/v1.0.4/Andromon-Companion-1.0.4.apk), 1.5 MB
- Windows arm64 (exe): [Andromon-Setup-1.0.4-arm64.exe](https://github.com/Deshan555/Andromon_Releases/releases/download/v1.0.4/Andromon-Setup-1.0.4-arm64.exe), 117.8 MB
- Windows ia32 (exe): [Andromon-Setup-1.0.4-ia32.exe](https://github.com/Deshan555/Andromon_Releases/releases/download/v1.0.4/Andromon-Setup-1.0.4-ia32.exe), 101.9 MB
- Windows x64 (exe): [Andromon-Setup-1.0.4-x64.exe](https://github.com/Deshan555/Andromon_Releases/releases/download/v1.0.4/Andromon-Setup-1.0.4-x64.exe), 123.7 MB
- Windows (exe): [Andromon-Setup-1.0.4.exe](https://github.com/Deshan555/Andromon_Releases/releases/download/v1.0.4/Andromon-Setup-1.0.4.exe), 240.7 MB
- Web (zip): [Andromon-Web-1.0.4.zip](https://github.com/Deshan555/Andromon_Releases/releases/download/v1.0.4/Andromon-Web-1.0.4.zip), 2.2 MB

The web build runs in Chrome or Edge: unzip it and upload the files to any static host.

Every build of the `release` branch, newest first. Written by the build; don't edit by hand.

## v0.1.0 (build 4) · 2026-11-19

- Add a Memory page: RAM in use, apps in memory, Stop and Free memory (`008937d`)
- Use less memory in long sessions (`15eee26`)
- Save screen recordings and files from the phone straight to disk (`566f534`)
- Bundle the companion with the new welcome tour look (`319b7c3`)
- Bundle the companion with the chart Dashboard (`c73ab24`)
- Bundle the companion with the Tools tabs (`cba6585`)
- Bundle companion 0.34.0 (`87442c3`)
- Add a web build ready to upload to a static host (`cfcfd70`)
- Retake the user guide screenshots on a real phone (`a9c8793`)
- Leave the PC link off when it was stopped on the phone (`b29f5dc`)
- Show a start-up splash with the logo and a progress bar (`2683498`)
- Show screenshots full screen (`6f01905`)
- Add a media player for videos and music (`fa7ce6e`)
- Blur personal data in phone screenshots (`362c0c9`)
- Blur personal data in the Andromon window (`cf4a192`)
- Add app zoom, smaller buttons and icon-only buttons to Accessibility (`e0842b5`)
- Add a Repair desk for phone repair shops (hidden for now) (`d8a3a5f`)
- Find photos that look alike (`705ff4e`)
- Add Folder sync between this computer and the phone (`732517e`)
- Add a Battery health page (`de5a728`)
- Add a Storage map page (`aab1ac4`)
- Lock backups with a password (`b962ae5`)
- Share the clipboard both ways while a phone is connected (`5c3f312`)
- Add keyboard shortcuts for the mirror's controls (`6656782`)
- Mirror extra phones in small windows of their own (`74d3b7e`)
- Install apps and copy files dropped on the mirrored screen (`71ff101`)
- Tell the phone which computer it is linked to (`1bbc9b1`)
- Add a script that builds, signs and checks the installers (`e1bd2b3`)
- Show a code the phone can scan to find this computer (`78976d8`)
- Put the mirror controls around the phone's screen, with Auto quality (`ed7c828`)
- Pin the sidebar to the window's left edge (`211745f`)
- Show what to set up first when running as a web page (`d3ffbad`)
- Connect phones by themselves and keep other adb programs off them (`0f1c99b`)
- Add an SD card recovery page (PhotoRec) (`5a85b5b`)
- Show an app's screenshots on the F-Droid page (`7b0ddcd`)
- Add accessibility settings (`c38cc5a`)
- Rename the app to Andromon (`ff8c7b6`)
- Show a progress bar while files are copied, uploaded or downloaded (`2f155d9`)

## v0.1.0 (build 3) · 2026-11-15

- Say in the README where to download the builds (`feddcf1`)
- Show Connect phone and Connect over Wi-Fi as icon buttons (`1d98db9`)
- Pick the fake location on a map, with place search (`e0d319f`)
- Move the options to Settings and rebuild the Files, Screenshot and Shell pages (`0e94d14`)
- Replace the system's select menus with the app's own dropdown (`09c6254`)
- Use icon buttons to call or text a number in Contacts (`ae40116`)
- Show the optional tools this computer has, and offer them at install (`1c5c41b`)
- Show nearby devices on a radar on the Wi-Fi transfer page (`4c8871f`)
- Give backup & restore and Shizuku their own pages (`41305b1`)

## v0.1.0 (build 2) · 2026-11-15

- Add an update check: find a newer build, download its installer and open it (`8c8adca`)
- Use the changes since the previous build as the release's description (`6751db4`)

## v0.1.0 (build 1) · 2026-11-15

- Build macOS, Windows and Linux installers on pushes to the release branch (`fd4d69c`)
- Add a user guide with screenshots (`c78b7a9`)
- Update the app icon (`0f4805c`)
- Keep the API tester's side panel below the fixed header (`6cfc7d1`)
- Add a Settings page: appearance, mirror defaults, save folders, downloads and sources (`f4bfcb3`)
- Add a download manager: progress, speed, cancel and history from a header button (`12d82da`)
- Brand the installers: app icon, DMG background, Windows setup pictures (`5ae0326`)
- Add an F-Droid page: browse and install free and open-source apps (`b8d2ec4`)
- Add a ReVanced page: patch an app on the computer and install it (`a181a70`)
- Add a Start Shizuku card to the Overview (`ed72bed`)
- Bundle Droid Desk Companion 0.29.0 (`40c921e`)
- Redesign the window: brand colours, new Overview and Screen mirror, Lucide icons (`4da8db7`)
- Droid Desk: Android phone manager for Windows and macOS (`5c67842`)

First build recorded here: the list shows the latest commits, not everything before it.
