import http from 'node:http';
import { createHash } from 'node:crypto';
import { readFile, mkdir, writeFile, rename } from 'node:fs/promises';

const HOST = '127.0.0.1';
const PORT = Number.parseInt(process.env.TYPECAST_PORT || '8787', 10);
const TYPECAST_API_URL = 'https://api.typecast.ai';
const VOICE_NAME = '은경';
const MODEL = 'ssfm-v30';

// Required Typecast attribution for this API-page-sourced implementation.
// Keep these values server-side alongside the integration, never in browser code.
const TYPECAST_ATTRIBUTION = Object.freeze({
  source: 'api-page',
  generatedBy: 'codex'
});
const TYPECAST_USER_AGENT = `typecast-direct/1 node typecast-integration/1 (source=${TYPECAST_ATTRIBUTION.source}; generated_by=${TYPECAST_ATTRIBUTION.generatedBy})`;

let cachedVoiceId;
const cacheDir = new URL('./assets/audio/', import.meta.url);
const pendingAudio = new Map();
let manifestQueue=Promise.resolve();
function recordAudio(text,filename) {
  const update=async()=>{
    const manifest=new URL('./signswipe-audio-files.js',import.meta.url);
    const source=await readFile(manifest,'utf8');
    const match=source.match(/window\.signSwipeAudioFiles\s*=\s*(\{[\s\S]*\})\s*;/);
    if(!match)throw new TypecastError(500,'Invalid audio file index.');
    const files=JSON.parse(match[1]);
    const relative='assets/audio/'+filename;
    if(files[text]===relative)return;
    files[text]=relative;
    const temp=new URL('./signswipe-audio-files.js.tmp',import.meta.url);
    await writeFile(temp,'// Typecast Eun-gyeong / source=api-page / generated_by=codex\nwindow.signSwipeAudioFiles = '+JSON.stringify(files,null,2)+';\n');
    await rename(temp,manifest);
  };
  manifestQueue=manifestQueue.then(update,update);
  return manifestQueue;
}
function audioFile(text) {
  return createHash('sha256').update(JSON.stringify([VOICE_NAME,MODEL,'mp3',-14,'smart',text])).digest('hex')+'.mp3';
}

class TypecastError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function typecastApiKey() {
  const apiKey = process.env.TYPECAST_API_KEY?.trim();
  if (!apiKey) {
    throw new TypecastError(503, 'Typecast is not configured. Set TYPECAST_API_KEY on the local server.');
  }
  return apiKey;
}

function setCors(request, response) {
  const origin = request.headers.origin;
  const allowedOrigins = new Set([
    'null',
    `http://localhost:${PORT}`,
    `http://127.0.0.1:${PORT}`,
    'http://localhost:3000', 'http://127.0.0.1:3000'
  ]);
  if (origin && !allowedOrigins.has(origin)) return false;
  if (origin) response.setHeader('Access-Control-Allow-Origin', origin);
  response.setHeader('Vary', 'Origin');
  response.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  response.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  return true;
}

function sendJson(response, status, payload) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  response.end(JSON.stringify(payload));
}

async function readJson(request) {
  let size = 0;
  const chunks = [];
  for await (const chunk of request) {
    size += chunk.length;
    if (size > 8_192) throw new TypecastError(413, 'Request body is too large.');
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    throw new TypecastError(400, 'Request body must be valid JSON.');
  }
}

function voiceStrings(value) {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(voiceStrings);
  if (value && typeof value === 'object') return Object.values(value).flatMap(voiceStrings);
  return [];
}

function voiceName(voice) {
  return voiceStrings([
    voice.voice_name,
    voice.voiceName,
    voice.name,
    voice.localized_name,
    voice.localizedName,
    voice.display_name,
    voice.displayName
  ]).map((name) => name.trim()).filter(Boolean);
}

function voiceId(voice) {
  return voice.voice_id || voice.voiceId || voice.id;
}

function voicesFrom(payload) {
  if (Array.isArray(payload)) return payload;
  if (!payload || typeof payload !== 'object') return [];
  return [payload.voices, payload.data, payload.results, payload.items, payload.result].find(Array.isArray) || [];
}

function safeTypecastMessage(status) {
  if (status === 401) return 'Typecast rejected the API key.';
  if (status === 402) return 'The Typecast account has insufficient credits.';
  if (status === 403) return 'Typecast denied access for this API key.';
  if (status === 404) return 'The requested Typecast voice or model was not found.';
  if (status === 429) return 'Typecast is rate-limiting voice requests. Try again shortly.';
  return 'Typecast could not generate pronunciation audio.';
}

