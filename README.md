# Tizen5YouTube

**Tizen5YouTube** is a customized, standalone YouTube client packaged for **Samsung Tizen 5.0 Smart TVs**. It preserves the familiar TV interface while removing ads and adding quality-of-life enhancements, network stability fixes, and platform compatibility improvements for Tizen 5.0.

> **Disclaimer:** Independent, unofficial, and experimental project. Not affiliated with, maintained by, or endorsed by YouTube, Google, or Samsung. YouTube is a trademark of its respective owners.

## Features

- **Ad-Free Playback:** Blocks YouTube video and interface ads for a clean, uninterrupted TV viewing experience.
- **SponsorBlock:** Automatically skips sponsored segments, intros, outros, and self-promotions using community-submitted timestamps.
- **DeArrow:** Replaces clickbait video titles and thumbnails with community-sourced alternatives.
- **Return YouTube Dislike:** Restores dislike counts on videos using the Return YouTube Dislike API.
- **Network & IPv4/IPv6 Stability:** Improves connection reliability across IPv4 and IPv6 environments, HTTP/2 transport handling, and network route changes to prevent freezes or unresponsive states during reconnects and long sessions.
- **Voice & Microphone Search:** Supports microphone permissions and remote voice search integration on compatible Tizen 5.0 TVs and remotes.
- **TV Sign-In Support:** Supports both QR code authentication from another device and manual email/password login via remote control, with stable local origin persistence across network changes.

## Requirements

- **Node.js** >= 20 (see `.nvmrc`)
- **npm**

## Build & Package (Tizen 5.0)

Install dependencies and check the environment:

```bash
npm install
npm run doctor
```

Run checks, build, and test:

```bash
npm run version:check
npm run build
npm test
```

Package the unsigned Tizen 5.0 `.wgt` widget and audit the output:

```bash
npm run package
npm run audit
```

The packaged widget is written to:

- `release/Tizen5YouTube-tizen-5.0.wgt`

> **Note:** `npm run package` produces an unsigned `.wgt` archive. Samsung TVs require widgets to be signed for the target device (for example, via Tizen Homebrew or Tizen Studio with your Samsung TV certificate) before installation.
