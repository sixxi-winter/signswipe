// Review 05: only candidates 3 and 10 are approved.
const nextApprovedRows = [
 [3,'04','subway-exit-gates','나가는 곳','transport',['지하철 출구·개찰구','Subway exit and ticket gates','地铁出口与闸机','地下鉄の出口・改札','地鐵出口與閘門','地鐵出口及閘機'],['나가는 곳 글자와 화살표를 보고 출구 방향을 찾아요.','Look for the exit label and arrows to find your way out.','看出口文字和箭头寻找出口方向。','出口の表示と矢印で出口の方向を確認します。','看出口文字與箭頭尋找出口方向。','看出口文字及箭嘴找出口方向。']],
 [10,'12','seoul-battleship-park','서울함공원','support',['공원·관광지','Park and sightseeing spot','公园与景点','公園・観光スポット','公園與景點','公園及景點'],['서울함공원 이름과 배 그림을 보고 공원 입구를 알아봐요.','Recognize the park entrance by its Seoul Battleship Park name and ship symbol.','通过首尔舰公园名称和船形图标识别公园入口。','ソウル艦公園の名前と船のマークで入口を見つけます。','透過首爾艦公園名稱與船形圖示辨識公園入口。','透過首爾艦公園名稱及船形圖案辨認公園入口。']]
];
const nextPhraseRows = {
 'subway-exit-gates':[['개찰구','Ticket gate','闸机','改札','閘門','閘機'],['나가는 곳','Way out','出口','出口','出口','出口'],['출구는 어느 쪽이에요?','Which way is the exit?','出口在哪边？','出口はどちらですか。','出口在哪邊？','出口在哪邊？'],['교통카드가 안 찍혀요.','My transit card will not scan.','我的交通卡刷不了。','交通カードが読み取れません。','我的交通卡感應不了。','我的交通卡拍唔到。']],
 'seoul-battleship-park':[['안내소','Information desk','咨询处','案内所','服務台','詢問處'],['관람','Sightseeing','参观','見学','參觀','參觀'],['배 안에 들어갈 수 있어요?','Can I go inside the ship?','可以进船里面吗？','船の中に入れますか。','可以進船裡面嗎？','可以入船裏面嗎？'],['관람은 몇 시까지예요?','What time does visiting end?','可以参观到几点？','見学は何時までですか。','可以參觀到幾點？','可以參觀到幾點？']]
};
const approvedNextSigns = nextApprovedRows.map(([number,asset,id,korean,category,meaning,context])=>{
 const m=registerTravelText(meaning),c=registerTravelText(context),rows=nextPhraseRows[id];
 rows.forEach(registerTravelText);placePhraseGroups[id]={words:rows.slice(0,2),sentences:rows.slice(2)};signPhraseGroup[id]=id;
 return {id,korean,spoken:korean,category,meaningKo:m.ko,meaning:m.en,contextKo:c.ko,context:c.en,clueKo:travelClue.ko,clue:travelClue.en,romanization:'',signType:m.en,image:`assets/next-review/${asset}.jpg`,alt:`${korean} 실제 안내 표지 사진`,sourcePage:`signswipe-next-photo-review.html#candidate-${number}`};
});
