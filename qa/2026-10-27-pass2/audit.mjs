// Read-only app data audit. Writes no app source or configuration.
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root=fileURLToPath(new URL('../../',import.meta.url));
const html=fs.readFileSync(path.join(root,'signswipe-prototype.html'),'utf8');
const context=vm.createContext({console,window:{}});
for(const match of html.matchAll(/<script src="([^"]+)"/g)) {
  if(/audio\.js|auth|places|settings|scan/.test(match[1]))continue;
  vm.runInContext(fs.readFileSync(path.join(root,match[1]),'utf8'),context,{filename:match[1]});
}
const first=html.indexOf('    const signs = [');
const last=html.indexOf('    const originalSignOrder',first);
vm.runInContext(html.slice(first,last),context);
const data=vm.runInContext(`({signs,translations:signSwipeTranslations,groups:placePhraseGroups,mapping:signPhraseGroup,audio:window.signSwipeAudioFiles||{}})`,context);
const locales=['en','zh-CN','ja','zh-TW','zh-HK'];
const missingTranslations=[],missingImages=[],missingGroups=[],shortPhrases=[],spoken=new Set(),sourceURLs=[];
let localImages=0,remoteImages=0;
for(const sign of data.signs){
  for(const field of ['meaning','context','clue'])for(const locale of locales){
    if(locale!=='en'&&!data.translations[sign[field]]?.[locale])missingTranslations.push({id:sign.id,field,locale,source:sign[field]});
  }
  if(/^https?:/.test(sign.image)){remoteImages++;sourceURLs.push({id:sign.id,url:sign.image});}
  else{localImages++;if(!fs.existsSync(path.join(root,sign.image)))missingImages.push({id:sign.id,image:sign.image});}
  spoken.add(sign.spoken||sign.korean);
  const group=data.groups[data.mapping[sign.id]];
  if(!group){missingGroups.push(sign.id);continue;}
  for(const kind of ['words','sentences']){
    if(!Array.isArray(group[kind])||group[kind].length<2)shortPhrases.push({id:sign.id,kind});
    for(const row of group[kind]||[]){
      spoken.add(row[0]);
      // Some content stores Korean/English here and the other locales in the shared dictionary.
      if(row.length<2||row.some(value=>typeof value!=='string'||!value.trim()))shortPhrases.push({id:sign.id,kind,row});
      for(const locale of locales)if(locale!=='en'&&!data.translations[row[1]]?.[locale])missingTranslations.push({id:sign.id,field:kind,locale,source:row[1]});
    }
  }
}
const clips=Object.entries(data.audio);
const missingAudio=clips.filter(([,value])=>!fs.existsSync(path.join(root,typeof value==='string'?value:value.path||value.file||'')));
console.log(JSON.stringify({signCount:data.signs.length,uniqueIDs:new Set(data.signs.map(s=>s.id)).size,locales,localImages,remoteImages,missingImages,missingTranslations,missingGroups,shortPhrases,uniqueSpokenTexts:spoken.size,recordedClips:clips.length,recordedMatches:[...spoken].filter(text=>data.audio[text.trim().normalize('NFC')]).length,missingAudio,...(process.argv.includes('--urls')?{sourceURLs}:{})},null,2));
