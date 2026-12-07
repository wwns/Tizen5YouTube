# Tizen5YouTube Patch Notes (Tizen 5.0)

## v1.0.0 — Tizen 5.0 Standalone Release

### Project Identity & Target Platform
- Rebranded and scoped exclusively for **Tizen5YouTube** targeting **Samsung Tizen 5.0** (`required_version="5.0"`, package ID `Tizen5Yt50`).
- Uses the Samsung Cobalt YouTube container slot (`com.samsung.tv.cobalt-yt`) with the Node 4.4.3-compatible legacy service bundle (`service/dist-legacy/index.js`).
- Version numbers across `package.json`, `service/package.json`, `package-lock.json`, `tizen.config.json`, and `app/config.xml` are validated with `npm run version:check`.

### Manual Login & Userscript Injection
- `rewriteBody` recognizes `/cors-bypass/https://www.youtube.com/tv...` (supporting both `youtube.com` and `www.youtube.com` followed by `/`, `?`, `#`, or end of URL), ensuring HTML returned during manual login flows receives userscript injection.
- `/tv_config` remains excluded from body rewriting.

### Stable Local Origin on Tizen 5.0
- Maintains loopback host `127.0.0.2` as the stable local proxy origin on Tizen 5.0 so cookies and `localStorage` persist even when the TV's Wi-Fi or LAN IP address changes.

### Container Shutdown & Persistence
- Relaunch/shutdown waits 1,500 ms before terminating application contexts, giving Cobalt an extra window to flush cookies and `localStorage` state.

### Settings Panel Fix
- Fixed empty gray panels on settings action rows (`Segments to skip`, `Ask before skipping`, `Tube launcher`, `Counts as watched at`, `Hide them on`, `Page to open`) by restricting `NOTE_ROWS` template wrapping in `mods/settings/settingComponents.js` to `ytlr-setting-boolean-renderer` toggles (used by SponsorBlock, DeArrow, and Return YouTube Dislike).
