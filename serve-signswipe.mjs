import http from 'node:http';
import { readFile, realpath } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const root = await realpath(fileURLToPath(new URL('.', import.meta.url)));
const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.mp3':'audio/mpeg'};
const server = http.createServer(async (request,response) => {
  try {
    if (!['GET','HEAD'].includes(request.method)) {response.writeHead(405);response.end();return;}
    const pathname = decodeURIComponent(new URL(request.url,'http://localhost').pathname);
    const relative = pathname === '/' ? 'signswipe-prototype.html' : pathname.slice(1);
    const allowed = /^signswipe-[a-z0-9-]+\.(html|js)$/.test(relative) || relative.startsWith('assets/');
    if (!allowed) {response.writeHead(404);response.end();return;}
    const target = await realpath(path.resolve(root,relative));
    if (!target.startsWith(root+path.sep) || !types[path.extname(target)]) {response.writeHead(404);response.end();return;}
    const body = await readFile(target);
    response.writeHead(200,{'Content-Type':types[path.extname(target)],'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
    response.end(request.method==='HEAD'?undefined:body);
  } catch {response.writeHead(404);response.end();}
});
server.listen(3000,'127.0.0.1',()=>console.log('SignSwipe: http://localhost:3000/signswipe-prototype.html'));
