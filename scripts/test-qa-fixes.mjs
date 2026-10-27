import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
const source = await readFile(new URL('../signswipe-places.js', import.meta.url), 'utf8');
const apiSource = source.slice(source.indexOf(' async function api(url)'), source.indexOf(' function attribution'));
const makeApi = (extra={}) => vm.runInNewContext(`${apiSource}; api`, { window:{}, location:{protocol:'https:'}, controller:null, AbortController, URL, setTimeout, clearTimeout, fetch:async()=>({ok:true,json:async()=>({places:[]})}), ...extra });
test('web requests keep the same-origin API path', async()=>{
  let requested;
  const api=makeApi({fetch:async url=>{requested=url;return {ok:true,json:async()=>({places:[{id:'sample'}]})}}});
  assert.equal((await api('/api/places/search?q=GS25')).places[0].id,'sample');
  assert.equal(requested,'/api/places/search?q=GS25');
});
test('web server errors become typed generic failures', async()=>{
  const api=makeApi({fetch:async()=>({ok:false})});
  await assert.rejects(api('/api/places/search?q=GS25'),/REQUEST_FAILED/);
});
test('file and unconfigured native bundles do not call a broken relative API', async()=>{
  await assert.rejects(makeApi({location:{protocol:'file:'}})('/api/places/search'),/UNCONFIGURED/);
  await assert.rejects(makeApi({window:{signSwipeNative:{placesBaseUrl:''}}})('/api/places/search'),/UNCONFIGURED/);
});
test('native requests use an explicit backend and parse JSON responses', async()=>{
  let requested;
  const api=makeApi({window:{signSwipeNative:{placesBaseUrl:'http://127.0.0.1:3010',apiHeaders:{'X-SignSwipe-Test-Token':'test-token'},CapacitorHttp:{get:async options=>{requested=options;return {status:200,data:'{"places":[{"id":"sample"}]}'}}}}}});
  assert.equal((await api('/api/places/search?q=GS25')).places[0].id,'sample');
  assert.equal(requested.url,'http://127.0.0.1:3010/api/places/search?q=GS25');
  assert.equal(requested.readTimeout,15000);
  assert.equal(requested.headers['X-SignSwipe-Test-Token'],'test-token');
});
test('native HTTP errors are not accepted as search results', async()=>{
  const api=makeApi({window:{signSwipeNative:{placesBaseUrl:'https://example.com',CapacitorHttp:{get:async()=>({status:503,data:{error:'private diagnostics'}})}}}});
  await assert.rejects(api('/api/places/search'),/REQUEST_FAILED/);
});
test('all error classes have Korean plus all five support languages',()=>{
  const rowsSource=source.slice(source.indexOf(' const rows='),source.indexOf(' Object.values(rows).forEach'));
  const rows=vm.runInNewContext(`${rowsSource};rows`);
  for(const key of ['failed','timeout','setup']){
    assert.equal(rows[key].length,6);
    assert.ok(rows[key].every(value=>typeof value==='string'&&value.length>0));
  }
  assert.ok(!source.includes('status.textContent=e.name'));
});
test('native callback rejects unrelated schemes and hosts',async()=>{
  const auth=await readFile(new URL('../signswipe-auth.js',import.meta.url),'utf8');
  const callback=auth.slice(auth.indexOf('  async function handleCallback(url)'),auth.indexOf('  if(native){'));
  const context=vm.createContext({URL,client:null,ready:false,pendingCallback:null});
  vm.runInContext(callback,context);
  await context.handleCallback('https://example.com/auth/callback?code=invalid');
  await context.handleCallback('com.signswipe.app://other/callback?code=invalid');
  assert.equal(context.pendingCallback,null);
  await context.handleCallback('com.signswipe.app://auth/callback?code=qa-placeholder');
  assert.equal(context.pendingCallback,'com.signswipe.app://auth/callback?code=qa-placeholder');
});
