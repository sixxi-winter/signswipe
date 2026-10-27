import {randomBytes} from 'node:crypto';
import {writeFile} from 'node:fs/promises';
import {spawn} from 'node:child_process';
import {createDeviceGateway} from './device-api-gateway.mjs';
const token=randomBytes(32).toString('hex');
const server=createDeviceGateway({token});
await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(3011,'127.0.0.1',resolve);});
const tunnel=spawn('cloudflared',['tunnel','--no-autoupdate','--url','http://127.0.0.1:3011','--http-host-header','localhost:3011','--protocol','http2'],{stdio:['ignore','ignore','pipe']});
let announced=false,buffer='';
tunnel.stderr.on('data',async chunk=>{
  buffer=(buffer+chunk.toString()).slice(-16000);
  const url=buffer.match(/https:\/\/[a-z0-9]+(?:-[a-z0-9]+)+\.trycloudflare\.com/)?.[0];
  if(url&&!announced){announced=true;await writeFile(new URL('../.env.device',import.meta.url),`SIGNSWIPE_PLACES_BASE_URL=${url}\nSIGNSWIPE_DEVICE_TOKEN=${token}\n`,{mode:0o600});console.log(`Device API ready: ${url}\nAccess token saved to ignored .env.device. Expires in 8 hours; maximum 120 requests. Keep this process and the local API server running.`);}
});
const stop=()=>{tunnel.kill('SIGTERM');server.close();};
process.on('SIGINT',stop);process.on('SIGTERM',stop);
tunnel.on('error',error=>{console.error('Tunnel launch failed:',error.code||'unknown');server.close();process.exitCode=1;});
tunnel.on('exit',code=>{server.close();if(code)process.exitCode=1;});
