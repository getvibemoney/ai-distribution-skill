// AI-distribution check: `site <url>` (llms.txt, robots, .md), `mcp <url>` (initialize + tools/list), `registry <name>` (official MCP Registry).
const [mode, raw] = process.argv.slice(2);
if (!['site', 'mcp', 'registry'].includes(mode) || !raw) { console.log('usage: check.mjs site|mcp <url> | registry <name>'); process.exit(2); }
const url = raw.replace(/\/$/, '');
const row = (ok, name, note = '') => console.log(`${ok ? '✅' : '❌'} ${name}${note ? '  ' + note : ''}`);
let fails = 0; const mark = (ok, ...a) => { if (!ok) fails++; row(ok, ...a); };

if (mode === 'registry') {
  const r = await fetch(`https://registry.modelcontextprotocol.io/v0/servers?search=${encodeURIComponent(raw)}&limit=5`).then((x) => x.json()).catch(() => ({ servers: [] }));
  const hits = r.servers.map((x) => `${x.server.name}@${x.server.version}`);
  mark(hits.length > 0, 'official MCP Registry', hits.join(', ') || `nothing named like "${raw}"`);
} else if (mode === 'site') {
  const get = (p) => fetch(url + p, { redirect: 'manual' }).then(async (r) => ({ s: r.status, t: r.ok ? await r.text() : '' })).catch(() => ({ s: 0, t: '' }));
  const llms = await get('/llms.txt');
  mark(llms.s === 200 && llms.t.startsWith('#'), '/llms.txt', `HTTP ${llms.s}`);
  const robots = await get('/robots.txt');
  const blocked = ['GPTBot', 'ClaudeBot', 'PerplexityBot'].filter((b) => new RegExp(`User-agent:\\s*${b}[\\s\\S]*?Disallow:\\s*/\\s*$`, 'mi').test(robots.t));
  mark(robots.s === 200 && !blocked.length, '/robots.txt lets AI bots in', blocked.join(', '));
  const md = (llms.t.match(/\]\((https?:[^)]+\.md)\)/) || [])[1];
  if (md) { const r = await fetch(md).catch(() => ({ status: 0 })); mark(r.status === 200, 'markdown page', md); }
  else row(false, 'markdown page', 'no .md link in llms.txt (optional)');
} else {
  const headers = { 'content-type': 'application/json', accept: 'application/json, text/event-stream' };
  const call = async (id, method, params = {}) => {
    const r = await fetch(url, { method: 'POST', headers, body: JSON.stringify({ jsonrpc: '2.0', id, method, params }) });
    const sid = r.headers.get('mcp-session-id'); if (sid) headers['mcp-session-id'] = sid;
    const t = await r.text();
    const json = t.trim().startsWith('{') ? t : (t.match(/^data:\s*(\{.*\})$/m) || [])[1];
    return { s: r.status, j: json ? JSON.parse(json) : null };
  };
  try {
    const init = await call(1, 'initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'ai-distribution-check', version: '1' } });
    mark(!!init.j?.result, 'initialize', `${init.j?.result?.serverInfo?.name ?? 'HTTP ' + init.s}`);
    await fetch(url, { method: 'POST', headers, body: JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' }) });
    const tools = (await call(2, 'tools/list')).j?.result?.tools ?? [];
    mark(tools.length > 0, 'tools/list', tools.map((t) => t.name).join(', '));
    const noDesc = tools.filter((t) => !t.description || t.description.length < 20).map((t) => t.name);
    if (tools.length) mark(!noDesc.length, 'every tool has a clear description', noDesc.join(', '));
  } catch (e) { mark(false, 'MCP reachable', e.message); }
}
process.exit(fails ? 1 : 0);