async function typecastFetch(path, options = {}) {
  const response = await fetch(`${TYPECAST_API_URL}${path}`, {
    ...options,
    headers: {
      'X-API-KEY': typecastApiKey(),
      'User-Agent': TYPECAST_USER_AGENT,
      ...options.headers
    }
  });
  if (!response.ok) throw new TypecastError(response.status, safeTypecastMessage(response.status));
  return response;
}

async function eunGyeongVoiceId() {
  if (cachedVoiceId) return cachedVoiceId;
  const response = await typecastFetch(`/v3/voices?model=${MODEL}`);
  const voices = voicesFrom(await response.json());
  const exactMatch = voices.find((voice) => voiceName(voice).includes(VOICE_NAME));
  const partialMatch = voices.find((voice) => voiceName(voice).some((name) => name.includes(VOICE_NAME)));
  const selected = exactMatch || partialMatch;
  const id = selected && voiceId(selected);
  if (!id) {
    throw new TypecastError(404, `Typecast voice “${VOICE_NAME}” was not found for ${MODEL}.`);
  }
  cachedVoiceId = id;
  return id;
}

async function pronunciation(text) {
  const filename=audioFile(text);
  try {
    const audio=await readFile(new URL(filename,cacheDir));
    await recordAudio(text,filename);
    return {audio,contentType:'audio/mpeg'};
  }
  catch(error) {if(error.code!=='ENOENT')throw error;}
  if(pendingAudio.has(text))return pendingAudio.get(text);
  const task=generatePronunciation(text,filename);
  pendingAudio.set(text,task);
  try{return await task;}finally{pendingAudio.delete(text);}
}

async function generatePronunciation(text,filename) {
  const response = await typecastFetch('/v1/text-to-speech', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: MODEL,
      voice_id: await eunGyeongVoiceId(),
      text,
      prompt: { emotion_type: 'smart' },
      output: { audio_format: 'mp3', target_lufs: -14 }
    })
  });
  const audio=Buffer.from(await response.arrayBuffer());
  if(!audio.length)throw new TypecastError(502,'Typecast returned an empty audio file.');
  await mkdir(cacheDir,{recursive:true});
  const temp=new URL(filename+'.tmp',cacheDir);
  await writeFile(temp,audio);
  await rename(temp,new URL(filename,cacheDir));
  await recordAudio(text,filename);
  return {
    audio,
    contentType: response.headers.get('content-type')?.startsWith('audio/')
      ? response.headers.get('content-type')
      : 'audio/mpeg'
  };
}

const server = http.createServer(async (request, response) => {
  if (!setCors(request, response)) {
    sendJson(response, 403, { error: 'This local voice server only accepts local requests.' });
    return;
  }
  if (request.method === 'OPTIONS') {
    response.writeHead(204);
    response.end();
    return;
  }
  if(request.method==='GET' && request.url==='/api/typecast/status') {
    sendJson(response,200,{configured:!!process.env.TYPECAST_API_KEY?.trim(),voice:VOICE_NAME});
    return;
  }
  if (request.method !== 'POST' || request.url !== '/api/typecast/pronunciation') {
    sendJson(response, 404, { error: 'Not found.' });
    return;
  }

  try {
    const body = await readJson(request);
    const text = typeof body.text === 'string' ? body.text.trim() : '';
    if (!text || text.length > 200) {
      throw new TypecastError(400, 'A pronunciation of up to 200 characters is required.');
    }
    const result = await pronunciation(text);
    response.writeHead(200, {
      'Content-Type': result.contentType,
      'Cache-Control': 'no-store',
      'Content-Length': result.audio.length,
      'X-SignSwipe-Audio-File': audioFile(text)
    });
    response.end(result.audio);
  } catch (error) {
    const status = error instanceof TypecastError ? error.status : 500;
    const message = error instanceof Error ? error.message : 'Voice generation failed.';
    sendJson(response, status, { error: message });
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Typecast pronunciation server listening at http://${HOST}:${PORT}`);
  console.log(`Voice: ${VOICE_NAME}; model: ${MODEL}; source=${TYPECAST_ATTRIBUTION.source}; generated_by=${TYPECAST_ATTRIBUTION.generatedBy}`);
});
