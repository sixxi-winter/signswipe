import http from 'node:http';
import {timingSafeEqual} from 'node:crypto';

// Temporary, token-protected API relay only. No static files, credentials or CORS exposure.
export function createDeviceGateway({token,upstream='http://127.0.0.1:3010',expiresAt=Date.now()+8*60*60*1000,fetcher=fetch,maxCalls=120}={}) {
  if(typeof token!=='string'||token.length<32)throw Error('A strong test token is required');
  const expected=Buffer.from(token);let count=0,running=0;
  const send=(res,status,data)=>{res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(data));};
  return http.createServer(async(req,res)=>{
    const url=new URL(req.url,'http://localhost');
    const allowed=(req.method==='GET'&&['/api/places/status','/api/places/search','/api/places/details'].includes(url.pathname))||(req.method==='POST'&&url.pathname==='/api/signs/analyze');
    if(!allowed)return send(res,404,{error:'NOT_FOUND'});
    const actual=Buffer.from(String(req.headers['x-signswipe-test-token']||''));
    if(actual.length!==expected.length||!timingSafeEqual(actual,expected))return send(res,401,{error:'UNAUTHORIZED'});
    if(Date.now()>expiresAt)return send(res,403,{error:'TEST_SESSION_EXPIRED'});
    if(count>=maxCalls||running>=2)return send(res,429,{error:'RATE_LIMIT'});
    if(req.headers.origin)return send(res,403,{error:'NATIVE_TEST_ONLY'});
    if(req.method==='POST'&&!req.headers['content-type']?.startsWith('application/json'))return send(res,415,{error:'INVALID_REQUEST'});
    count++;running++;req.setTimeout(15000,()=>req.destroy());
    try{
      let body;
      if(req.method==='POST'){let size=0,chunks=[];for await(const chunk of req){size+=chunk.length;if(size>4_100_000)return send(res,413,{error:'TOO_LARGE'});chunks.push(chunk);}body=Buffer.concat(chunks);}
      const response=await fetcher(new URL(url.pathname+url.search,upstream),{method:req.method,headers:req.method==='POST'?{'Content-Type':'application/json'}:{Accept:'application/json'},body,signal:AbortSignal.timeout(35000),redirect:'error'});
      const data=await response.json();send(res,response.status,data);
    }catch{if(!res.destroyed)send(res,502,{error:'UPSTREAM_FAILED'});}finally{running--;}
  });
}
