// Review 03: only candidates 1,2,3,4,5,8,9 are approved. Asset numbers differ.
const categoryApprovedRows = [
 [1,'01','hongik-exit','홍대입구역 9번 출구','transport',['지하철 출입구','Subway entrance','地铁出入口','地下鉄の出入口','地鐵出入口','地鐵出入口'],['역 이름과 출구 번호를 보고 입구나 약속 장소를 찾아요.','Use the station name and exit number to find your entrance or meeting point.','根据站名和出口号码寻找入口或见面地点。','駅名と出口番号で入口や待ち合わせ場所を探します。','依站名與出口號碼找入口或見面地點。','按站名及出口號碼找入口或集合地點。']],
 [2,'02','bus-stop','버스정류장','transport',['버스 타는 곳','Bus stop','公交站','バス停','公車站','巴士站'],['정류장 이름과 노선을 확인하고 버스를 기다려요.','Check the stop name and routes before waiting for your bus.','确认站名和路线后等车。','停留所名と路線を確認してバスを待ちます。','確認站名與路線後等車。','確認站名及路線後等車。']],
 [3,'03','bus-arrivals','버스 도착 안내','transport',['도착 정보 전광판','Bus arrival display','公交到站信息屏','バス到着案内','公車到站資訊看板','巴士到站資訊屏幕'],['버스 번호와 남은 대기 시간을 확인하는 전광판이에요.','Check bus numbers and estimated waiting times here.','查看公交号码和预计等候时间。','バス番号と到着までの目安を確認できます。','查看公車號碼與預估等候時間。','查看巴士號碼及預計等候時間。']],
 [4,'04','homeplus','홈플러스','essentials',['대형마트','Hypermarket','大型超市','大型スーパー','大型超市','大型超級市場'],['식료품과 생활용품을 살 수 있는 대형마트 간판이에요.','A hypermarket sign for groceries and everyday essentials.','可购买食品和日用品的大型超市招牌。','食品や日用品を買える大型スーパーの看板です。','可購買食品與日用品的大型超市招牌。','可購買食品及日用品的大型超市招牌。']],
 [5,'06','lotte-mart','롯데마트','essentials',['대형마트','Hypermarket','大型超市','大型スーパー','大型超市','大型超級市場'],['한국 과자와 식품, 여행 중 필요한 물건을 살 수 있어요.','Shop for Korean snacks, groceries and travel essentials.','可购买韩国零食、食品和旅行用品。','韓国のお菓子や食品、旅行用品を買えます。','可購買韓國零食、食品與旅行用品。','可購買韓國零食、食品及旅行用品。']],
 [8,'09','tourist-police','관광경찰','support',['관광객 도움 창구','Tourist assistance','游客援助','観光客の相談窓口','旅客協助','旅客支援'],['여행 중 어려움이 생겼을 때 도움을 요청할 곳을 알아보는 표지예요.','Recognize tourist police signs when you need help during your trip.','旅行遇到困难时，可寻找旅游警察标志求助。','旅行中に困ったとき、観光警察の表示を目印に相談できます。','旅行遇到困難時，可尋找觀光警察標誌求助。','旅途中遇到困難時，可找旅遊警察標誌求助。']],
 [9,'10','airport-post','우편취급국','support',['우편 서비스','Postal services','邮政服务','郵便サービス','郵政服務','郵政服務'],['우편물을 보내는 곳이에요. 국제 배송 가능 여부와 요금은 창구에 물어보세요.','A postal counter. Ask staff about international shipping and fees.','邮政柜台。请询问国际邮寄服务及费用。','郵便の窓口です。国際発送の可否や料金は係員に確認しましょう。','郵政櫃台。請詢問國際郵寄服務與費用。','郵政櫃位。請查詢國際郵寄服務及收費。']]
];
const categoryPhraseRows = {
 'hongik-exit':[['출구','Exit','出口','出口','出口','出口'],['약속 장소','Meeting point','见面地点','待ち合わせ場所','見面地點','集合地點'],['9번 출구는 어디예요?','Where is Exit 9?','9号出口在哪里？','9番出口はどこですか。','9號出口在哪裡？','9號出口在哪裏？'],['여기가 홍대입구역 맞아요?','Is this Hongik University station?','这里是弘大入口站吗？','ここは弘大入口駅ですか。','這裡是弘大入口站嗎？','這裏是弘大入口站嗎？']],
 'bus-stop':[['정류장','Bus stop','公交站','バス停','公車站','巴士站'],['노선','Route','路线','路線','路線','路線'],['이 버스 명동에 가요?','Does this bus go to Myeongdong?','这辆公交去明洞吗？','このバスは明洞へ行きますか。','這班公車去明洞嗎？','這班巴士去明洞嗎？'],['어디에서 내려야 해요?','Where should I get off?','应该在哪里下车？','どこで降りればいいですか。','應該在哪裡下車？','應該在哪裏落車？']],
 'bus-arrivals':[['곧 도착','Arriving soon','即将到站','まもなく到着','即將到站','即將到站'],['대기 시간','Waiting time','等候时间','待ち時間','等候時間','等候時間'],['버스가 몇 분 뒤에 와요?','How many minutes until the bus arrives?','公交还有几分钟到？','バスはあと何分で来ますか。','公車還有幾分鐘到？','巴士還有幾分鐘到？'],['이 번호가 제가 탈 버스예요?','Is this the number of the bus I should take?','这是我要坐的公交号码吗？','乗るバスの番号はこれですか。','這是我要搭的公車號碼嗎？','這是我要搭的巴士號碼嗎？']],
 homeplus:[['장바구니','Shopping basket','购物篮','買い物かご','購物籃','購物籃'],['계산대','Checkout','收银台','レジ','收銀台','收銀處'],['계산대는 어디예요?','Where is the checkout?','收银台在哪里？','レジはどこですか。','收銀台在哪裡？','收銀處在哪裏？'],['장바구니 사용해도 돼요?','May I use a shopping basket?','可以用购物篮吗？','買い物かごを使ってもいいですか。','可以用購物籃嗎？','可以用購物籃嗎？']],
 'lotte-mart':[['과자','Snacks','零食','お菓子','零食','零食'],['선물','Gift','礼物','お土産','禮物','禮物'],['과자 코너는 어디예요?','Where is the snack section?','零食区在哪里？','お菓子売り場はどこですか。','零食區在哪裡？','零食區在哪裏？'],['이거 낱개로도 팔아요?','Do you sell these individually?','这个单个也卖吗？','これは一個ずつでも買えますか。','這個也有單賣嗎？','這個可以單買嗎？']],
 'tourist-police':[['분실물','Lost item','遗失物品','落とし物','遺失物品','失物'],['도움','Help','帮助','助け','協助','協助'],['지갑을 잃어버렸어요.','I lost my wallet.','我的钱包丢了。','財布をなくしました。','我的錢包不見了。','我的銀包不見了。'],['도와주실 수 있어요?','Could you help me?','能帮帮我吗？','助けてもらえますか。','可以幫幫我嗎？','可以幫幫我嗎？']],
 'airport-post':[['우표','Stamp','邮票','切手','郵票','郵票'],['소포','Parcel','包裹','小包','包裹','包裹'],['이 소포를 해외로 보내고 싶어요.','I would like to send this parcel overseas.','我想把这个包裹寄到国外。','この小包を海外へ送りたいです。','我想把這個包裹寄到國外。','我想把這個包裹寄到海外。'],['배송비가 얼마예요?','How much is shipping?','邮费多少钱？','送料はいくらですか。','郵費多少錢？','郵費幾多錢？']]
};
const approvedCategorySigns=categoryApprovedRows.map(([number,asset,id,korean,category,meaning,context])=>{
 const m=registerTravelText(meaning),c=registerTravelText(context);
 const rows=categoryPhraseRows[id];rows.forEach(registerTravelText);
 placePhraseGroups[id]={words:rows.slice(0,2),sentences:rows.slice(2)};signPhraseGroup[id]=id;
 return {id,korean,spoken:korean,category,meaningKo:m.ko,meaning:m.en,contextKo:c.ko,context:c.en,clueKo:travelClue.ko,clue:travelClue.en,romanization:'',signType:m.en,image:`assets/category-review/${asset}.jpg`,alt:`${korean} 실제 간판 사진`,sourcePage:`signswipe-category-photo-review.html#candidate-${number}`};
});
