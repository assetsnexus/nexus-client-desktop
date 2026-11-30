# Nexus Desktop — Nexus Sandbox Preview

The cross-platform desktop client for **Nexus Agents** on
**[AssetsNexus.org](https://assetsnexus.org)** — Linux, Windows, and macOS.

> **This is a Nexus Sandbox Preview.**
> It connects to the Nexus **sandbox** region by default and is an early-access
> build: issues are expected, and you use it at your own risk, as-is, without
> warranty. Sandbox subscription plans are real charges — see the disclaimer
> shown on the sign-in screen.

## What is AssetsNexus.org / Nexus Agents?

AssetsNexus.org is the operating system for the AI economy: people, organisations,
assets, and machines on one governed stack. **Nexus Agents** are the AI employees
that live on that stack — each with its own memory/brain, tools, permissions
(RBAC), privacy classes, approvals, and skills, working alongside humans in chat,
meetings, and on real assets.

This desktop app is the **native client** for talking to those agents and for
running the parts of the stack that belong on *your* machine.

## What this client does

- **Sign in your way** — password, email code, phone code, or a QR device-link
  approved in the Nexus phone app. Full 2FA, country → region routing.
- **Chat with your agents** — the same conversation stack as the web clients, with
  VRM avatars and live voice.
- **Companion window** — an immersive popout with the agent's VRM avatar and
  realtime voice (fullscreen or split layout).
- **Meetings & rooms** — calendar-linked Nexus meeting rooms with participants,
  camera, screenshare, and a Scene tab (VR headset preview where a WebXR runtime
  is available).
- **3D avatars** — your agents are embodied as VRM avatars in the scene: gestures,
  locomotion, gaze and look-at, moods and facial expressions, clothes, and idle
  presence (breathing, weight shifts, automatic blink).
- **Scene objects & tool-call visuals** — agents place objects in the scene and
  bind them to tool calls, so a running tool shows up physically: spawn a sphere in
  front of the agent, glow or pulse it while the call is in flight, blink or fade
  it on completion, with a per-tool colour. Built-in effect clips are `glow`,
  `pulse`, `spin`, `bob`, `blink`, and `fade`, and you can define your own.
  *(Preview — the desktop wires the scene, embodiment rail, and scene objects; the
  full agent-driven tool-call visualisation is still rolling out.)*
- **Calendar** — your agenda and upcoming meetings, straight from the region.
- **Storage explorer** — browse buckets, trash, and per-file revision history, and
  revert to an earlier revision.
- **Sync** — bind a local folder to a bucket folder (two-way, download-only, or
  upload-only) with a configurable conflict policy.
- **Mounts** — project a bucket as a real filesystem directory through the optional
  native `nexus-mount` helper, with a pure-JS mirror fallback.
- **Wake words** — arm a spoken phrase per agent (or auto-map it from the agent's
  name) and let on-device speech recognition wake it, then choose what a wake does.
- **Local speech models** — run speech-to-text and text-to-speech on this machine
  (whisper.cpp / piper), or point at cloud / custom OpenAI-compatible endpoints.
  Engines unload after idle to free VRAM.
- **Local models** — register your own Ollama / ComfyUI instances and choose how
  jobs are routed across them (first available, least busy, round robin).
- **Local GPU runner (BYOK)** — expose your own GPU to your agents: a loopback TLS
  proxy registered with the region as an `edge_gpu_sidecar` provider, so you don't
  have to buy cloud tokens.
- **LAN asset agents (P2P)** — asset nodes announce themselves over mDNS
  (`_anx._tcp`); the desktop can prefer the direct LAN/intranet path to *your own*
  asset agents instead of routing through the region. Cross-region peers are never
  trusted.
- **Agent workspaces & local command skills** — a hard, main-process-enforced
  sandbox for the directories an agent may touch and the per-OS commands it may run.
- **Notifications & tray** — closing the window keeps the app running in the tray so
  it still receives messages and raises notifications.
- **17 UI languages**, including right-to-left Arabic.

## Screenshots

**Sign in — sandbox badge, four sign-in methods, country → region routing**
![Sign-in screen](docs/screenshots/login.png)

**Home — agent applets for notifications, installed apps, work, and recent files, beside the companion window**
![Home applets and companion window](docs/screenshots/nexus-desktop-home-applets.png)

**Chat — per-agent model picker, live conversation, and the companion window**
![Chat with model picker and companion](docs/screenshots/anx-desktop-chat-model-picker.png)

**Storage mounts — project a bucket folder as a local directory (FUSE helper or mirror daemon)**
![Bucket mounts](docs/screenshots/anx-desktop-storage-bucket-mounts.png)

**Local models — register your own Ollama / ComfyUI instances and pick a routing policy**
![Local models settings](docs/screenshots/anx-desktop-local-models.png)

> *Note: the client itself uses **under 500 MB of RAM**. The 40+ GB of RAM shown in
> this screenshot is the local model servers it is talking to — that memory belongs
> to your own Ollama / ComfyUI boxes, not to the app.*

**Local speech models — on-device STT/TTS engines, endpoints, and idle unload**
![Local speech models settings](docs/screenshots/anx-desktop-local-voice.png)

**Wake words — a spoken phrase per agent, custom wake words, and live detection test**
![Wake words settings](docs/screenshots/anx-desktop-local-wake-words.png)

**LAN asset agents — prefer the direct P2P path to your own asset nodes**
![LAN asset agents settings](docs/screenshots/anx-desktop-p2p.png)

## Run it

### Prebuilt (Nexus Sandbox Preview)

Grab the artifact for your OS from the latest
[release](https://github.com/assetsnexus/nexus-client-desktop/releases).

**Linux**

```bash
chmod +x Nexus-*.AppImage && ./Nexus-*.AppImage     # AppImage
sudo dpkg -i nexus-desktop_*.deb                    # Debian/Ubuntu
sudo rpm -i nexus-desktop-*.rpm                     # Fedora/RHEL
```

**macOS** — open the `.dmg` and drag Nexus to Applications. The preview build is
**unsigned**, so the first launch needs a right-click → **Open** (or
`xattr -dr com.apple.quarantine /Applications/Nexus.app`).

**Windows** — run the `Nexus Setup *.exe` installer, or launch the portable `.exe`
directly. If SmartScreen warns about an unknown publisher, choose **More info** →
**Run anyway**.

### From source

Requires **Node.js >= 18**. The shared Nexus libraries are vendored under
`vendor/@nexus/` (built from the current stable SDK tags), so a clean clone
builds with no sibling checkouts:

```bash
git clone https://github.com/assetsnexus/nexus-client-desktop.git
cd nexus-client-desktop
npm ci                # reproducible install from package-lock.json
npm run dev           # Electron + renderer dev server
```

Use `npm ci` for a clean clone. `npm install` also works, but it may rewrite
`package-lock.json` on a different OS (platform-specific optional deps), which
then blocks a later `git pull` with "local changes would be overwritten". If
that happens, discard the local lockfile and pull:

```bash
git checkout -- package-lock.json && git pull
```

```bash
npm test             # unit tests
npm run typecheck
npm run package      # electron-builder targets for the current OS
```

Package targets: `dmg`/`zip` (macOS, arm64 + x64), `nsis` installer + portable
`.exe` (Windows), `AppImage`/`deb` (Linux). The `rpm` target is opt-in via
`npm run package:rpm` because it needs the system `rpmbuild` binary
(`sudo apt-get install rpm`).

Artifacts land in `apps/desktop/release/`. Install the one for your OS:

```bash
# Linux — Debian/Ubuntu (installs to /opt/Nexus + a desktop entry)
sudo dpkg -i apps/desktop/release/nexus-desktop_*_amd64.deb

# Linux — Fedora/RHEL (only after `npm run package:rpm`)
sudo rpm -i apps/desktop/release/nexus-desktop-*.rpm

# Linux — portable AppImage (no install)
chmod +x apps/desktop/release/Nexus-*.AppImage
./apps/desktop/release/Nexus-*.AppImage

# macOS — open the dmg and drag Nexus to Applications
open apps/desktop/release/Nexus-*.dmg

# Windows — run the NSIS installer
#   apps\desktop\release\Nexus Setup *.exe
```

`npm run package` builds for the **current OS only** (cross-building a Windows
installer on Linux needs extra tooling). The native `nexus-mount` helper is
optional: without Rust/libfuse the app still packages and falls back to the
pure-JS mirror daemon.

### One-command install / update

Builds for the current OS and installs/updates the app in one step:

```bash
./install.sh          # Linux / macOS
install.cmd           # Windows (double-click or run in cmd)
```

or via npm:

```bash
npm run install:app
```

`update.sh` / `update.cmd` / `npm run update:app` are aliases — install and
update are the same operation (pull, build, install).

The script pulls the latest code, installs dependencies, builds the native
helper when Rust is available, packages with electron-builder, then installs:

| OS | Installs |
| --- | --- |
| Linux | `.deb` via `dpkg` (falls back to `.rpm` or the AppImage) |
| macOS | copies `Nexus.app` from the `.dmg` to `/Applications` |
| Windows | runs the NSIS installer (or launches the portable `.exe`) |

Flags: `--no-pull`, `--no-start`, `--build-only`, `--portable` (Linux AppImage).
The script needs Node.js >= 18; it discards a locally rewritten
`package-lock.json` before pulling, so a previous `npm install` on another OS
does not block the update.

A packaged build reads connection settings from **Settings → Connection** on
first run. To point it at a local region node without touching the UI, launch it
with an env file:

```bash
NEXUS_ENV_FILE=/abs/path/to/.env /opt/Nexus/nexus-desktop
```

#### Working on the SDK locally

The vendored `vendor/@nexus/*` packages are the current stable SDK builds. To
use local `anx-npm-modules` / `anx-libs` checkouts instead:

```bash
node scripts/link-sdk.mjs /path/to/workspace-root   # rewrites @nexus/* to local file: paths
npm install
```

Revert `apps/desktop/package.json`, `apps/cli/package.json` and
`packages/node-core/package.json` before committing.

When you refresh the vendored builds, copy each package's `dist`, delete the
`.map` files, then run `node scripts/strip-vendor-maps.mjs` so the bundles do not
keep pointing at the deleted maps (Vite otherwise logs an ENOENT source-map error
on every dev reload).

## Connection defaults

| Setting | Default |
| --- | --- |
| Region node | `NEXUS_REGION_URL` in `apps/desktop/.env` (placeholder when unset) |
| Region fallback | `NEXUS_REGION_FALLBACK_URL` in `apps/desktop/.env` (optional) |
| Gateway | same as the resolved region (gateways are not deployed yet) |
| Portal | `NEXUS_PORTAL_URL` in `apps/desktop/.env` (placeholder when unset) |

All three are overridable in **Settings → Connection**, and a custom CA (PEM) can be
supplied for local/self-signed region nodes. Copy `apps/desktop/.env.example` to
`apps/desktop/.env` and fill in the real hosts — the real URLs never land in git.

## Repository layout

```
apps/desktop        Electron app (main + preload + renderer)
apps/cli            nexus terminal client
packages/           headless cores shared with the CLI and the desktop
native/nexus-mount  optional native filesystem mount helper (Rust + FUSE)
```

## Meetings and rooms

A Nexus meeting is a calendar entry that links to a normal conversation room, so
meetings reuse the same room rails as DMs with agents. The cross-host meeting model
lives in `@nexus/meetings-core` with React/Vue adapters:

- **Meetings tab** — upcoming meetings rendered with the shared `MeetingCard`.
  Zoom/Teams/Google Meet/Webex/custom links open externally; Nexus rooms open
  in-app; in-person/custom meetings show their description.
- **Room view** — the room roster (humans + agents) projected into a
  `RoomMediaSession` and rendered with the shared `MeetingView`: video,
  participants, screenshare, and a Scene tab. Agents can be muted and have listening
  disabled, mirroring group-conversation moderation.
- **VR headset preview** — the Scene tab offers "Preview in VR headset" when the
  local WebXR runtime can start an `immersive-vr` session.

The desktop has no 3D cluster-scene renderer yet, so the Scene tab shows the room's
bound scene id; the portal renders the live cluster scene.

## License

**Nexus Open Use License v1.0** — see [LICENSE.md](LICENSE.md).

Free to use, edit, and self-host, including commercial use and building your own
custom clients in combination with AssetsNexus.org or OmniBot.ai Systems.
Self-hosted deployments are covered with no royalty and no obligation to publish
your changes.

Trademarks and access to the hosted AssetsNexus.org / OmniBot.ai Systems services
are **not** granted by the license and remain governed by their own terms.

---

Copyright © AssetsNexus.org and OmniBot.ai Systems. The Nexus Sandbox Preview is
provided as-is for early access; see the terms shown on the sign-in screen.
