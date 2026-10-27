import {readFile,writeFile,mkdir} from 'node:fs/promises';
import vm from 'node:vm';
const root=new URL('./',import.meta.url);
const html=await readFile(new URL('signswipe-prototype.html',root),'utf8');
const context=vm.createContext({window:{}});
const sources=[...html.matchAll(/<script src="(signswipe-[a-z-]+\.js)"><\/script>/g)].map(m=>m[1]).filter(s=>!s.includes('auth')&&!s.includes('audio')&&!s.includes('places')&&!s.includes('settings')&&!s.includes('scan'));
for(const src of sources) vm.runInContext(await readFile(new URL(src,root),'utf8'),context,{filename:src});
const start=html.indexOf('    const signs = [');
const end=html.indexOf('    const originalSignOrder',start);
vm.runInContext(html.slice(start,end),context);
const catalog=JSON.parse(vm.runInContext('JSON.stringify(signs.map(s=>({text:s.spoken,phrases:placePhraseGroups[signPhraseGroup[s.id]]})))',context));
const texts=[...new Set(catalog.flatMap(s=>[s.text,...(s.phrases?.words||[]).map(r=>r[0]),...(s.phrases?.sentences||[]).map(r=>r[0])]).map(t=>t.trim().normalize('NFC')))];
const all=process.argv.includes('--all');
const limitArg=process.argv.find(a=>a.startsWith('--limit='));
const limit=all?texts.length:Number(limitArg?.split('=')[1]||10);
if(!Number.isInteger(limit)||limit<1)throw Error('Use --limit=10 or --all.');
console.log(`Unique Korean clips: ${texts.length}; selected: ${Math.min(limit,texts.length)}`);
if(process.argv.includes('--list')) {texts.slice(0,limit).forEach(t=>console.log(t));process.exit(0);}
const indexPath=new URL('signswipe-audio-files.js',root);
vm.runInContext(await readFile(indexPath,'utf8'),context);
const files=context.window.signSwipeAudioFiles||{};
await mkdir(new URL('assets/audio/',root),{recursive:true});
let done=0;
for(const text of texts.slice(0,limit)) {
  if(files[text]){done++;continue;}
  const response=await fetch('http://127.0.0.1:8787/api/typecast/pronunciation',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text}),signal:AbortSignal.timeout(60000)});
  if(!response.ok) {const error=await response.json().catch(()=>({}));throw Error(`Clip ${done+1}: ${error.error||response.status}`);}
  const filename=response.headers.get('x-signswipe-audio-file');
  if(!/^[a-f0-9]{64}\.mp3$/.test(filename||''))throw Error('Unexpected audio filename.');
  const bytes=new Uint8Array(await response.arrayBuffer());
  if(!bytes.length)throw Error('Empty audio.');
  await writeFile(new URL('assets/audio/'+filename,root),bytes);
  files[text]='assets/audio/'+filename;
  // The server updates the shared manifest atomically, including clips created by app users.
  console.log(`Created ${++done}/${Math.min(limit,texts.length)}: ${text}`);
}
