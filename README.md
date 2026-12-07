# Tizen5YouTube

**Tizen5YouTube** is a customized, standalone ad-free YouTube client packaged exclusively for **Samsung Tizen 5.0 Smart TVs**. It preserves the familiar TV interface while removing ads, translating custom settings and UI elements into Polish (when the app language is set to Polish) or English, and improving connection stability and exit behavior on Tizen 5.0.

> **Disclaimer:** Independent, unofficial, and experimental project. Not affiliated with, maintained by, or endorsed by YouTube, Google, or Samsung. YouTube is a trademark of its respective owners.

## Features

- **Ad-Free Playback:** Strips video and interface adverts before playback starts.
- **SponsorBlock:** Automatically skips sponsored segments, intros, outros, and self-promotions using community timestamps (with optional skip prompt buttons and toast notifications).
- **DeArrow:** Replaces clickbait video titles and thumbnails with community-submitted alternatives.
- **Return YouTube Dislike:** Restores dislike counts on the player's dislike button.
- **Bilingual UI (PL / EN):** Automatically switches custom settings, SponsorBlock prompts, player controls, queue shelf, long-press menu, and the exit confirmation dialog between Polish and English based on the active app language.
- **Exit Confirmation & Lifecycle Handling:** Confirms before exiting so the app does not close accidentally, dismisses the dialog cleanly before hiding/exiting, and cleans up any leftover modal state on resume.
- **Network & IPv4/IPv6 Stability:** Improves HTTP/2 transport handling, connection reliability, and local origin persistence (`127.0.0.2`) across network changes.
- **Voice & Sign-In Support:** Supports microphone voice search permissions and both QR code and manual TV sign-in.

## Instalacja na telewizorze

1. Włącz **Tryb deweloperski** na telewizorze Samsung (otwórz panel **Apps** → wpisz z pilota `12345`, włącz **Developer Mode** i podaj adres IP komputera lub telefonu).
2. Pobierz plik `Tizen5YouTube-1.0.0-tizen-5.0.wgt` z [Releases](https://github.com/wwns/Tizen5YouTube/releases) i wgraj paczkę za pomocą **Apps2Samsung** — możesz też dodać bezpośrednio to repozytorium w Apps2Samsung pod adresem:
   - Strona repozytorium: https://wwns.github.io/Tizen5YouTube/
   - URL źródła w Apps2Samsung: `https://wwns.github.io/Tizen5YouTube/repository.json.signed`
3. Po instalacji możesz zmienić **Host PC IP** w trybie deweloperskim TV z powrotem na `127.0.0.1` i zrestartować telewizor (przytrzymaj przycisk Power na pilocie ok. 5 sekund).

## Requirements

- **Node.js** >= 20 (see `.nvmrc`)
- **npm**

## Build & Test (Tizen 5.0)

Install dependencies and verify the environment:

```bash
npm ci
npm run doctor
npm run version:check
```

Build the userscript and Node 4.4.3-compatible service bundle, then run linting, typechecks, and unit tests:

```bash
npm run build
npm test
```

## Package & Audit

Build and verify the unsigned Tizen 5.0 `.wgt` widget:

```bash
npm run package
npm run audit
```

Output package:

- `release/Tizen5YouTube-tizen-5.0.wgt`

> **Note:** `npm run package` outputs an unsigned `.wgt` archive. Samsung TVs require widgets to be signed for the target device (for example via Tizen Studio or Tizen Homebrew with your Samsung TV certificate) before installation over `sdb`.

## License

This project is licensed under the **GNU General Public License v3.0** (`GPL-3.0-only`). See the [LICENSE](LICENSE) file for details.

## Credits

- Based on [SushyDev/tizen-youtube](https://github.com/SushyDev/tizen-youtube) and [andremaiqui/Tizen-YouTube-Andre-Maiqui](https://github.com/andremaiqui/Tizen-YouTube-Andre-Maiqui) (GPL-3.0).
- **Tizen5YouTube** focuses exclusively on **Samsung Tizen 5.0** and adds Polish/English UI localization across settings and player controls, exit confirmation lifecycle fixes, and pre-filtered `1280×720` / `512×512` icons.
