const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const port = Number(process.env.PORT || 4173);
const root = process.cwd();
const dataDir = path.join(root, '.data');
const dataFile = path.join(dataDir, 'runtime-store.json');

const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
};

const defaultRuntimeStore = {
  projects: [
    { id: 'project-ai-saas-launch', title: 'AI SaaS Launch', status: 'Active', progress: 72 },
    { id: 'project-knowledge-os', title: 'Knowledge OS', status: 'Planning', progress: 38 },
  ],
  tasks: [
    { id: 'task-command-center', projectId: 'project-ai-saas-launch', title: 'Design Command Center', status: 'In Progress', priority: 'High' },
    { id: 'task-agent-runtime', projectId: 'project-ai-saas-launch', title: 'Prototype Agent Runtime', status: 'Todo', priority: 'Critical' },
  ],
  knowledge: [
    { id: 'knowledge-brand', title: 'Brand Principles', category: 'Design', content: 'Calm, precise, premium, enterprise.' },
  ],
  memory: [
    { id: 'memory-user-goal', category: 'Projects', content: 'User wants ZEL CODE to feel like an AI operating system.', importance: 5, pinned: true },
  ],
  notifications: [
    { id: 'notification-system-ready', channel: 'system', title: 'System Ready', read: false },
  ],
};

function loadRuntimeStore() {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
  if (!fs.existsSync(dataFile)) fs.writeFileSync(dataFile, JSON.stringify(defaultRuntimeStore, null, 2));
  return JSON.parse(fs.readFileSync(dataFile, 'utf8'));
}

const runtimeStore = loadRuntimeStore();

function persistRuntimeStore() {
  fs.writeFileSync(dataFile, JSON.stringify(runtimeStore, null, 2));
}

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(path.join(root, filePath), 'utf8'));
}

