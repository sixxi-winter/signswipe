import { readFile, writeFile, mkdir, cp, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { build } from 'esbuild';
import { loadEnvFile } from 'node:process';
if(process.env.SIGNSWIPE_DEVICE_CONFIG==='1')loadEnvFile(new URL('../.env.device',import.meta.url));
const root = fileURLToPath(new URL('../', import.meta.url));
const output = path.join(root, 'dist-ios');
await mkdir(output, { recursive: true });
const html = await readFile(path.join(root, 'signswipe-prototype.html'), 'utf8');
const placesBase = process.env.SIGNSWIPE_PLACES_BASE_URL || '';
if (placesBase && !/^https:\/\//.test(placesBase) && !/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(placesBase)) throw new Error('Use an HTTPS backend or an explicit simulator loopback URL.');
const apiHeaders=process.env.SIGNSWIPE_DEVICE_CONFIG==='1'?{'X-SignSwipe-Test-Token':process.env.SIGNSWIPE_DEVICE_TOKEN||''}:{};
if(process.env.SIGNSWIPE_DEVICE_CONFIG==='1'&&!apiHeaders['X-SignSwipe-Test-Token'])throw Error('Device test token is missing');
await build({ entryPoints: [path.join(root, 'scripts/native-entry.js')], outfile: path.join(output, 'signswipe-native-runtime.js'), bundle: true, format: 'iife', define: { __PLACES_BASE_URL__: JSON.stringify(placesBase), __API_HEADERS__:JSON.stringify(apiHeaders) } });
await writeFile(path.join(output, 'index.html'), html.replace('<head>', '<head>\n  <script src="signswipe-native-runtime.js"></script>'));
// Explicit script references only: never package .env, servers, review pages or secrets.
const scripts = [...html.matchAll(/<script src="([a-zA-Z0-9-]+\.js)"/g)].map(match => match[1]);
for (const script of scripts) await cp(path.join(root, script), path.join(output, script));
await cp(path.join(root, 'assets'), path.join(output, 'assets'), { recursive: true });
async function countFiles(dir) {
  let count = 0, bytes = 0;
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const filename = path.join(dir, entry.name);
    if (entry.isDirectory()) { const nested = await countFiles(filename); count += nested.count; bytes += nested.bytes; }
    else if (/\.(png|jpe?g|webp|mp3)$/i.test(entry.name)) { count++; bytes += (await readFile(filename)).byteLength; }
  }
  return { count, bytes };
}
console.log('Packaged web scripts:', scripts.length, 'Media:', await countFiles(path.join(output, 'assets')));
