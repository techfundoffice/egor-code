# CLI reference (`egor`)

The `egor` command runs and manages EGOR Code servers, background services, remote access, threads, workflows, and diagnostics. Run `egor --help` or `egor <command> --help` for full flags.

See [Install EGOR Code](./install.md#command-line). Build this fork from source. Do not use the t3.codes installers or `npx t3`.

## Running and connecting

| Command                  | Description                                                                                                                      |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| `egor [path]` / `egor start` | Start a foreground server and open the web app (optionally in a project directory).                                              |
| `egor serve`               | Start the server without opening a browser (`--lan`, `--tailscale-serve`, `--host`, `--port`, `--base-dir`).                     |
| `egor app [path]`          | Open a directory as a project/thread in the running desktop app.                                                                 |
| `egor up`                  | Interactive setup for remote access (T3 Connect and/or LAN) plus background service (`--connect`, `--lan`, `--no-lan`, `--yes`). |
| `egor connect`             | Manage T3 Connect (`egor connect`, `status`, `login`, `logout`, `link`, `unlink`).                                                 |
| `egor status`              | Show how other devices can reach this host (`--json`).                                                                           |
| `egor pair`                | Generate a one-time pairing URL / QR code (`--tailscale`, `--scope <scope>`).                                                    |

## Background service and updates

| Command                       | Description                                                                                                                                         |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `egor service`                  | Manage the background service (`install`, `status`, `restart`, `uninstall`, `protect [--undo]`). See [Background service](./background-service.md). |
| `egor update [version]`         | Update `egor` and the service (`--channel nightly`, `--allow-downgrade`, `--yes`).                                                                    |
| `egor install` / `egor uninstall` | Install or remove the `egor` launcher and background service (keeps `~/.t3/userdata`).                                                                |

## Threads, projects, and workflows

| Command       | Description                                                                                                                                                                                                   |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `egor thread`   | Script threads on the host (`start`, `send`, `show`, `list`; supports `--wait`, `--json`, `--worktree`, `--provider`, `--model`, `--option`). See [Host scripts](./outside-agents.md#host-scripts-t3-thread). |
| `egor project`  | Manage projects on the host (e.g. `egor project add <path> --track <folder>`).                                                                                                                                  |
| `egor workflow` | Start and steer durable workflows (`start`, `list`, `show`, `resume`, `cancel`, `questions`, `signal`, `withdraw`, `hooks`, `store`). See [Workflows](./workflows.md).                                        |

## Environments, auth, themes, and policy

| Command          | Description                                                                                                                                            |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `egor environment` | Link or manage peer environments (`egor environment link <addr> --pairing-code <code> --access <mode>`, `--from <file>`).                                |
| `egor auth`        | Manage pairing codes, sessions, and T3 Connect device approvals (`pairing create`, `session list/revoke/issue`, `connect-device list/approve/revoke`). |
| `egor theme`       | Manage server-published themes (`set <id>`, `clear`, `show`). See [Appearance](./appearance.md#environment-themes).                                    |
| `egor policy`      | Validate, inspect, and generate MDM/GPO templates for [managed policies](./managed-policy.md) (`check`, `show`, `settings`, `templates`).              |

## Diagnostics and maintenance

| Command            | Description                                                                                                |
| ------------------ | ---------------------------------------------------------------------------------------------------------- |
| `egor doctor`        | Inspect database size and reclaim disk space (`--dry-run`, `--fix`).                                       |
| `egor browser setup` | One-time Linux host setup (AppArmor sandbox profile, libraries, fonts) for the headless preview browser.   |
| `egor trace summary` | Summarize local server trace latency and errors (`--since 30m`, `--limit 50`).                             |
| `egor triage`        | Launch Claude Code, Codex, or Antigravity in your terminal with the T3 triage playbook.                    |
| `egor feedback`      | Send or inspect agent feedback reports (`list [--json]`, `--kind`, `--subject`, `--expected`, `--actual`). |
