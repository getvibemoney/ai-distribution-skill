---
name: ai-distribution
description: Get any product found and used inside AI assistants (Claude, ChatGPT, Perplexity, Grok, Cursor, Composio and MCP directories). Audits what agents can read (llms.txt, .md pages, API), adds a thin read-only MCP server that reuses the product's own code, lists it in the official MCP Registry and app directories, and tracks status in docs/AI_DISTRIBUTION.md. Use when the user says AI distribution, MCP server, connector, "be in ChatGPT/Claude", app directory, mcptop, or launches any product.
---

# AI distribution

Assistants now pick tools for people. A product that sits **inside** them (an MCP server, a connector,
an app) gets users without ads. Work in this order: closest to first money first.

```
Readable  →  Callable  →  Listed  →  Measured
llms.txt     /mcp          registries   tool calls, AI referrals
```

## 0. Is it time? (decide before building)
A server with nothing to answer is an empty shop window: big directories review usefulness and reject it,
and a weak first listing is hard to fix. Ship the MCP when real content exists (for a catalog: ~10+ real
items; for Claude and ChatGPT directories: enough that every tool returns something useful). Until then do
only the cheap layer: llms.txt, .md pages, robots, webmaster verification, and park the code in a branch.

## 1. Audit (read only, 2 min)
```
node check.mjs site https://example.com        # llms.txt, robots lets AI bots in, .md pages
node check.mjs mcp  https://example.com/mcp    # initialize + tools/list + tool descriptions
node check.mjs registry example                # already in the official MCP Registry?
```
Write the results into `docs/AI_DISTRIBUTION.md` (template at the end).

## 2. Build one thin MCP server: reuse, never re-implement
- Library: the official `@modelcontextprotocol/sdk` (MIT). On Workers, Deno, Bun or Next.js use
  `WebStandardStreamableHTTPServerTransport` with `sessionIdGenerator: undefined` and
  `enableJsonResponse: true`. That makes it stateless: no Durable Objects, no sessions. Express projects use `StreamableHTTPServerTransport`.
- 2–4 **read-only** tools (`annotations: { readOnlyHint: true }`), named as verbs a user would say: `search_*`, `get_*`, `calculate`.
  Each tool calls the function the site already uses (its JSON API filter, its Markdown twin, its calculator), so there is no second copy of the logic.
- Every answer ends with a link back to the product page, because that link is the traffic.
- Public data needs no auth, which makes the directory review easier. Private data needs OAuth 2.1, so add it later and only if it is needed.
- Minimal shape (~40 lines in total):
```ts
const s = new McpServer({ name: 'Brand', version: '1.0.0' });
s.registerTool('search_items', { description: '…what, for whom, returns links', inputSchema: { q: z.string().optional() },
  annotations: { readOnlyHint: true } }, async ({ q }) => ({ content: [{ type: 'text', text: await existingSearch(q) }] }));
const t = new WebStandardStreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
await s.connect(t); return t.handleRequest(request);   // route: ALL /mcp
```
- Useful, not junk (pattern of Postiz, Product Hunt, Calendly, TrustMRR): a no-login read tier first;
  cover one real task end to end, not only lookup; write actions (apply, book, subscribe) return a
  prefilled link or a draft the person confirms, never a silent write; small, cached, bounded answers.
- Verify it with `node check.mjs mcp <url>` and with `npx @modelcontextprotocol/inspector`.
- Open-source the server: public repo, MIT licence, one-click deploy in the README. Every copy someone else deploys links to you.

## 3. List it. Each submission is a public action, so ask the user once per item
Go big first. Find the current submit page with a web search; never guess a form URL.

| # | Where | How |
|---|---|---|
| 1 | Official MCP Registry | `mcp-publisher` CLI + `server.json` (below). Domain name `com.example/app` is verified by an HTTP file on your site. Many clients read this registry |
| 2 | Claude connectors directory | Anthropic form: remote MCP, privacy policy, support contact, tool annotations |
| 3 | ChatGPT apps | OpenAI Apps SDK submission (MCP based) |
| 4 | Perplexity, Grok, Mistral Le Chat, Manus | their connector / MCP pages |
| 5 | Smithery, Glama, mcp.so, PulseMCP, Composio, Cursor directory | sign in with GitHub, add the URL |
| 6 | awesome-mcp-servers lists | one pull request each |
| 7 | Rank check | mcptop.com |

Listing in the MCP Registry does **not** put you inside Claude or ChatGPT: each has its own submission
(Claude: paid plan, developer portal, every tool needs `title` + `readOnlyHint`/`destructiveHint`, tested in
MCP Inspector and as a custom connector). Russian-speaking audience: check Yandex Alice AI plugins.

`server.json` for a remote server:
```json
{ "$schema": "https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json",
  "name": "com.example/app", "title": "…", "description": "…", "version": "1.0.0",
  "websiteUrl": "https://example.com", "remotes": [{ "type": "streamable-http", "url": "https://example.com/mcp" }] }
```

Who does what: the agent prepares the texts, `server.json`, screenshots and the privacy link, fills in the forms, and updates the tracker.
The user signs in, accepts the terms, and says "yes" before each submit.

## 4. Track and measure
`docs/AI_DISTRIBUTION.md` is the one source of truth:
```
| Channel | Status ✅🟡❌ | Link | Date | Next step |
```
Re-run the three checks after every deploy. Measure tool calls in the server logs and visits whose `utm_source` or referrer comes from an AI client.


---
Made by [GetVibeMoney](https://getvibemoney.com/?utm_source=github&utm_medium=skill&utm_campaign=ai-distribution): founder interviews with verified revenue.
