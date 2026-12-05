<p align="center">
  <a href="https://github.com/getvibemoney/ai-distribution-skill"><img alt="AI distribution — agent skill" src="assets/banner.svg" width="100%"></a>
</p>

<div align="center">
  <strong>An agent skill that puts your product inside AI assistants.</strong><br>
  It checks what AI can read, adds a thin MCP server that reuses your own code, lists it in the directories, and tracks every step.
</div>

<p align="center">
  <a href="https://opensource.org/licenses/MIT"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-6B4CFF?style=flat-square"></a>
  <img alt="Agent Skills" src="https://img.shields.io/badge/format-Agent%20Skills-FF4FA3?style=flat-square">
  <img alt="MCP" src="https://img.shields.io/badge/MCP-Streamable%20HTTP-FF9F2E?style=flat-square">
  <img alt="Zero dependencies" src="https://img.shields.io/badge/check.mjs-0%20deps-2A2A36?style=flat-square">
</p>

<p align="center">
  <a href="#install"><b>Install</b></a> ·
  <a href="#what-it-does">What it does</a> ·
  <a href="#where-to-list">Where to list</a> ·
  <a href="#live-example">Live example</a> ·
  <a href="README.ru.md">По-русски</a> ·
  <a href="https://getvibemoney.com/?utm_source=github&utm_medium=readme&utm_campaign=ai-distribution"><b>GetVibeMoney</b></a>
</p>

---

## Why

People no longer only search; they ask an assistant, *"find me X"* or *"calculate Y"*, and the assistant
calls the tools it knows. If your product is one of those tools, you get users without paying for ads.

|  | Before | After |
|---|---|---|
| How people find you | Google → your site → sign-up | "Claude, find…" → the assistant calls your server |
| What the AI knows about you | whatever it crawled, maybe stale | live answers from your own data, each with a link back |
| Where you are listed | nowhere | MCP Registry, Claude, ChatGPT, Perplexity, Smithery… |
| How you know it works | you guess | a status table plus tool-call counts |

## What it does

<p align="center"><img alt="Readable → Callable → Listed → Measured" src="assets/flow.svg" width="100%"></p>

| Step | Your agent… | You… |
|---|---|---|
| **1 · Readable** | checks `llms.txt`, whether robots.txt lets AI bots in, and the Markdown pages | read the ✅/❌ table |
| **2 · Callable** | adds `/mcp` with 2–4 read-only tools that call your **existing** functions (official SDK, stateless) | approve the diff |
| **3 · Listed** | prepares `server.json`, the descriptions, screenshots and forms for every directory | sign in and say "yes" before each submit |
| **4 · Measured** | keeps `docs/AI_DISTRIBUTION.md` up to date and re-runs the checks after each deploy | watch the numbers |

The checker has zero dependencies:

```bash
node check.mjs site https://example.com        # ✅ /llms.txt  ✅ robots lets AI bots in
node check.mjs mcp  https://example.com/mcp    # ✅ initialize  ✅ tools/list: search, get, calculate
node check.mjs registry example                # ✅ official MCP Registry: com.example/app@1.0.0
```

## Install

| Agent | Command |
|---|---|
| Claude Code (plugin) | `/plugin marketplace add getvibemoney/ai-distribution-skill` then `/plugin install ai-distribution` |
| Any agent (Claude Code, Codex, Cursor, Gemini CLI…) | `npx skills add getvibemoney/ai-distribution-skill` |
| Manual | copy `skills/ai-distribution/` into `~/.claude/skills/` (or `~/.agents/skills/`) |
| claude.ai | zip `skills/ai-distribution/` → Settings → Capabilities → Skills → Upload |

Then tell your agent: *"Make this product AI-distributable."*

## Where to list

| Priority | Where | Why |
|---|---|---|
| 1 | Official MCP Registry | one listing that many clients and directories read |
| 2 | Claude connectors directory | appears inside Claude for every user |
| 3 | ChatGPT apps | the largest assistant audience |
| 4 | Perplexity · Grok · Le Chat · Manus | search-first assistants |
| 5 | Smithery · Glama · mcp.so · PulseMCP · Composio · Cursor | developer directories, often a single sign-in |
| 6 | awesome-mcp-servers | one pull request each |

The skill never submits anything on its own. Every listing is public, so it asks you before each one.

## Live example

[GetVibeMoney](https://getvibemoney.com/?utm_source=github&utm_medium=readme&utm_campaign=ai-distribution), a database of founder interviews with verified revenue, was built with this skill.
Its `/mcp` endpoint is about 60 lines and exposes `search_cases`, `get_case` and `calculate`. All three reuse the site's own
JSON-API filters, Markdown pages and calculators.

## Principles

- **Reuse, never re-implement.** The MCP tools are thin wrappers over the code your site already runs.
- **Read-only first.** Public data needs no auth, which means a faster review and nothing to leak.
- **Every answer links back.** That link is the traffic.
- **One source of truth.** One status table, re-checked after every deploy.

## License

MIT © GetVibeMoney
