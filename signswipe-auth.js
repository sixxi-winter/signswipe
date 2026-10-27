(() => {
  'use strict';
  const validIds = new Set(signs.map(s => s.id));
  const config = window.signSwipeAuthConfig || {};
  const native = window.signSwipeNative;
  const nativeRedirect = 'com.signswipe.app://auth/callback';
  let client, userId = null, busy = false, ready = false, generation = 0;
  let syncChain = Promise.resolve();
  let pending = {};
  let pendingCallback = null, handlingCallback = false;
  async function handleCallback(url) {
    let callback;
    try { callback = new URL(url); } catch { return; }
    if (callback.protocol !== 'com.signswipe.app:' || callback.hostname !== 'auth' || callback.pathname !== '/callback') return;
    if (!client || !ready) { pendingCallback=url; return; }
    if (handlingCallback) return;
    handlingCallback=true;
    try {
      await native.Browser.close().catch(()=>{});
      if (callback.searchParams.has('error') || !callback.searchParams.get('code')) throw Error('OAuth callback failed');
      const {data,error}=await client.auth.exchangeCodeForSession(callback.searchParams.get('code'));
      if(error)throw error;
      await hydrate(data.session?.user);
      $('#onboarding').hidden=true;setTab('profile');dialog.close();
    } catch { message(12);if(!dialog.open)dialog.showModal(); }
    finally {busy=false;handlingCallback=false;refresh();}
  }
  if(native){
    native.App.addListener('appUrlOpen',event=>handleCallback(event.url));
    native.Browser.addListener('browserFinished',()=>{if(!handlingCallback){busy=false;message(userId?8:10);refresh();}});
  }
  const savedKey = id => `signswipe:saved:${id || 'guest'}`;
  const pendingKey = id => `signswipe:pending:${id}`;
  function read(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } }
  function write(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; } }
  function ids(value) { return Array.isArray(value) ? value.filter(id => validIds.has(id)) : []; }
  let previous = new Set(ids(read(savedKey(null), [])));
  state.saved = new Set([...previous, ...state.saved]);
  previous = new Set(state.saved);
  const copy = [
    ['계정 연결', 'Connect account', '关联账户', 'アカウント連携', '連結帳號', '連結帳戶'],
    ['Google로 계속하기', 'Continue with Google', '通过 Google 继续', 'Googleで続ける', '使用 Google 繼續', '使用 Google 繼續'],
    ['로그아웃', 'Sign out', '退出登录', 'ログアウト', '登出', '登出'],
    ['닫기', 'Close', '关闭', '閉じる', '關閉', '關閉'],
    ['게스트', 'Guest learner', '访客', 'ゲスト', '訪客', '訪客'],
    ['로그인하면 이 기기에 저장한 간판을 계정에 함께 보관해요.', 'Sign in to keep this device’s guest saved signs with your account.', '登录后，此设备的访客收藏将合并到账户。', 'ログインすると、この端末のゲスト保存分もアカウントに引き継ぎます。', '登入後，此裝置的訪客收藏將合併至帳號。', '登入後，呢部裝置嘅訪客收藏會合併到帳戶。'],
    ['로그인 서비스 설정을 준비 중이에요.', 'Account sign-in is not configured yet.', '登录服务尚未配置。', 'ログインサービスは設定準備中です。', '登入服務尚未設定。', '登入服務仲未設定。'],
    ['로그인은 웹 주소로 앱을 열어야 사용할 수 있어요.', 'Open the app from a web address to sign in.', '请通过网页地址打开应用以登录。', 'ログインするにはWebアドレスから開いてください。', '請透過網頁網址開啟應用程式以登入。', '請用網頁地址開啟應用程式登入。'],
    ['계정에 보관했어요.', 'Saved to your account.', '已保存到账户。', 'アカウントに保存しました。', '已儲存至帳號。', '已儲存到帳戶。'],
    ['기기에 보관했어요. 연결되면 다시 동기화해요.', 'Saved on this device. Sync will retry when connected.', '已保存到设备，联网后重试同步。', '端末に保存しました。接続後に同期を再試行します。', '已儲存在裝置，連線後重試同步。', '已儲存喺裝置，連線後會再同步。'],
    ['로그인하지 않아도 간판을 저장할 수 있어요.', 'You can save signs as a guest.', '访客也可以收藏招牌。', 'ゲストでも看板を保存できます。', '訪客也可以收藏招牌。', '訪客都可以收藏招牌。'],
    ['연결된 계정', 'Connected account', '已关联账户', '連携済みアカウント', '已連結帳號', '已連結帳戶'],
    ['로그인하지 못했어요. 다시 시도해 주세요.', 'Could not sign in. Please try again.', '登录失败，请重试。', 'ログインできませんでした。もう一度お試しください。', '登入失敗，請重試。', '登入失敗，請再試。'],
    ['동기화 다시 시도', 'Retry sync', '重试同步', '同期を再試行', '重試同步', '重試同步'],
    ['로그인 화면으로 이동 중이에요…', 'Opening sign-in…', '正在打开登录页面…', 'ログイン画面を開いています…', '正在開啟登入頁面…', '正在開啟登入畫面…'],
    ['기기 저장 공간을 사용할 수 없어요. 새로고침 전에 계정을 연결해 주세요.', 'Device storage is unavailable. Connect an account before reloading.', '设备存储不可用，请在刷新前关联账户。', '端末に保存できません。再読み込み前に連携してください。', '裝置儲存空間無法使用，請在重新整理前連結帳號。', '裝置儲存空間用唔到，重新整理前請連結帳戶。'],
    ['저장한 간판', 'Saved signs', '收藏招牌', '保存した看板', '收藏招牌', '收藏招牌']
  ];
  copy.forEach(registerTravelText);
  const node = (tag, row, cls) => { const e = document.createElement(tag); if (cls) e.className = cls; bilingual(e, ...row); return e; };
  const style = document.createElement('style');
  style.textContent = `.auth-connect{margin-top:12px;width:100%;border:0;border-radius:12px;padding:12px;background:#164da0;color:white;font:inherit;font-weight:700}.auth-connect .en{color:#e7efff!important}#account-dialog{width:min(390px,calc(100vw - 32px));max-height:85dvh;overflow:auto;border:0;border-radius:24px;padding:24px;color:#202631;background:white;margin:auto}#account-dialog::backdrop{background:#12243e88}#account-dialog h2{font-size:24px;margin:10px 0}#account-dialog p{font-size:14px;line-height:1.6}#account-dialog .en,.auth-connect .en{display:block;font-size:12px;line-height:1.5;font-weight:400;margin-top:4px;color:#697586}#account-dialog button{min-height:48px;cursor:pointer}#account-dialog button:disabled{opacity:.5;cursor:wait}.auth-provider{display:block;width:100%;border:1px solid #d9dfe7;border-radius:12px;padding:12px;margin:12px 0;font-size:16px;font-weight:700;background:#fff;color:#202631}.auth-close{display:block;margin-left:auto;background:#f0f2f5;border:0;border-radius:10px;padding:8px 14px}.auth-status{padding:12px;background:#f0f5fc;border-radius:12px}.auth-retry{border:0;background:transparent;color:#164da0;width:100%}`;
  document.head.append(style);
  style.textContent += '#account-dialog [hidden]{display:none!important}';
  const hero = document.querySelector('.profile-hero');
  const person = hero.querySelector('.person strong');
  const personSub = hero.querySelector('.person div > span');
  const count = hero.lastElementChild;
  const launch = node('button', copy[0], 'auth-connect'); launch.type = 'button'; hero.append(launch);
  const dialog = document.createElement('dialog'); dialog.id = 'account-dialog'; dialog.setAttribute('aria-labelledby', 'account-title');
  const close = node('button', copy[3], 'auth-close'); close.type = 'button';
  const title = node('h2', copy[0]); title.id = 'account-title';
  const description = node('p', copy[5]);
  const status = node('p', copy[10], 'auth-status'); status.setAttribute('role', 'status');
  const google = node('button', copy[1], 'auth-provider'); google.type = 'button';
  const logout = node('button', copy[2], 'auth-provider'); logout.type = 'button'; logout.hidden = true;
  const retry = node('button', copy[13], 'auth-retry'); retry.type = 'button'; retry.hidden = true;
  dialog.append(close, title, description, google, logout, status, retry); document.body.append(dialog);
  function message(index) { bilingual(status, ...copy[index]); }
  function updateCount() { bilingual(count, ...copy[16]); count.prepend(document.createTextNode(`${state.saved.size} · `)); }
  function refresh() {
    bilingual(person, ...copy[userId ? 11 : 4]);
    bilingual(personSub, ...copy[userId ? 8 : 10]);
    hero.querySelector('.avatar').textContent = userId ? '✓' : 'G';
    updateCount();
    bilingual(launch, ...copy[userId ? 11 : 0]);
    google.hidden = !!userId; logout.hidden = !userId;
    google.disabled = busy || !ready; logout.disabled = busy;
    renderSaved(); renderLearn();
  }
  function persist() {
    const ok = write(savedKey(userId), [...state.saved]);
    if (userId) {
      for (const id of state.saved) if (!previous.has(id)) pending[id] = true;
      for (const id of previous) if (!state.saved.has(id)) pending[id] = false;
      write(pendingKey(userId), pending);
    }
    previous = new Set(state.saved); updateCount();
    if (!ok) message(15);
  }
  async function flush() {
    const id = userId, version = generation;
    if (!client || !id || !ready) return;
    const work = Object.entries(pending);
    try {
      for (const [signId, save] of work) {
        if (generation !== version) return;
        const query = client.from('saved_signs');
        const { error } = save
          ? await query.upsert({user_id:id, sign_id:signId}, {onConflict:'user_id,sign_id', ignoreDuplicates:true})
          : await query.delete().eq('user_id',id).eq('sign_id',signId);
        if (error) throw error;
        if (generation !== version) return;
        if (pending[signId] === save) delete pending[signId];
        write(pendingKey(id), pending);
      }
      retry.hidden = true; message(8);
    } catch { retry.hidden = false; message(9); }
  }
  function scheduleSync() { syncChain = syncChain.then(flush, flush); return syncChain; }
  async function hydrate(user) {
    const version = ++generation;
    const oldId = userId;
    persist();
    userId = user?.id || null;
    pending = userId ? read(pendingKey(userId), {}) : {};
    if (!pending || typeof pending !== 'object' || Array.isArray(pending)) pending = {};
    const local = ids(read(savedKey(userId), []));
    const guest = userId ? ids(read(savedKey(null), [])) : [];
    state.saved = new Set([...local, ...guest]); previous = new Set(state.saved);
    state.lastAction = null; $('#undo-button').disabled = true;
    if (oldId !== userId) state.reviewIndex = 0;
    refresh();
    if (!userId) { message(10); return; }
    // Migrate existing signed-in users who finished setup before completion was persisted.
    if (!editingLanguage && !swipeAnimating) {
      rememberOnboarding();
      $('#onboarding').hidden = true;
    }
    for (const id of guest) pending[id] = true;
    // Persist the import before clearing guest storage, so a failed request can retry safely.
    if (write(savedKey(userId), [...state.saved]) && write(pendingKey(userId), pending)) write(savedKey(null), []);
    try {
      const { data, error } = await client.from('saved_signs').select('sign_id').eq('user_id',userId);
      if (error) throw error;
      if (generation !== version) return;
      // Cloud is authoritative for acknowledged saves; only pending local edits override it.
      const merged = new Set(ids(data.map(row=>row.sign_id)));
      for (const [id, save] of Object.entries(pending)) if (validIds.has(id)) { if (save) merged.add(id); else merged.delete(id); }
      state.saved = merged; previous = new Set(merged); write(savedKey(userId), [...merged]);
      refresh(); await scheduleSync();
    } catch { if (generation === version) { message(9); retry.hidden = false; } }
  }
  window.addEventListener('signswipe:saved-change', () => { persist(); if (userId) scheduleSync(); });
  window.addEventListener('online', () => { if (userId) scheduleSync(); });
  window.addEventListener('pageshow', event => { if (event.persisted) {busy=false;refresh();} });
  launch.addEventListener('click', () => { dialog.showModal(); close.focus(); });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => launch.focus());
  retry.addEventListener('click', async () => {
    if (!client || busy) return;
    busy = true; refresh();
    try { const {data,error} = await client.auth.getSession(); if(error) throw error; await hydrate(data.session?.user); }
    catch { message(9); } finally {busy=false;refresh();}
  });
  async function login(provider) {
    if (!ready || busy) return;
    busy = true; persist(); refresh(); message(14);
    rememberOnboarding();
    try { sessionStorage.setItem('signswipe:oauth-return', String(Date.now())); } catch {}
    try {
      const redirectTo = native ? nativeRedirect : location.origin + location.pathname;
      const { data, error } = await client.auth.signInWithOAuth({provider,options:{redirectTo,skipBrowserRedirect:!!native}});
      if (error) throw error;
      if(native){
        const url=new URL(data.url);
        if(url.protocol!=='https:'||url.origin!==new URL(config.supabaseUrl).origin)throw Error('Unexpected OAuth origin');
        await native.Browser.open({url:url.href});
      }
    } catch { message(12); busy = false; refresh(); }
  }
  google.addEventListener('click',()=>login('google'));
  logout.addEventListener('click',async()=>{
    if (busy) return; busy=true;persist();refresh();
    try { await scheduleSync();const {error}=await client.auth.signOut({scope:'local'});if(error)throw error;await hydrate(null); }
    catch {message(12);} finally {busy=false;refresh();}
  });
  async function start() {
    refresh();
    if (!config.supabaseUrl || !config.supabasePublishableKey) { message(6); return; }
    if (!native && (!['https:','http:'].includes(location.protocol) || (location.protocol==='http:' && !['localhost','127.0.0.1'].includes(location.hostname)))) {message(7);return;}
    try {
      const { createClient } = await import('https://esm.sh/@supabase/supabase-js@2.57.4');
      client = createClient(config.supabaseUrl, config.supabasePublishableKey, {auth:{flowType:'pkce',detectSessionInUrl:false,persistSession:true,autoRefreshToken:true}});
      const params = new URLSearchParams(location.search);
      if (params.has('error')) { message(12); }
      if (params.has('code')) {
        const {error}=await client.auth.exchangeCodeForSession(params.get('code'));
        if(error)throw error;
        params.delete('code'); history.replaceState(null,'',location.pathname+(params.size?'?'+params:'')+location.hash);
      }
      const {data,error}=await client.auth.getSession(); if(error)throw error;
      ready=true;await hydrate(data.session?.user);
      if(native){
        const launch=await native.App.getLaunchUrl();
        if(pendingCallback||launch?.url){const url=pendingCallback||launch.url;pendingCallback=null;await handleCallback(url);}
      }
      try {
        const started = Number(sessionStorage.getItem('signswipe:oauth-return'));
        if (started && Date.now()-started >= 0 && Date.now()-started < 60*60*1000) {
          $('#onboarding').hidden = true;
          setTab('profile');
          if (params.has('error')) dialog.showModal();
        }
        sessionStorage.removeItem('signswipe:oauth-return');
      } catch {}
      if (params.has('error')) message(12);
      client.auth.onAuthStateChange((event,session)=>{
        // Do not await Supabase requests inside its auth callback.
        if (event==='SIGNED_OUT' || (session?.user.id && session.user.id!==userId)) setTimeout(()=>hydrate(session?.user),0);
      });
      refresh();
    } catch { ready=false; message(12); refresh(); }
  }
  start();
})();