function json(response, status, payload) {
  response.writeHead(status, { 'content-type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(payload, null, 2));
}

function parseBody(request) {
  return new Promise((resolve, reject) => {
    let body = '';
    request.on('data', (chunk) => { body += chunk; });
    request.on('end', () => {
      try { resolve(body ? JSON.parse(body) : {}); } catch (error) { reject(error); }
    });
  });
}

function createRecord(collection, payload) {
  const id = payload.id || `${collection}-${Date.now()}`;
  const record = { id, ...payload };
  runtimeStore[collection].push(record);
  persistRuntimeStore();
  return record;
}

function updateRecord(collection, id, payload) {
  const index = runtimeStore[collection].findIndex((record) => record.id === id);
  if (index === -1) return null;
  runtimeStore[collection][index] = { ...runtimeStore[collection][index], ...payload, id };
  persistRuntimeStore();
  return runtimeStore[collection][index];
}

function deleteRecord(collection, id) {
  const index = runtimeStore[collection].findIndex((record) => record.id === id);
  if (index === -1) return false;
  runtimeStore[collection].splice(index, 1);
  persistRuntimeStore();
  return true;
}

function sendFile(response, requestPath) {
  const safePath = path.normalize(decodeURIComponent(requestPath)).replace(/^\.\.(\/|\\|$)/, '');
  const filePath = path.join(root, safePath === '/' ? 'index.html' : safePath);
  if (!filePath.startsWith(root)) return json(response, 403, { error: 'Forbidden' });
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) return json(response, 404, { error: 'Not found' });
  const ext = path.extname(filePath);
  response.writeHead(200, { 'content-type': contentTypes[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(response);
}

async function loadTypeScriptModule(relativePath) {
  const filePath = path.join(root, relativePath);
  const source = fs.readFileSync(filePath, 'utf8')
    .replace(/export interface[\s\S]*?\}\n/g, '')
    .replace(/export type[\s\S]*?;\n/g, '')
    .replace(/export const /g, 'const ')
    .replace(/ as const/g, '')
    .replace(/const (\w+): [^=]+ =/g, 'const $1 =');
  const tempPath = path.join(root, '.tmp-runtime-module.mjs');
  const exports = [];
  if (source.includes('webModuleRegistry')) exports.push('webModuleRegistry');
  if (source.includes('adminModuleRegistry')) exports.push('adminModuleRegistry');
  fs.writeFileSync(tempPath, `${source}\nexport { ${exports.join(', ')} };\n`);
  const module = await import(`${pathToFileURL(tempPath).href}?t=${Date.now()}`);
  fs.rmSync(tempPath, { force: true });
  return module;
}

async function handleApi(request, response, pathname) {
  if (pathname === '/api/health') {
    return json(response, 200, { status: 'ok', product: 'ZEL CODE', service: 'prototype-runtime' });
  }
  if (pathname === '/api/platform') {
    return json(response, 200, readJson('config/platform-modules.json'));
  }
  if (pathname === '/api/demo-workspace') {
    return json(response, 200, readJson('seeds/demo-workspace.json'));
  }
  if (pathname === '/api/modules/web') {
    const module = await loadTypeScriptModule('apps/web/src/module-registry.ts');
    return json(response, 200, { modules: module.webModuleRegistry });
  }
  if (pathname === '/api/modules/admin') {
    const module = await loadTypeScriptModule('apps/admin/src/admin-registry.ts');
    return json(response, 200, { modules: module.adminModuleRegistry });
  }
  if (pathname === '/api/billing/plans') {
    return json(response, 200, { plans: ['FREE', 'PRO', 'PROMAX', 'ENTERPRISE'] });
  }
  if (pathname === '/api/agents') {
    return json(response, 200, { agents: readJson('seeds/demo-workspace.json').agents });
  }
  for (const collection of ['projects', 'tasks', 'knowledge', 'memory', 'notifications']) {
    const collectionRoot = `/api/${collection}`;
    const itemMatch = pathname.match(new RegExp(`^/api/${collection}/([^/]+)$`));
    if (pathname === collectionRoot && request.method === 'GET') {
      return json(response, 200, { [collection]: runtimeStore[collection] });
    }
    if (pathname === collectionRoot && request.method === 'POST') {
      const payload = await parseBody(request);
      return json(response, 201, { record: createRecord(collection, payload) });
    }
    if (itemMatch && request.method === 'GET') {
      const record = runtimeStore[collection].find((item) => item.id === itemMatch[1]);
      return record ? json(response, 200, { record }) : json(response, 404, { error: 'Record not found' });
    }
    if (itemMatch && request.method === 'PUT') {
      const payload = await parseBody(request);
      const record = updateRecord(collection, itemMatch[1], payload);
      return record ? json(response, 200, { record }) : json(response, 404, { error: 'Record not found' });
    }
    if (itemMatch && request.method === 'DELETE') {
      return deleteRecord(collection, itemMatch[1]) ? json(response, 200, { deleted: true }) : json(response, 404, { error: 'Record not found' });
    }
  }
  if (pathname === '/api/search' && request.method === 'GET') {
    const query = new URL(request.url, `http://${request.headers.host}`).searchParams.get('q')?.toLowerCase() || '';
    const records = Object.entries(runtimeStore).flatMap(([collection, items]) => items.map((item) => ({ collection, ...item })));
    return json(response, 200, { results: records.filter((item) => JSON.stringify(item).toLowerCase().includes(query)) });
  }
  if (pathname === '/api/command/execute' && request.method === 'POST') {
    const payload = await parseBody(request);
    return json(response, 202, {
      status: 'accepted',
      command: payload.command || 'What would you like to build today?',
      stages: ['Understanding Request', 'Planning', 'Researching', 'Generating', 'Complete'],
    });
  }
  return json(response, 404, { error: 'Unknown API route' });
}

const server = http.createServer(async (request, response) => {
  try {
    const url = new URL(request.url, `http://${request.headers.host}`);
    if (url.pathname.startsWith('/api/')) return await handleApi(request, response, url.pathname);
    return sendFile(response, url.pathname);
  } catch (error) {
    return json(response, 500, { error: 'Internal server error', message: error.message });
  }
});

server.listen(port, () => {
  console.log(`ZEL CODE prototype runtime listening on http://127.0.0.1:${port}`);
});
