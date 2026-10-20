(() => {
  const endpoint = 'http://127.0.0.1:8787/api/typecast/pronunciation';
  let typecastReady = false, audio = null, utterance = null, button = null;
  let controller = null, blobUrl = null, version = 0, mainButton = false;
  const clips = window.signSwipeAudioFiles || {};
  const normalize = text => text.trim().normalize('NFC');
  const notify = (ko, en) => { showToast(ko); announce(en); };
  function reset() {
    version++;
    if (controller) controller.abort(); controller = null;
    if (audio) { audio.pause(); audio.removeAttribute('src'); audio.load(); audio = null; }
    if (utterance && window.speechSynthesis) speechSynthesis.cancel(); utterance = null;
    if (blobUrl) URL.revokeObjectURL(blobUrl); blobUrl = null;
    if (button) {
      button.classList.remove('playing', 'audio-loading');
      button.setAttribute('aria-pressed','false'); button.removeAttribute('aria-busy');
      if (mainButton) bilingual(button,'▶ 발음 듣기','Play pronunciation');
      else button.querySelector('.phrase-speaker').textContent = '▶';
      button.setAttribute('aria-label', `${button.dataset.spoken || ''} 발음 듣기`);
    }
    button = null;
  }
  function activate(target, main, state, source) {
    button=target; mainButton=main;
    target.classList.add('playing'); target.setAttribute('aria-pressed','true');
    target.setAttribute('aria-label', `${target.dataset.spoken} ${state === 'loading' ? '불러오기 취소' : '재생 중지'}`);
    if (state === 'loading') target.setAttribute('aria-busy','true'); else target.removeAttribute('aria-busy');
    if (main) bilingual(target,state === 'loading' ? '음성 불러오는 중…' : source === 'device' ? '■ 기기 음성 재생 중' : '■ 재생 중지',state === 'loading' ? 'Loading voice…' : source === 'device' ? 'Device voice · Stop' : 'Stop pronunciation');
    else target.querySelector('.phrase-speaker').textContent = state === 'loading' ? '…' : '■';
    target.dataset.audioSource = source;
  }
  function native(text, target, main) {
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
      notify('이 기기에서는 기본 음성을 사용할 수 없어요. 은경 음성 파일을 준비해 주세요.','Device speech is unavailable. Typecast audio is required.'); return;
    }
    const current = version;
    utterance = new SpeechSynthesisUtterance(text); utterance.lang='ko-KR'; utterance.rate=.9;
    const voices = speechSynthesis.getVoices();
    const korean = voices.find(v=>v.lang.toLowerCase().startsWith('ko'));
    if (korean) utterance.voice=korean;
    activate(target,main,'playing','device');
    utterance.onend=()=>{if(current===version)reset();};
    utterance.onerror=event=>{if(current!==version)return;reset();if(event.error!=='canceled' && event.error!=='interrupted')notify('음성을 재생하지 못했어요. 기기의 한국어 음성 설정을 확인해 주세요.','Could not play Korean device speech.');};
    // Called directly from the tap, preserving iPhone user activation.
    speechSynthesis.speak(utterance);
    announce(`${text}. Device Korean voice playing.`);
  }
  async function play(text, target, {main=false}={}) {
    const stopOnly = button===target;
    reset(); if(stopOnly)return;
    text=normalize(text); if(!text)return;
    target.dataset.spoken=text;
    const file=clips[text];
    if (!file && !typecastReady) { native(text,target,main); return; }
    const current=version;
    activate(target,main,'loading','typecast');
    try {
      if (file) audio=new Audio(file);
      else {
        controller=new AbortController();
        const timeout=setTimeout(()=>controller?.abort(),20000);
        let response;
        try {response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text}),signal:controller.signal});}
        finally {clearTimeout(timeout);}
        if(current!==version)return;
        if(!response.ok)throw Error('voice-request-failed');
        const blob=await response.blob();
        if(current!==version)return;
        if(!blob.size || !blob.type.startsWith('audio/'))throw Error('invalid-audio');
        blobUrl=URL.createObjectURL(blob); audio=new Audio(blobUrl);
      }
      audio.addEventListener('ended',()=>{if(current===version)reset();},{once:true});
      audio.addEventListener('error',()=>{if(current===version){reset();notify('음성 파일을 재생하지 못했어요. 다시 눌러 주세요.','Audio could not be played. Try again.');}},{once:true});
      activate(target,main,'playing','typecast');
      await audio.play();
      if(current===version)announce(`${text}. Typecast Eun-gyeong voice playing.`);
    } catch {
      if(current!==version)return;
      reset(); notify('음성을 불러오지 못했어요. 연결 상태를 확인하고 다시 눌러 주세요.','Could not load pronunciation. Check your connection and try again.');
    }
  }
  const probe=new AbortController();
  const probeTimer=setTimeout(()=>probe.abort(),2500);
  fetch('http://127.0.0.1:8787/api/typecast/status',{signal:probe.signal})
    .then(r=>r.ok?r.json():null).then(data=>{typecastReady=data?.configured===true;})
    .catch(()=>{}).finally(()=>clearTimeout(probeTimer));
  window.addEventListener('pagehide',reset);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)reset();});
  window.signSwipeSpeech={play,reset};
})();
