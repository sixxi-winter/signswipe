// Live Google data is never mixed with fictional reviews or persisted locally.
(()=>{
 const find=s=>document.querySelector(s);
 const block=document.createElement('section');block.className='page';
 block.innerHTML='<h2>실제 지점 찾기<span class="en">Search real places · Google Maps</span></h2><p>지역과 매장명을 함께 입력하세요. 예: GS25 홍대<span class="en">Enter a business and area, e.g. GS25 Hongdae.</span></p><form class="search"><input aria-label="실제 지점 검색" maxlength="100" required placeholder="GS25 홍대"><button class="primary">실제 검색</button></form><p role="status" class="intro"></p><div class="live-results"></div><p style="font-size:12px">Powered by Google Maps · <a href="https://policies.google.com/terms" target="_blank" rel="noopener">Google 약관</a> · <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">개인정보처리방침</a></p>';
 find('header').after(block);
 const status=block.querySelector('[role=status]');const result=block.querySelector('.live-results');const submit=block.querySelector('button');
 const live=document.createElement('section');live.className='page';live.hidden=true;find('footer').before(live);
 let requestId=0;
 const text=(tag,value,cls)=>{const e=document.createElement(tag);e.textContent=value||'';if(cls)e.className=cls;return e;};
 function link(label,url){const a=text('a',label);try{const u=new URL(url);if(u.protocol!=='https:')return a;a.href=u.href;a.target='_blank';a.rel='noopener';}catch{}return a;}
 function credits(parent,items){for(const a of items||[])parent.append(link(a.provider||'Data provider',a.providerUri));}
 async function api(url){const r=await fetch(url,{cache:'no-store',signal:AbortSignal.timeout(15000)});const d=await r.json();if(!r.ok)throw Error(d.error||'조회 실패');return d;}
 async function showPlace(id){const token=++requestId;status.textContent='지점 정보와 Google 리뷰를 불러오는 중…';try{const p=await api('/api/places/details?id='+encodeURIComponent(id));if(token!==requestId)return;
  live.replaceChildren();const back=text('button','← 검색 결과로 돌아가기 · Back to results','back');back.onclick=()=>{live.hidden=true;block.hidden=false;find('#search-page').hidden=false;};live.append(back,text('h1',p.displayName?.text),text('p',p.formattedAddress));
  const nav=new URL('https://www.google.com/maps/dir/');nav.search=new URLSearchParams({api:'1',destination:p.displayName?.text||p.formattedAddress,destination_place_id:p.id,travelmode:'transit'});
  const actions=document.createElement('div');actions.className='actions';actions.append(link('Google Maps 길찾기 ↗',nav),link('Google Maps에서 더 보기 ↗',p.googleMapsUri));live.append(actions,text('p','한국 경로 지원 범위에 따라 결과가 없을 수 있어요. 외부 Google Maps로 이동합니다.','note'));
  live.append(text('h2','Google 리뷰 · Google reviews'),text('p',p.rating?`${p.rating} / 5 · 전체 평가 ${p.userRatingCount||0}개`:'아직 Google 평점이 없어요.'));
  live.append(text('p','Google이 제공한 관련성 순 리뷰 최대 5개입니다. 전체 리뷰나 최신순 목록이 아닙니다. · Up to 5 reviews, selected by Google relevance.','intro'));
  for(const r of p.reviews||[]){const card=document.createElement('article');card.className='review';card.append(link(r.authorAttribution?.displayName||'Google 사용자',r.authorAttribution?.uri),text('p',`${r.rating||0} / 5 · ${r.relativePublishTimeDescription||''}`),text('p',r.text?.text||r.originalText?.text||'텍스트 없는 평가'));
   if(r.originalText?.text&&r.originalText.text!==r.text?.text){const details=document.createElement('details');details.append(text('summary','원문 보기 · Original'),text('p',r.originalText.text));card.append(text('small','Google 번역 · Translated by Google'),details);}
   if(r.googleMapsUri)card.append(link('Google Maps에서 리뷰 보기 ↗',r.googleMapsUri));live.append(card);
  }
  if(!p.reviews?.length)live.append(text('p',p.demoMode?'데모 키는 리뷰 조회를 지원하지 않아요. Google Maps에서 확인해주세요. · Reviews are unavailable with a demo key.':'표시할 Google 리뷰가 없어요. · No reviews available.'));
  credits(live,p.attributions);live.append(text('p','Google Maps 제공 · SignSwipe 예시 후기와 별개입니다.','note'),link('Google 리뷰 정책','https://support.google.com/contributionpolicy/answer/7400114'));
  block.hidden=true;find('#search-page').hidden=true;find('#detail-page').hidden=true;find('#write-page').hidden=true;live.hidden=false;window.scrollTo(0,0);status.textContent='';
 }catch(e){if(token===requestId)status.textContent=e.name==='TimeoutError'?'요청 시간이 초과됐어요. 다시 시도해주세요.':e.message;}}
 block.querySelector('form').onsubmit=async e=>{e.preventDefault();const q=block.querySelector('input').value.trim();if(!q)return;const token=++requestId;submit.disabled=true;result.replaceChildren();status.textContent='Google에서 검색 중…';try{if(location.protocol==='file:')throw Error('실제 검색은 http://localhost:3010 에서 이용해주세요.');const d=await api('/api/places/search?q='+encodeURIComponent(q));if(token!==requestId)return;status.textContent=d.places?.length?'지점명과 주소를 확인한 뒤 선택하세요.':'검색 결과가 없어요.';for(const p of d.places||[]){const b=document.createElement('button');b.className='branch';b.append(text('strong',p.displayName?.text),text('p',p.formattedAddress),text('span','실제 지점 · Google Maps','pill'));b.onclick=()=>showPlace(p.id);result.append(b);credits(result,p.attributions);}}catch(e){status.textContent=e.message;}finally{submit.disabled=false;}};
 status.textContent='예시 화면과 별개인 실제 Google 검색입니다. 연결에는 서버 API 키가 필요해요.';
})();
