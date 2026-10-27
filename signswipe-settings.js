// Honest capability states: no notification is scheduled by this prototype.
(() => {
  const copy = {
    pending: ['알림 준비 중','Reminders coming soon','提醒功能即将推出','通知機能は準備中です','提醒功能準備中','提醒功能準備中'],
    title: ['알림 기능을 준비하고 있어요','Reminders aren’t available yet','提醒功能尚未开放','通知機能はまだ利用できません','提醒功能尚未開放','提醒功能暫時未開放'],
    note: ['현재는 알림을 예약하지 않아요. 간판은 보관함에서 언제든 다시 볼 수 있어요.','Notifications aren’t scheduled yet. You can revisit signs in your Library anytime.','目前不会安排通知，您可以随时在招牌库查看看过的招牌。','通知はまだ予約されません。看板はライブラリでいつでも見返せます。','目前不會排程通知，您可以隨時在招牌庫查看看過的招牌。','暫時未會安排通知，你可以隨時喺招牌庫重溫睇過嘅招牌。'],
    privacy: ['개인정보와 데이터','Privacy and data','隐私与数据','プライバシーとデータ','隱私與資料','私隱與資料'],
    local: ['게스트의 저장 간판·스와이프 기록·설명 언어는 이 기기에 보관해요.','Guest saved signs, swipe history and language preferences stay on this device.','访客收藏、滑动记录和语言偏好保存在此设备上。','ゲストの保存した看板、スワイプ履歴、言語設定はこの端末に保存されます。','訪客收藏、滑動紀錄與語言偏好儲存在此裝置。','訪客收藏、滑動紀錄同語言設定會儲存喺呢部裝置。'],
    account: ['Google 계정을 연결하면 저장한 간판이 계정에 동기화돼요. 스와이프 기록은 이 기기에 남아요.','Connecting Google syncs saved signs to your account. Swipe history stays on this device.','关联 Google 后，收藏会同步到账户，滑动记录仍保留在此设备上。','Googleと連携すると保存した看板がアカウントに同期されます。スワイプ履歴はこの端末に残ります。','連結 Google 後，收藏會同步至帳號，滑動紀錄仍保留在此裝置。','連結 Google 後，收藏會同步到帳戶，滑動紀錄仍然留喺呢部裝置。'],
    google: ['지점 검색 시 입력한 검색어는 Google에 전송돼요. 위치 권한은 요청하지 않아요.','Branch searches send your search terms to Google. Location permission isn’t requested.','搜索门店时，搜索词会发送给 Google，不会请求位置权限。','店舗検索の検索語はGoogleに送信されます。位置情報の許可は求めません。','搜尋門市時，搜尋字詞會傳送給 Google，不會要求位置權限。','搜尋分店時，搜尋字詞會傳送畀 Google，唔會要求位置權限。'],
    close: ['닫기','Close','关闭','閉じる','關閉','關閉'],
    save: ['저장하기','Save sign','收藏招牌','看板を保存','收藏招牌','收藏招牌']
  };
  Object.values(copy).forEach(registerTravelText);
  bilingual(document.querySelector('#reminder-status'), ...copy.pending);
  bilingual(document.querySelector('#sheet-title'), ...copy.title);
  bilingual(document.querySelector('#sheet-title + p'), ...copy.note);
  const unavailable = document.querySelector('#allow-reminders');
  unavailable.disabled = true;
  bilingual(unavailable, ...copy.pending);
  unavailable.style.opacity = '.5';
  bilingual(document.querySelector('#not-now'), ...copy.close);
  document.querySelector('.progress-bar')?.remove();
  bilingual(document.querySelector('#learn-button span'), ...copy.save);
  const dialog = document.createElement('dialog');
  dialog.id = 'privacy-dialog';
  dialog.setAttribute('aria-labelledby','privacy-title');
  dialog.innerHTML = '<button type="button" class="privacy-close"></button><h2 id="privacy-title"></h2><p></p><p></p><p></p>';
  const text = (element,key)=>bilingual(element,...copy[key]);
  text(dialog.querySelector('button'),'close');text(dialog.querySelector('h2'),'privacy');
  ['local','account','google'].forEach((key,i)=>text(dialog.querySelectorAll('p')[i],key));
  dialog.querySelector('button').onclick=()=>dialog.close();
  document.body.append(dialog);
  const launch=document.querySelectorAll('.setting-row')[2];
  launch.onclick=()=>dialog.showModal();
  dialog.addEventListener('close',()=>launch.focus());
  const style=document.createElement('style');
  style.textContent='#privacy-dialog{width:min(420px,calc(100vw - 32px));max-height:85dvh;overflow:auto;padding:24px;border:0;border-radius:22px;color:#202735}#privacy-dialog::backdrop{background:#12243e88}#privacy-dialog p{line-height:1.7}#privacy-dialog button{display:block;margin-left:auto;min-height:44px;border:0;border-radius:12px;padding:8px 16px;background:#edf2fa;color:#164da0}';
  document.head.append(style);
})();
