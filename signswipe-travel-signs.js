// Approved review numbers: 1, 2, 3, 5, 6, 7, 9. Review numbers are not asset IDs.
const travelRows = [
  [1,'flight-board','출발·도착','공항 운항 안내','Flight information','航班信息','運航案内','航班資訊','航班資訊',
    ['항공편의 출발·도착 정보를 확인하는 전광판이에요.','Check flight departures and arrivals here.','在这里查看航班出发和到达信息。','出発・到着便の情報を確認する掲示板です。','在這裡查看航班出發與抵達資訊。','在這裏查看航班離港及抵港資訊。'],'airport'],
  [2,'airport-transport','버스·택시','공항 교통 안내','Ground transport','地面交通','地上交通','地面交通','地面交通',
    ['버스와 택시 승차장으로 나가는 방향을 알려줘요.','Follow the signs toward bus and taxi pick-up areas.','按指示前往巴士和出租车乘车区。','バス・タクシー乗り場への案内です。','依指示前往巴士與計程車乘車區。','按指示前往巴士及的士上客區。'],'transport'],
  [3,'airport-taxi','택시','택시 승차장','Taxi stand','出租车乘车处','タクシー乗り場','計程車乘車處','的士站',
    ['목적지와 택시 종류에 맞는 줄을 찾을 때 보는 표지예요.','Find the taxi queue for your destination and taxi type.','寻找符合目的地和车型的出租车队列。','目的地やタクシーの種類に合う列を確認します。','尋找符合目的地與車種的計程車隊伍。','按目的地及的士種類找合適的隊伍。'],'transport'],
  [5,'arex-terminal2','인천공항 2터미널','공항철도 역','Airport railroad station','机场铁路车站','空港鉄道の駅','機場鐵路車站','機場鐵路車站',
    ['공항철도 역 이름이에요. 항공편의 터미널과 같은지 확인하세요.','Match the airport terminal to your flight.','请确认机场航站楼与航班一致。','利用便のターミナルと一致するか確認しましょう。','請確認機場航廈與航班一致。','請確認機場客運大樓與航班一致。'],'rail'],
  [6,'gimpo-line5','김포공항','5호선 지하철역','Line 5 subway station','5号线地铁站','地下鉄5号線の駅','5號線地鐵站','5號線地鐵站',
    ['보라색 5호선의 김포공항역 표지예요. 역 이름과 노선 번호를 함께 봐요.','Check the station name and Line 5 number together.','请同时确认站名和5号线标志。','駅名と5号線の番号を一緒に確認しましょう。','請同時確認站名與5號線標誌。','請同時確認站名及5號線標誌。'],'rail'],
  [7,'line2-platform','2호선 타는 곳','지하철 승강장 안내','Subway platform directions','地铁站台指引','地下鉄ホームへの案内','地鐵月台指引','地鐵月台指示',
    ['초록색 숫자 2와 화살표가 2호선 승강장 방향을 알려줘요.','The green 2 and arrow point toward the Line 2 platforms.','绿色数字2和箭头指向2号线站台。','緑の数字2と矢印が2号線ホームへの目印です。','綠色數字2與箭頭指向2號線月台。','綠色數字2及箭嘴指向2號線月台。'],'rail'],
  [9,'seoul-transfer','갈아타는 곳','지하철 환승 통로','Subway transfer passage','地铁换乘通道','地下鉄の乗り換え通路','地鐵轉乘通道','地鐵轉線通道',
    ['다른 노선으로 이동하는 길이에요. 원하는 노선 표시와 화살표를 따라가요.','Follow your next line symbol and arrow to transfer.','按目标线路标志和箭头换乘。','乗り換える路線のマークと矢印に従いましょう。','依目標路線標誌與箭頭轉乘。','按目標路線標誌及箭嘴轉線。'],'rail']
];
function registerTravelText([ko,en,cn,ja,tw,hk]) {
  signSwipeTranslations[en]={en,'zh-CN':cn,ja,'zh-TW':tw,'zh-HK':hk};
  return {ko,en};
}
const travelClue=registerTravelText(['사진 속 글자·숫자·화살표를 함께 보세요. 과거 사진이므로 현재 시간표·요금·동선은 현장에서 확인하세요.','Read the words, numbers and arrows together. This is a historical photo; check current schedules, fares and directions on site.','请结合文字、数字和箭头识别。照片为历史照片，请现场确认最新时刻表、票价和路线。','文字・数字・矢印を一緒に見ましょう。過去の写真なので、最新の時刻・運賃・経路は現地で確認してください。','請結合文字、數字與箭頭辨識。這是歷史照片，最新時刻、票價與動線請現場確認。','請結合文字、數字及箭嘴辨認。這是舊照片，最新時間表、收費及路線請在現場確認。']);
Object.assign(placePhraseGroups, {
  airport:{words:[['출발','Departure','出发','出発','出發','離港'],['도착','Arrival','到达','到着','抵達','抵港']],sentences:[['탑승구는 어디예요?','Where is the boarding gate?','登机口在哪里？','搭乗口はどこですか。','登機門在哪裡？','登機閘口在哪裏？'],['몇 번 터미널이에요?','Which terminal is it?','是几号航站楼？','何番ターミナルですか。','是第幾航廈？','是幾號客運大樓？']]},
  transport:{words:[['승차장','Pick-up area','乘车处','乗り場','乘車處','上客區'],['목적지','Destination','目的地','目的地','目的地','目的地']],sentences:[['택시 타는 곳은 어디예요?','Where is the taxi stand?','出租车乘车处在哪里？','タクシー乗り場はどこですか。','計程車乘車處在哪裡？','的士站在哪裏？'],['서울역으로 가 주세요.','Please take me to Seoul Station.','请带我去首尔站。','ソウル駅までお願いします。','請載我去首爾站。','請載我去首爾站。']]},
  rail:{words:[['환승','Transfer','换乘','乗り換え','轉乘','轉線'],['승강장','Platform','站台','ホーム','月台','月台']],sentences:[['이 열차 서울역에 가요?','Does this train go to Seoul Station?','这班列车去首尔站吗？','この電車はソウル駅に行きますか。','這班列車會到首爾站嗎？','這班列車去首爾站嗎？'],['어디에서 갈아타요?','Where do I transfer?','在哪里换乘？','どこで乗り換えますか。','在哪裡轉乘？','在哪裏轉線？']]}
});
for(const group of ['airport','transport','rail']) for(const row of [...placePhraseGroups[group].words,...placePhraseGroups[group].sentences]) registerTravelText(row);
const approvedTravelSigns=travelRows.map(([n,id,korean,ko,en,cn,ja,tw,hk,context,group])=>{
  registerTravelText([ko,en,cn,ja,tw,hk]);
  const description=registerTravelText(context);
  signPhraseGroup[id]=group;
  return {id,korean,spoken:korean,meaningKo:ko,meaning:en,contextKo:description.ko,context:description.en,clueKo:travelClue.ko,clue:travelClue.en,romanization:'',signType:en,image:`assets/travel-review/${String(n).padStart(2,'0')}.jpg`,alt:`${korean} 실제 안내 표지 사진`,sourcePage:`signswipe-travel-photo-review.html#candidate-${n}`};
});
