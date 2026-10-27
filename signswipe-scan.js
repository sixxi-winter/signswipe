(() => {
  const copy={
    tab:['찍어서 찾기','Scan a sign','拍照识别','撮って調べる','拍照辨識','影相識招牌'],
    title:['이 간판, 어떤 곳일까요?','What does this sign lead to?','这个招牌是什么地方？','この看板、どんなお店？','這個招牌是什麼地方？','呢個招牌係咩地方？'],
    hint:['간판 하나가 잘 보이도록 찍어주세요. 사진을 확인한 뒤 분석할 수 있어요.','Capture one clear sign, then review the photo before analyzing.','请拍清楚一个招牌，确认照片后再分析。','看板が一つはっきり写るように撮影し、写真を確認してから分析してください。','請清楚拍下一個招牌，確認照片後再分析。','影清楚一個招牌，睇過張相先開始分析。'],
    camera:['간판 촬영','Take a photo','拍摄招牌','看板を撮影','拍攝招牌','影招牌'],
    gallery:['사진에서 선택','Choose a photo','选择照片','写真を選ぶ','選擇照片','揀相片'],
    empty:['간판 사진 한 장을 골라주세요','Choose one photo of a sign','请选择一张招牌照片','看板の写真を1枚選んでください','請選擇一張招牌照片','揀一張招牌相片'],
    privacy:['분석하기를 누르면 사진이 Google Gemini로 전송돼요. 앱 서버에는 사진을 저장하지 않아요. 얼굴·개인정보가 나오지 않게 촬영해주세요.','Analyze sends the photo to Google Gemini. Our server does not save it. Avoid faces and personal information.','点击分析会将照片发送给 Google Gemini。本应用服务器不保存照片，请避开人脸和个人信息。','分析すると写真がGoogle Geminiに送信されます。アプリのサーバーには保存しません。顔や個人情報が写らないようにしてください。','按下分析會將照片傳送至 Google Gemini。本應用程式伺服器不儲存照片，請避開人臉與個人資料。','撳分析會將相片傳送畀 Google Gemini。應用程式伺服器唔會儲存相片，請避開人面同個人資料。'],
    analyze:['사진 분석하기','Analyze photo','分析照片','写真を分析','分析照片','分析相片'],
    loading:['간판을 살펴보고 있어요…','Reading the sign…','正在识别招牌…','看板を確認しています…','正在辨識招牌…','睇緊招牌…'],
    cancel:['분석 취소','Cancel analysis','取消分析','分析をキャンセル','取消分析','取消分析'],
    clear:['사진 지우기','Remove photo','移除照片','写真を削除','移除照片','移除相片'],
    estimate:['AI가 추정한 내용이에요. 정확한 지점·영업시간·서비스는 매장에서 확인해주세요.','AI estimate—not a verified branch or service listing. Confirm details with the business.','这是 AI 推测，并非已核实的门店信息。请向店家确认具体服务。','AIによる推定です。店舗・営業時間・サービスはお店に確認してください。','這是 AI 推測，並非已查證的門市資訊。請向店家確認服務。','呢啲係 AI 推測，唔係已核實嘅分店資料。服務詳情請問店員。'],
    result:['사진에서 찾은 간판','Sign found in your photo','照片中的招牌','写真から見つかった看板','照片中的招牌','相片入面嘅招牌'],
    uncertain:['간판을 확실히 읽지 못했어요. 더 가까이서 하나만 찍어주세요.','We couldn’t identify one clear sign. Move closer and try again.','无法确定招牌，请靠近并只拍一个招牌。','看板を特定できませんでした。近づいて一つだけ撮影してください。','無法確定招牌，請靠近並只拍一個招牌。','未能認清招牌，行近啲再影一個招牌。'],
    no_sign:['간판을 찾지 못했어요. 간판이 보이는 사진으로 다시 시도해주세요.','No sign found. Try a photo with a clearly visible sign.','未找到招牌，请换一张能看清招牌的照片。','看板が見つかりませんでした。看板がはっきり写った写真を選んでください。','找不到招牌，請換一張能看清招牌的照片。','搵唔到招牌，請揀張影得清楚嘅招牌相。'],
    phrase:['이렇게 확인해보세요','Ask to confirm','可以这样询问','こう聞いてみましょう','可以這樣詢問','可以咁樣問'],
    match:['관련 간판 학습 카드','Related sign cards','相关招牌学习卡','関連する看板カード','相關招牌學習卡','相關招牌學習卡'],
    unmatched:['등록된 학습 카드와 연결되지 않았어요. 위 설명은 AI의 추정이에요.','No matching learning card yet. The explanation above is an AI estimate.','暂无匹配的学习卡，以上说明为 AI 推测。','一致する学習カードはありません。上の説明はAIによる推定です。','暫無相符的學習卡，以上說明為 AI 推測。','暫時冇相符嘅學習卡，上面嘅說明係 AI 推測。'],
    open:['설명·단어·문장 보기','Open guide and phrases','查看说明和用语','説明・単語・フレーズを見る','查看說明與用語','睇說明同常用語'],
    save:['간판 저장','Save sign','收藏招牌','看板を保存','收藏招牌','收藏招牌'],
    saved:['저장했어요','Saved','已收藏','保存しました','已收藏','已收藏'],
    setup:['분석 서버 연결이 필요해요. 로컬 웹 주소 또는 연결된 앱에서 사용해주세요.','Connect an analysis server and use the local web address or configured app.','请连接分析服务器，并通过本地网址或已配置的应用使用。','分析サーバーに接続し、ローカルURLか設定済みのアプリで利用してください。','請連接分析伺服器，透過本機網址或已設定的應用程式使用。','請連接分析伺服器，用本機網址或已設定嘅應用程式。'],
    failed:['분석하지 못했어요. 연결 상태를 확인하고 다시 시도해주세요.','Analysis failed. Check your connection and try again.','分析失败，请检查网络后重试。','分析できませんでした。接続を確認して再試行してください。','分析失敗，請檢查連線後重試。','分析失敗，請檢查連線再試。'],
    rate:['요청이 많아요. 잠시 후 다시 시도해주세요.','Too many requests. Please try again shortly.','请求过多，请稍后重试。','リクエストが多いため、しばらくしてから再試行してください。','請求過多，請稍後重試。','請求太多，請等一陣再試。'],
    auth:['분석 API 설정을 확인해야 해요. 관리자에게 알려주세요.','The analysis API needs configuration. Contact the app administrator.','分析 API 设置有误，请联系管理员。','分析APIの設定が必要です。管理者にお知らせください。','分析 API 設定有誤，請聯絡管理員。','分析 API 設定有問題，請通知管理員。'],
    timeout:['분석 시간이 길어지고 있어요. 잠시 후 다시 시도해주세요.','Analysis timed out. Please try again.','分析超时，请重试。','分析がタイムアウトしました。再試行してください。','分析逾時，請重試。','分析逾時，請再試。'],
    invalid:['사진을 열 수 없어요. 12MB 이하의 다른 이미지로 시도해주세요.','Couldn’t open this photo. Choose another image under 12 MB.','无法打开照片，请选择小于 12MB 的其他图片。','写真を開けません。12MB以下の別の画像を選んでください。','無法開啟照片，請選擇小於 12MB 的其他圖片。','開唔到相片，請揀另一張小過 12MB 嘅圖片。'],
    permission:['촬영·사진 선택을 완료하지 못했어요. 기기 권한을 확인하거나 다른 사진을 선택해주세요.','Photo selection wasn’t completed. Check device permissions or choose another photo.','未能完成照片选择，请检查设备权限或选择其他照片。','写真の選択が完了しませんでした。端末の権限を確認するか、別の写真を選んでください。','未能完成照片選擇，請檢查裝置權限或選擇其他照片。','未能完成揀相，請檢查裝置權限或者揀另一張相。']
  };
  Object.values(copy).forEach(registerTravelText);
  const privacyDialog=document.querySelector('#privacy-dialog');
  if(privacyDialog){const notice=document.createElement('p');bilingual(notice,...copy.privacy);privacyDialog.append(notice);}
  const host=document.querySelector('#scan-host');
  const make=(tag,key,cls)=>{const el=document.createElement(tag);if(key)bilingual(el,...copy[key]);if(cls)el.className=cls;return el;};
  const heading=make('h2','title'),hint=make('p','hint'),preview=make('div',null,'scan-preview'),placeholder=make('p','empty'),img=make('img');
  img.alt='선택한 간판 사진';img.hidden=true;preview.append(placeholder,img);
  const sources=make('div',null,'scan-sources'),camera=make('button','camera','secondary-wide'),gallery=make('button','gallery','secondary-wide');
  const input=make('input');input.type='file';input.accept='image/*';input.hidden=true;
  const privacy=make('p','privacy','scan-notice'),analyze=make('button','analyze','primary-wide'),clear=make('button','clear','secondary-wide'),cancel=make('button','cancel','secondary-wide');
  cancel.hidden=true;analyze.disabled=true;clear.hidden=true;
  const status=make('p');status.setAttribute('role','status');status.setAttribute('aria-live','polite');
  const result=make('section',null,'scan-result');result.hidden=true;
  sources.append(camera,gallery);host.append(heading,hint,preview,sources,input,privacy,analyze,cancel,clear,status,result);
  const label=document.querySelector('#scan-tab-label');bilingual(label,...copy.tab);
  const style=make('style');style.textContent='.scan-tab .tab-symbol{background:#164da0;color:white;border-radius:16px;padding:8px;display:grid;place-items:center}.scan-tab.active .tab-symbol{background:#cd2e3a}#scan-host{padding-bottom:28px}#scan-host h2{font-size:24px;margin:0 0 12px}#scan-host p{line-height:1.65}#scan-host .en{display:block;font-size:.8em;color:#697386;margin-top:5px}#scan-host .scan-preview{margin:20px 0;min-height:170px;background:#edf2fa;border:1px dashed #aebed5;border-radius:20px;display:grid;place-items:center;overflow:hidden;text-align:center;padding:12px}#scan-host .scan-preview img{width:100%;max-height:280px;object-fit:contain;border-radius:10px}#scan-host .scan-sources{display:grid;grid-template-columns:1fr 1fr;gap:10px}#scan-host button{cursor:pointer;min-height:48px;margin-bottom:10px}#scan-host button:disabled{opacity:.5;cursor:default}#scan-host .scan-notice{font-size:12px;background:#f4f6fa;border-radius:12px;padding:12px}#scan-host .scan-result{border-top:2px solid #164da0;margin-top:20px;padding-top:20px}#scan-host .scan-match{border:1px solid #d6dfed;border-radius:16px;padding:14px;margin:12px 0}#scan-host .scan-match button{width:100%}#scan-host [hidden]{display:none!important}@media(max-width:450px){.bottom-tabs .tab{font-size:10px;padding:5px 2px}.bottom-tabs .tab .en{font-size:8px}.scan-tab .tab-symbol{padding:5px;border-radius:12px}}';document.head.append(style);
  style.textContent += `
    #scan-host { padding: 24px 20px 32px; overflow-wrap: anywhere; }
    #scan-host > h2 { line-height: 1.35; margin: 0 0 14px; }
    #scan-host p { margin: 0 0 18px; }
    #scan-host .scan-preview p { margin: 0; }
    #scan-host .scan-sources { gap: 12px; }
    #scan-host .scan-notice { padding: 16px; margin: 16px 0; }
    #scan-host .scan-result { margin-top: 28px; padding-top: 24px; }
    #scan-host .scan-result > h3 { margin: 24px 0 12px; line-height: 1.45; }
    #scan-host .scan-result > h3:first-child { margin-top: 0; }
    #scan-host .scan-result > h2 { margin: 18px 0; }
    #scan-host .scan-match { padding: 18px; margin: 16px 0; }
    #scan-host .scan-match h3 { margin: 0 0 16px; }
  `;
  let image=null,busy=false,version=0,controller=null,selection=0;
  function note(key){if(key)bilingual(status,...copy[key]);else status.replaceChildren();}
  function setBusy(value){busy=value;camera.disabled=gallery.disabled=clear.disabled=value;analyze.disabled=value||!image;cancel.hidden=!value;}
  function stop(){version++;controller?.abort();setBusy(false);note();}
  function discard(){stop();selection++;image=null;img.removeAttribute('src');img.hidden=true;placeholder.hidden=false;clear.hidden=true;result.hidden=true;result.replaceChildren();input.value='';analyze.disabled=true;}
  async function prepare(blob){
    if(!blob||blob.size>12*1024*1024||!blob.type.startsWith('image/'))throw Error('INVALID_IMAGE');
    const url=URL.createObjectURL(blob),picture=new Image();
    try{await new Promise((resolve,reject)=>{picture.onload=resolve;picture.onerror=reject;picture.src=url;});
      const ratio=Math.min(1,1600/Math.max(picture.naturalWidth,picture.naturalHeight));
      const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(picture.naturalWidth*ratio));canvas.height=Math.max(1,Math.round(picture.naturalHeight*ratio));
      const ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(picture,0,0,canvas.width,canvas.height);
      const data=canvas.toDataURL('image/jpeg',.82);if(data.length>4_000_000)throw Error('INVALID_IMAGE');return data;
    }finally{URL.revokeObjectURL(url);}
  }
  async function chosen(blob){const token=++selection;try{const data=await prepare(blob);if(token!==selection)return;stop();image=data;img.src=data;img.hidden=false;placeholder.hidden=true;clear.hidden=false;result.hidden=true;result.replaceChildren();analyze.disabled=false;}catch{if(token===selection)note('invalid');}}
  async function pick(source){
    if(busy)return;
    const native=window.signSwipeNative;
    if(!native?.Camera){input.value='';if(source==='camera')input.setAttribute('capture','environment');else input.removeAttribute('capture');input.click();return;}
    try{
      const opts={quality:85,targetWidth:1600,targetHeight:1600,saveToGallery:false};
      const photo=source==='camera'?await native.Camera.takePhoto(opts):(await native.Camera.chooseFromGallery({...opts,allowMultipleSelection:false,limit:1})).results?.[0];
      if(photo?.webPath)await chosen(await(await fetch(photo.webPath)).blob());
    }catch(e){if(!/cancel/i.test(String(e?.message||e?.code)))note('permission');}
  }
  input.onchange=()=>{if(input.files[0])chosen(input.files[0]);};camera.onclick=()=>pick('camera');gallery.onclick=()=>pick('gallery');clear.onclick=discard;cancel.onclick=stop;
  const norm=s=>(s||'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
  function matches(data){
    // Exact brand-name alias matching only; generic category/description must never pick a branch.
    const name=norm(data.name);if(!name||data.status!=='identified')return[];
    return signs.filter(s=>[s.korean,s.spoken].some(alias=>{const a=norm(alias);return a.length>=2&&name===a;})).slice(0,3);
  }
  function pair(tag,value){const el=make(tag);el.textContent=value.ko;const secondary=make('span');secondary.className='en';secondary.lang=selectedLocale;secondary.textContent=value.secondary;el.append(secondary);return el;}
  function show(data){
    result.replaceChildren();result.hidden=false;
    if(data.status!=='identified'){result.append(make('h3',data.status==='no_sign'?'no_sign':'uncertain'));return;}
    result.append(make('h3','result'));const name=make('h2');name.textContent=data.name;result.append(name,pair('h3',data.category),pair('p',data.description),make('p','estimate','scan-notice'));
    if(data.visibleText){const text=make('p');text.textContent=data.visibleText;result.append(text);}
    if(data.phrase.ko)result.append(make('h3','phrase'),pair('p',data.phrase));
    const found=matches(data);
    if(!found.length){result.append(make('p','unmatched'));return;}
    result.append(make('h3','match'));
    for(const sign of found){const box=make('div',null,'scan-match'),title=make('h3'),open=make('button','open','secondary-wide'),save=make('button',state.saved.has(sign.id)?'saved':'save','primary-wide');title.textContent=sign.korean;save.disabled=state.saved.has(sign.id);open.onclick=()=>openSavedDetail(sign);save.onclick=()=>{state.saved.add(sign.id);window.dispatchEvent(new Event('signswipe:saved-change'));bilingual(save,...copy.saved);save.disabled=true;};box.append(title,open,save);result.append(box);}
  }
  async function request(payload){
    const native=window.signSwipeNative;
    if(native){if(!native.placesBaseUrl)throw Error('NOT_CONFIGURED');const r=await native.CapacitorHttp.post({url:new URL('/api/signs/analyze',native.placesBaseUrl).href,headers:{'Content-Type':'application/json',...native.apiHeaders},data:payload,connectTimeout:10000,readTimeout:40000});const d=typeof r.data==='string'?JSON.parse(r.data):r.data;if(r.status!==200)throw Error(d.error||'FAILED');return d.result;}
    if(location.protocol==='file:')throw Error('NOT_CONFIGURED');
    controller=new AbortController();const timer=setTimeout(()=>controller.abort(),40000);
    try{const r=await fetch('/api/signs/analyze',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:controller.signal});const d=await r.json();if(!r.ok)throw Error(d.error||'FAILED');return d.result;}finally{clearTimeout(timer);}
  }
  analyze.onclick=async()=>{if(!image||busy)return;const token=++version;setBusy(true);note('loading');result.hidden=true;result.replaceChildren();try{const data=await request({image:image.split(',')[1],mimeType:'image/jpeg',locale:selectedLocale});if(token!==version)return;show(data);note();}catch(e){if(token===version)note(e.message==='NOT_CONFIGURED'?'setup':e.message==='RATE_LIMIT'?'rate':e.message==='API_AUTH'?'auth':e.message==='TIMEOUT'||e.name==='AbortError'?'timeout':'failed');}finally{if(token===version)setBusy(false);}};
  window.addEventListener('signswipe:locale-change',()=>{stop();result.hidden=true;result.replaceChildren();});
  document.querySelectorAll('.tab').forEach(tab=>tab.addEventListener('click',()=>{if(tab.dataset.go!=='scan')stop();}));
})();
