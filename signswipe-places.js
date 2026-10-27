// Real branches only. Google content is requested on demand, never persisted.
(()=>{
 const rows={find:['실제 지점 찾기','Find a real branch','查找实际门店','実際の店舗を探す','尋找實際分店','尋找實際分店'],close:['닫기','Close','关闭','閉じる','關閉','關閉'],search:['검색','Search','搜索','検索','搜尋','搜尋'],back:['← 검색 결과','← Search results','← 搜索结果','← 検索結果','← 搜尋結果','← 搜尋結果'],hint:['사진 속 매장이 아닌 실제 방문할 지점을 선택하세요. 지역과 매장명을 함께 검색해주세요.','Choose the branch you plan to visit, not necessarily the store in the photo. Search by business and area.','请选择实际要去的门店，不一定是照片中的店。请输入店名和地区。','写真と同じ店舗とは限りません。店名と地域で検索して訪問先を選んでください。','請選擇實際要去的分店，不一定是照片中的店。請輸入店名與地區。','請選擇實際想去嘅分店，未必係相中店舖。請輸入店名同地區。'],loading:['불러오는 중…','Loading…','加载中…','読み込み中…','載入中…','載入中…'],empty:['검색 결과가 없어요. 지역을 더 구체적으로 입력해주세요.','No results. Try a more specific area.','没有结果，请输入更具体的地区。','見つかりません。地域を詳しく入力してください。','沒有結果，請輸入更明確的地區。','搵唔到結果，請輸入更具體嘅地區。'],directions:['Google Maps 길찾기 ↗','Directions in Google Maps ↗','Google Maps 路线 ↗','Google Mapsで経路を見る ↗','Google Maps 路線 ↗','Google Maps 路線 ↗'],more:['Google Maps에서 더 보기 ↗','View in Google Maps ↗','在 Google Maps 查看 ↗','Google Mapsで見る ↗','在 Google Maps 查看 ↗','喺 Google Maps 查看 ↗'],reviews:['Google 리뷰','Google reviews','Google 评价','Googleのクチコミ','Google 評論','Google 評論'],note:['Google이 제공한 관련성 순 리뷰 최대 5개예요. 전체·최신순 목록이 아니에요.','Up to 5 reviews, ordered by Google relevance—not all reviews or newest first.','最多5条，按Google相关性排序，并非全部或最新评价。','Googleの関連度順で最大5件。全件・新着順ではありません。','最多5則，依Google相關性排序，並非全部或最新評論。','最多5則，按Google相關性排序，唔係全部或最新評論。'],route:['외부 지도 서비스로 이동해요. 한국의 경로 제공 범위에 따라 길찾기가 제한될 수 있어요.','Opens an external map. Directions may be limited by coverage in Korea.','将打开外部地图，韩国路线可能受覆盖范围限制。','外部地図を開きます。韓国の対応範囲により経路が出ない場合があります。','將開啟外部地圖，韓國路線可能受支援範圍限制。','會開啟外部地圖，韓國路線可能受支援範圍限制。'],none:['표시할 Google 리뷰가 없어요.','No Google reviews available.','暂无可显示的Google评价。','表示できるGoogleのクチコミはありません。','暫無可顯示的Google評論。','暫時冇可顯示嘅Google評論。']};
 Object.assign(rows, {
  failed:['지점 정보를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.','We couldn’t load the branches. Please try again shortly.','暂时无法加载门店信息，请稍后重试。','店舗情報を読み込めませんでした。しばらくしてからもう一度お試しください。','暫時無法載入門市資訊，請稍後再試。','暫時載入唔到分店資料，請稍後再試。'],
  timeout:['연결이 오래 걸리고 있어요. 다시 검색해 주세요.','The request timed out. Please search again.','连接超时，请重新搜索。','接続がタイムアウトしました。もう一度検索してください。','連線逾時，請重新搜尋。','連線逾時，請再搜尋一次。'],
  setup:['앱의 지점 검색 연결을 준비 중이에요.','Branch search hasn’t been connected for this app yet.','此应用的门店搜索服务尚未连接。','アプリの店舗検索は接続準備中です。','此 App 的門市搜尋服務尚未連接。','呢個 App 嘅分店搜尋服務暫時未連接。']
 });
 Object.values(rows).forEach(registerTravelText);
 const node=(tag,key,cls)=>{const e=document.createElement(tag);if(cls)e.className=cls;bilingual(e,...rows[key]);return e;};
 const plain=(tag,value)=>{const e=document.createElement(tag);e.textContent=value||'';return e;};
 const style=document.createElement('style');style.textContent=`#places-dialog{width:min(430px,calc(100vw - 24px));max-height:92dvh;border:0;padding:0;background:transparent;color:var(--ink)}#places-dialog::backdrop{background:#10243e99}.places-toolbar{display:flex;justify-content:flex-end;padding-bottom:8px}.places-body{max-height:calc(92dvh - 78px);overflow:auto;overscroll-behavior:contain;background:white;border-radius:22px;padding:20px}#places-dialog button{min-height:44px;cursor:pointer}#places-dialog .en{display:block;font-size:12px;color:#617087;margin-top:5px;line-height:1.5}#places-dialog .primary-wide .en{color:white}#places-dialog p{font-size:14px;line-height:1.6}#places-dialog input{width:100%;padding:13px;border:1px solid #cad4e0;border-radius:12px;font:inherit;margin:10px 0}#places-dialog .place-result{display:block;width:100%;text-align:left;border:1px solid #d8e0e9;background:white;border-radius:14px;padding:16px;margin:12px 0;color:var(--ink)}#places-dialog article{border:1px solid #d8e0e9;border-radius:14px;padding:14px;margin-top:12px;overflow-wrap:anywhere}#places-dialog a{color:#164da0;display:block;margin:12px 0}#places-dialog [hidden]{display:none!important}.places-launch{margin:16px 0}`;document.head.append(style);
 const dialog=document.createElement('dialog');dialog.id='places-dialog';dialog.setAttribute('aria-labelledby','places-title');
 const toolbar=document.createElement('div');toolbar.className='places-toolbar';const close=node('button','close','primary-wide');close.style.width='auto';close.onclick=()=>dialog.close();toolbar.append(close);
 const body=document.createElement('div');body.className='places-body';const title=node('h2','find');title.id='places-title';const hint=node('p','hint');
 const form=document.createElement('form');const input=document.createElement('input');input.type='search';input.required=true;input.maxLength=100;input.setAttribute('aria-label','지역과 매장명 · Area and business');input.placeholder='GS25 홍대 / GS25 Hongdae';const submit=node('button','search','primary-wide');submit.type='submit';form.append(input,submit);
 const status=document.createElement('p');status.setAttribute('role','status');const results=document.createElement('div');const detail=document.createElement('div');const credit=plain('p','Google Maps');
 const examples={en:'GS25 홍대 / GS25 Hongdae','zh-CN':'GS25 홍대 / 弘大 GS25',ja:'GS25 홍대 / 弘大 GS25','zh-TW':'GS25 홍대 / 弘大 GS25','zh-HK':'GS25 홍대 / 弘大 GS25'};
 const updatePlaceholder=()=>{input.placeholder=examples[selectedLocale]||examples.en;};updatePlaceholder();
 window.addEventListener('signswipe:locale-change',updatePlaceholder);
 function link(label,url){const a=plain('a',label);try{const u=new URL(url);if(u.protocol==='https:'){a.href=u.href;a.target='_blank';a.rel='noopener';}}catch{}return a;}
 credit.append(link('Google Maps Terms','https://policies.google.com/terms'),link('Privacy','https://policies.google.com/privacy'));body.append(title,hint,form,status,results,detail,credit);dialog.append(toolbar,body);document.body.append(dialog);
 let version=0,controller;
 function cancel(){version++;controller?.abort();submit.disabled=false;}
 const host=document.querySelector('#visit-places-host');
 const active=()=>dialog.open||body.parentElement===host;
 const scrollTop=()=>{body.scrollTop=0;const screen=document.querySelector('#visit-screen');if(body.parentElement===host&&screen)screen.scrollTop=0;};
 function resetSearch(sign){cancel();resetPronunciation();form.hidden=false;results.hidden=false;hint.hidden=false;results.replaceChildren();detail.replaceChildren();status.textContent='';input.value=sign?.korean||'';scrollTop();}
 dialog.addEventListener('close',()=>{cancel();if(host){host.append(body);resetSearch();}});
 function showError(error){bilingual(status,...rows[error.message==='UNCONFIGURED'?'setup':error.name==='AbortError'?'timeout':'failed']);}
 async function api(url){
  const native=window.signSwipeNative;
  if(native){
   if(!native.placesBaseUrl)throw Error('UNCONFIGURED');
   const r=await native.CapacitorHttp.get({url:new URL(url,native.placesBaseUrl).href,connectTimeout:12000,readTimeout:15000,headers:{Accept:'application/json',...native.apiHeaders}});
   if(r.status<200||r.status>=300)throw Error('REQUEST_FAILED');
   return typeof r.data==='string'?JSON.parse(r.data):r.data;
  }
  if(location.protocol==='file:')throw Error('UNCONFIGURED');
  controller?.abort();controller=new AbortController();const timer=setTimeout(()=>controller.abort(),15000);
  try{const r=await fetch(url,{signal:controller.signal,cache:'no-store'});if(!r.ok)throw Error('REQUEST_FAILED');return await r.json();}finally{clearTimeout(timer);}
 }
 function attribution(parent,items){for(const a of items||[])parent.append(link(a.provider||'Provider',a.providerUri));}
 async function showPlace(id){const token=++version;bilingual(status,...rows.loading);try{const p=await api('/api/places/details?id='+encodeURIComponent(id));if(token!==version||!active())return;detail.replaceChildren();const back=node('button','back','secondary-wide');back.onclick=()=>{cancel();detail.replaceChildren();results.hidden=false;form.hidden=false;hint.hidden=false;status.textContent='';};detail.append(back,plain('h2',p.displayName?.text),plain('p',p.formattedAddress));
 const url=new URL('https://www.google.com/maps/dir/');url.search=new URLSearchParams({api:'1',destination:p.displayName?.text||p.formattedAddress,destination_place_id:p.id,travelmode:'transit'});const nav=link('',url);bilingual(nav,...rows.directions);const more=link('',p.googleMapsUri);bilingual(more,...rows.more);detail.append(nav,more,node('p','route'),node('h3','reviews'),plain('p',`${p.rating??'—'} / 5 · ${p.userRatingCount??0}`),node('p','note'));
 for(const r of p.reviews||[]){const article=document.createElement('article');article.append(link(r.authorAttribution?.displayName||'Google user',r.authorAttribution?.uri),plain('p',`${r.rating??'—'} / 5 · ${r.relativePublishTimeDescription||''}`),plain('p',r.text?.text||r.originalText?.text));if(r.originalText?.text&&r.originalText.text!==r.text?.text){const original=document.createElement('details');original.append(plain('summary','원문 · Original'),plain('p',r.originalText.text));article.append(plain('small','Google 번역 · Translated by Google'),original);}if(r.googleMapsUri)article.append(link('Google Maps ↗',r.googleMapsUri));detail.append(article);}
 if(!p.reviews?.length)detail.append(node('p','none'));attribution(detail,p.attributions);detail.append(link('Google Maps review policy','https://support.google.com/contributionpolicy/answer/7400114'));status.textContent='';results.hidden=true;form.hidden=true;hint.hidden=true;scrollTop();
 }catch(e){if(token===version)showError(e);}}
 form.onsubmit=async e=>{e.preventDefault();const q=input.value.trim();if(!q)return;const token=++version;submit.disabled=true;results.replaceChildren();detail.replaceChildren();bilingual(status,...rows.loading);try{const d=await api('/api/places/search?q='+encodeURIComponent(q));if(token!==version||!active())return;status.textContent='';if(!d.places?.length)bilingual(status,...rows.empty);for(const p of d.places||[]){const button=document.createElement('button');button.className='place-result';button.type='button';button.append(plain('strong',p.displayName?.text),plain('p',p.formattedAddress));button.onclick=()=>showPlace(p.id);results.append(button);attribution(results,p.attributions);}}catch(e){if(token===version)showError(e);}finally{if(token===version)submit.disabled=false;}};
 window.signSwipePlaces={open(sign){resetSearch(sign);dialog.append(body);if(!dialog.open)dialog.showModal();scrollTop();input.focus();},mount(){if(host&&!dialog.open){host.append(body);scrollTop();}}};
 if(host)host.append(body);
 document.querySelectorAll('.tab').forEach(tab=>tab.addEventListener('click',()=>{if(tab.dataset.go!=='visit'&&!dialog.open)cancel();}));
 function launch(parent,getSign){const button=node('button','find','secondary-wide places-launch');button.type='button';button.onclick=e=>{e.stopPropagation();window.signSwipePlaces.open(getSign());};parent.append(button);}
 launch(document.querySelector('.card-back'),()=>currentSign());
 launch(document.querySelector('#saved-detail .saved-detail-content'),()=>signs.find(s=>String(s.id)===document.querySelector('#saved-detail').dataset.signId));
})();
