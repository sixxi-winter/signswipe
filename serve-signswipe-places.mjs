import http from 'node:http';
import {readFile, realpath} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {handleScan} from './signswipe-scan-server.mjs';
const root=await realpath(fileURLToPath(new URL('.',import.meta.url)));
const key=process.env.GOOGLE_PLACES_API_KEY;
const demo=process.env.GOOGLE_PLACES_DEMO==='true';
const port=Number(process.env.PLACES_PORT||3010);
let calls=[];
const json=(res,status,body)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(body));};
const server=http.createServer(async(req,res)=>{
 try {
  const u=new URL(req.url,'http://localhost');
  if(req.headers.host!==`localhost:${port}`&&req.headers.host!==`127.0.0.1:${port}`)return json(res,403,{error:'Local access only'});
  if(req.headers.origin&&!['http://localhost:'+port,'http://127.0.0.1:'+port].includes(req.headers.origin))return json(res,403,{error:'Origin rejected'});
  if(u.pathname==='/api/signs/analyze')return await handleScan(req,res,json);
  if(req.method!=='GET')return json(res,405,{error:'GET only'});
  if(u.pathname==='/api/places/status')return json(res,200,{configured:!!key});
  if(u.pathname.startsWith('/api/places/')){
   if(!key)return json(res,503,{error:'Places API 키가 설정되지 않았어요. 서버의 GOOGLE_PLACES_API_KEY를 설정해주세요.'});
   let endpoint,mask,options={};
   if(u.pathname==='/api/places/search'){
    const query=u.searchParams.get('q')?.trim();
    if(!query||query.length>100)return json(res,400,{error:'검색어를 1~100자로 입력해주세요.'});
    endpoint='places:searchText';mask='places.id,places.displayName,places.formattedAddress,places.attributions';
    options={method:'POST',body:JSON.stringify({textQuery:query,languageCode:'ko',regionCode:'KR',pageSize:8})};
   }else if(u.pathname==='/api/places/details'){
    const id=u.searchParams.get('id');if(!/^[A-Za-z0-9_-]{1,256}$/.test(id||''))return json(res,400,{error:'잘못된 지점 ID입니다.'});
    endpoint='places/'+encodeURIComponent(id)+'?languageCode=ko';mask=demo?'id,displayName,formattedAddress,googleMapsUri,attributions':'id,displayName,formattedAddress,rating,userRatingCount,reviews,googleMapsUri,attributions';
   }else return json(res,404,{error:'Not found'});
   calls=calls.filter(t=>Date.now()-t<60000);if(calls.length>=20)return json(res,429,{error:'잠시 후 다시 시도해주세요. 분당 20회로 제한됩니다.'});calls.push(Date.now());
   const result=await fetch('https://places.googleapis.com/v1/'+endpoint,{...options,headers:{'Content-Type':'application/json','X-Goog-Api-Key':key,'X-Goog-FieldMask':mask},signal:AbortSignal.timeout(12000)});
   if(!result.ok)return json(res,502,{error:'Google 조회에 실패했어요. API 활성화·결제·키 제한 설정을 확인해주세요.'});
   return json(res,200,{...await result.json(),demoMode:demo});
  }
  const name=u.pathname==='/'?'signswipe-prototype.html':decodeURIComponent(u.pathname.slice(1));
  if(name==='signswipe-scan-server.mjs')return json(res,404,{error:'Not found'});
  if(!/^signswipe-[a-z0-9-]+\.(html|js)$/.test(name)&&!/^assets\/[a-zA-Z0-9/_-]+\.(png|jpg|jpeg|webp|mp3)$/.test(name))return json(res,404,{error:'Not found'});
  const target=await realpath(path.resolve(root,name));if(!target.startsWith(root+path.sep))return json(res,404,{error:'Not found'});
  const ext=path.extname(name);const type={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.mp3':'audio/mpeg'}[ext];
  res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(await readFile(target));
 }catch{json(res,500,{error:'불러오지 못했어요. 잠시 후 다시 시도해주세요.'});}
});
server.listen(port,'127.0.0.1',()=>console.log(`Branch review concept: http://localhost:${port}/ · Places key ${key?'configured':'not configured'}`));
