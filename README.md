# Factory Desktop Omarchy

> [!WARNING]
> **Deprecated:** Factory now ships an official Linux version of Factory Desktop. This unofficial port is archived and no longer maintained. Please switch to the official Linux app: **[docs.factory.com/factory-app/linux](https://docs.factory.com/factory-app/linux)**.

## Switch to the official Linux app

### Install official Factory Desktop

Factory provides an official Linux installer (x64 and ARM64) that verifies signed checksums, installs into `~/.local/share/factory-desktop`, adds a launcher to your application menu, and updates itself in-app:

```bash
curl -fsSL https://downloads.factory.ai/factory-desktop/install.sh | sh
```

For `.deb` packages (Debian/Ubuntu) and system requirements (such as a Secret Service provider on minimal window managers), see the [official Linux documentation](https://docs.factory.com/factory-app/linux) and [Factory App overview](https://docs.factory.com/factory-app/overview).

### Remove this unofficial port

If you previously installed `factory-droid-desktop`:

```bash
# 1. Quit Factory Droid Desktop, then roll back the port's browser callback registration (if enabled)
factory-callback rollback

# 2. Remove the unofficial package
sudo pacman -R factory-droid-desktop
```

This port kept its own separate profile at `${XDG_DATA_HOME:-$HOME/.local/share}/factory-droid-desktop`. Once you have signed in and confirmed everything works in the official app, you can remove that directory (or back it up first if you want to keep local state).

---

*The documentation below is preserved for historical reference only.*

Unofficial, experimental Factory Desktop port for Arch Linux and Omarchy on x86_64.

[![Factory Desktop Omarchy following Omarchy themes, animated demo](media/demo-fast.webp)](media/demo-fast.mp4)

## Features

- Separate Desktop profile. Your standalone Droid CLI stays unchanged.
- Optional Omarchy theme colors and transparency.
- Workstreams active by default, no server-side experiment gate required.
- Remote Control, enabled only when you choose.

## Droid 1.10

This port tracks Factory Desktop 1.10.0, one upstream release after the
previous ported pin. 1.10.0 adds monthly weekday schedules, a disk space
banner that names a computer's biggest consumers and offers to reclaim
space, automation runs that appear as their own row instead of the user's
message, streaming that stays smooth with several sessions open, combined
schedule phrases such as every Monday and Friday at 9am, and fixes across
models, sessions, Tasks, connectors, automations and read-only executions.
The upstream changelog lives at
[docs.factory.com/changelog/release-notes](https://docs.factory.com/changelog/release-notes#v1.10.0).
Factory presents the 1.x generation as faster, higher scoring and cheaper per
completed task than the agents around it, and publishes the benchmark behind
the claim as the figure below.

On top of the pinned release, this port fixes three visual defects against
1.10.0's own bytes. On a glassy (Follow Omarchy) window the composer no longer
paints a dark gradient band with a hard edge above it, the Orchestrator chip
renders transparent like every other chip in its row, and the model chip's
text aligns with its neighbours' line instead of sitting a fraction of a
pixel low. An opaque window keeps upstream's rendering untouched.

![Terminal-Bench 4. Left panel GPT-6.1 Sol: Droid at 57.6% for $0.79 per passed task, Codex 54.0%, OpenCode 51.0%, Devin 45.0%. Right panel Opus 5.5: Droid at 65.2% for $4.73, OpenCode 62.1%, Cursor 62.1%, Devin 59.6%, Claude Code 57.6%.](media/terminal-bench-4.png)

On the GPT-6.1 Sol panel Droid passes 57.6% of tasks at $0.79 each; Codex
reaches 54.0%, OpenCode 51.0% and Devin 45.0%. On the Opus 5.5 panel it
passes 65.2% at $4.73; OpenCode and Cursor both reach 62.1%, Devin 59.6% and
Claude Code 57.6%. In both panels Droid sits at the top of the pass-rate axis
and at the cheapest end of the cost axis. Cursor is absent from the
GPT-6.1 Sol panel because it has no access to OpenAI models.

The figure is Factory's, measured on Terminal-Bench 4. This port ships the
application unchanged and makes no benchmark claim of its own.

## Install

Requires an Arch-based x86_64 system with user namespaces enabled. Build as your regular user, not root.

```bash
sudo pacman -S --needed git base-devel nodejs npm libsecret python librsvg desktop-file-utils
git clone https://github.com/ash-eriga/factory-desktop-omarchy.git
cd factory-desktop-omarchy
npm run package:sources
SRCDEST="$PWD/build" makepkg -si
```

The build downloads the official app and applies the Linux port locally. No vendor binaries are committed.

The package is not in the AUR yet. The [AUR publishing guide](docs/aur.md) covers how the maintainer prepares the release, exports the submission and pushes it by hand. After that first push, `yay -S factory-droid-desktop` installs it and `yay -Syu` updates it. `pacman -Syu` does not update AUR packages.

## Use

Open **Factory Droid Desktop** from your app launcher or run `factory-droid-desktop`.

- Sign in through your browser and allow it to return to the app.
- For theme integration, enable **Settings → Appearance → Follow Omarchy theme**.
- For remote access, enable **Remote Control** in Settings.

## Update

Quit the app and [back up your profile](docs/update.md) first. Then run in your existing clone:

```bash
git pull --ff-only
npm run package:sources
SRCDEST="$PWD/build" makepkg -Csi
```

The app can notify you about stable releases of this port. It never installs updates automatically and does not announce pre-releases. Check manually from **File → Check for port updates…**.

## Documentation

[Update and rollback](docs/update.md) · [AUR publishing](docs/aur.md) · [Architecture](docs/architecture.md) · [Validation](docs/validation.md) · [History](docs/history.md) · [Contributing](CONTRIBUTING.md)

## Contributors

[Factory Droid](https://github.com/apps/factory-droid) contributed to implementation, testing, and review, credited as `factory-droid[bot]` in commits.

## License

The port's code is [MIT](LICENSE). Factory Desktop, Droid, and Factory marks retain their own rights. This port is not supported or endorsed by Factory. See [NOTICE](packaging/NOTICE).
