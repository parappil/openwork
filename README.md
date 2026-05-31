# OpenWork (Custom Workspace Fork)

> OpenWork is an open-source alternative to Claude Cowork/Codex (desktop app), powered by OpenCode primitives.

This custom fork introduces advanced capabilities including multi-agent orchestration, interactive workflow wizards, automated recipe templates, and seamless local LLM configuration.

---

## 🚀 Key Features Added in this Fork

### 1. Swarm Orchestrator
* Implements multi-agent orchestration (`apps/app/src/react-app/domains/session/sync/swarm-orchestrator.ts`) allowing multiple specialized agents to coordinate and execute tasks collaboratively.
* Manages shared context, agent handoffs, and synchronized timelines during execution.

### 2. Workflow Wizard
* Added a visual, step-by-step interactive wizard (`apps/app/src/react-app/domains/session/surface/workflow-wizard.tsx`) to guide users through configuring and running complex automated tasks.

### 3. Recipe Manager & Recipes View
* Introduces a **Recipes** UI (`apps/app/src/react-app/domains/settings/pages/recipes-view.tsx`) for saving, managing, and instantiating repeatable workflow templates.
* Pre-loaded with recipe schemas (`recipe-data.ts`) to easily bootstrap common developer tasks in one click.

### 4. Custom settings Views
* **Connections View**: Manage credentials, MCP connections, and external API keys.
* **Models View**: Select and configure LLM providers.
* **Agents View**: Configure system prompts and permissions for specialized agents.

### 5. Automated Ollama Integration
* Includes an auto-configuration utility (`update-ollama.js`) that queries your local Ollama server, retrieves all downloaded models, and automatically writes the configuration to `~/.config/opencode/opencode.json` with `@ai-sdk/openai-compatible`.

---

## Architecture (high-level)

- In **Host mode**, OpenWork runs a local host stack and connects the UI to it.
  - Default runtime: `openwork` (installed from `openwork-orchestrator`), which orchestrates `opencode`, `openwork-server`, and optionally `opencode-router`.
  - Fallback runtime: `direct`, where the desktop app spawns `opencode serve --hostname 127.0.0.1 --port <free-port>` directly.

When you select a project folder, OpenWork runs the host stack locally using that folder and connects the desktop UI.

---

## Quick Start

### Requirements

- Node.js + `pnpm`
- Rust toolchain (for Tauri)
- Tauri CLI: `cargo install tauri-cli`
- OpenCode CLI installed and available on PATH: `opencode`

### Local Dev Prerequisites

Ensure these are installed and active in your shell:
- Node + pnpm (repo uses `pnpm@10.27.0`)
- **Bun 1.3.9+** (`bun --version`)
- Xcode Command Line Tools (macOS)

### Install Dependencies

```bash
pnpm install
```

### Configure Ollama (Local LLM)
Ensure Ollama is running (`ollama serve`), then generate the LLM provider configuration automatically:
```bash
node update-ollama.js
```

### Run (Desktop)

```bash
pnpm dev
```

---

## Project Structure

* `apps/app/` - SolidJS frontend UI
* `apps/desktop/` - Electron desktop wrapper
* `apps/orchestrator/` - Host orchestrator and CLI
* `apps/server/` - Workspace server handling session files, custom agents, and plugins
* `packages/openwork-ui-mcp/` - Built-in MCP servers for UI and state control
* `update-ollama.js` - Helper utility for syncing local Ollama models

---

## License

MIT — see `LICENSE`.
