// 20 approved tourism photos; Korean-first copy with all supported secondary locales.
const tourismContexts = [
 ['景福宫的正门，可通过传统匾额识别。','景福宮の正門です。伝統的な扁額が目印です。','景福宮的正門，可透過傳統匾額辨識。','景福宮正門，可以認住傳統牌匾。'],
 ['昌德宫的正门。请现场确认入口路线。','昌徳宮の正門です。入場経路は現地で確認してください。','昌德宮的正門，請現場確認入口動線。','昌德宮正門，入場路線請睇現場指示。'],
 ['传统韩屋聚集的住宅区，请保持安静并遵守参观规则。','伝統家屋が集まる住宅地です。静かに見学し、現地のルールを守りましょう。','傳統韓屋聚集的住宅區，請保持安靜並遵守參觀規則。','傳統韓屋住宅區，請保持安靜同遵守參觀規則。'],
 ['仁寺洞的工艺品与纪念品购物空间。','仁寺洞で工芸品やお土産を探せる複合施設です。','仁寺洞的工藝品與紀念品購物空間。','仁寺洞入面可以睇手工藝品同買手信嘅地方。'],
 ['售卖小吃、布料与服装的传统市场。','屋台料理や生地、衣料品が並ぶ伝統市場です。','販售小吃、布料與服飾的傳統市場。','有小食、布料同服裝嘅傳統市場。'],
 ['可以买服装、生活用品与纪念品的大型市场，请留意入口编号。','衣類や生活用品、お土産を買える市場です。入口番号も確認しましょう。','可購買服飾、生活用品與紀念品的大型市場，請留意入口編號。','可以買衫、日用品同手信嘅大型市場，記得睇入口號碼。'],
 ['西村的传统市场，可以逛熟食和小吃摊。','西村にある伝統市場です。惣菜や軽食の店が並びます。','西村的傳統市場，可逛熟食與小吃攤。','西村嘅傳統市場，有熟食同小食檔。'],
 ['南山的观景地标，请认准入口的N标志。','南山の展望スポットです。入口のNのロゴが目印です。','南山的觀景地標，請認明入口的N標誌。','南山嘅觀景地標，認住入口嘅N標誌。'],
 ['举办展览和设计活动的文化空间，请认准ddp标志。','展示やデザインイベントが開かれる文化施設です。ddpのロゴが目印です。','舉辦展覽與設計活動的文化空間，請認明ddp標誌。','舉辦展覽同設計活動嘅文化空間，認住ddp標誌。'],
 ['有游乐设施和表演的主题公园，请查看入口的ADVENTURE字样。','アトラクションやショーを楽しめるテーマパークです。入口のADVENTUREの文字を確認しましょう。','有遊樂設施與表演的主題樂園，請查看入口的ADVENTURE字樣。','有機動遊戲同表演嘅主題樂園，留意入口嘅ADVENTURE字樣。'],
 ['乐天世界塔的观景台，请与乐天世界游乐园入口区分。','ロッテワールドタワーの展望台です。遊園地の入口とは異なります。','樂天世界塔的觀景台，請與樂天世界遊樂園入口區分。','樂天世界塔嘅觀景台，唔係樂天世界樂園入口。'],
 ['展示朝鲜王室文化与文物的博物馆，不是国立中央博物馆。','朝鮮王室の文化と遺物を紹介する博物館です。国立中央博物館とは別の施設です。','展示朝鮮王室文化與文物的博物館，並非國立中央博物館。','展示朝鮮王室文化同文物嘅博物館，唔係國立中央博物館。'],
 ['可以逛山坡小巷和公共艺术的住宅区，请尊重居民生活。','丘の路地やパブリックアートを楽しめる住宅地です。住民の暮らしに配慮しましょう。','可逛山坡巷弄與公共藝術的住宅區，請尊重居民生活。','有山坡小巷同公共藝術嘅住宅區，請尊重居民生活。'],
 ['海岸列车与天空胶囊的乘车站之一，请确认乘车种类。','海岸列車とスカイカプセルの乗り場の一つです。乗車する種類を確認しましょう。','海岸列車與天空膠囊的搭乘站之一，請確認搭乘種類。','海岸列車同天空膠囊嘅其中一個上車站，請分清楚車種。'],
 ['可以参观或购买鱼类与海鲜的水产市场。','魚や海産物を見たり買ったりできる水産市場です。','可參觀或購買魚類與海鮮的水產市場。','可以睇同買魚類海鮮嘅水產市場。'],
 ['售卖生活用品、服装与纪念品的市场，不是机场。','生活用品や衣類、お土産を扱う市場です。空港ではありません。','販售生活用品、服飾與紀念品的市場，並非機場。','賣日用品、衫同手信嘅市場，唔係機場。'],
 ['可以漫步传统韩屋街道和文化空间的旅游区域。','伝統家屋の街並みや文化施設を巡れる観光エリアです。','可漫步傳統韓屋街道與文化空間的觀光區域。','可以行韓屋街道同參觀文化空間嘅旅遊區。'],
 ['有步道与文化空间的岛屿景点，请认准入口的南怡岛名称。','散策路や文化施設のある島です。入口の「남이섬」が目印です。','有步道與文化空間的島嶼景點，請認明入口的南怡島名稱。','有步道同文化空間嘅島嶼景點，認住入口嘅南怡島名稱。'],
 ['可以逛济州美食与本地商品的传统市场，入口编号便于约见。','済州の食べ物や地元の商品が並ぶ伝統市場です。入口番号は待ち合わせの目印になります。','可逛濟州美食與在地商品的傳統市場，入口編號方便會合。','有濟州美食同本地貨品嘅傳統市場，入口號碼方便約人。'],
 ['可以欣赏火山地形与海景的自然景点，请分清步道和售票处。','火山地形と海の景色を楽しめる自然スポットです。散策路とチケット売り場の案内を確認しましょう。','可欣賞火山地形與海景的自然景點，請分清步道與售票處。','可以睇火山地形同海景嘅自然景點，留意步道同售票處指示。']
];
const tourismTypes={
 palace:['궁궐 입구','Palace entrance','宫殿入口','宮殿の入口','宮殿入口','宮殿入口'],
 village:['전통마을·문화마을','Traditional or cultural village','传统村落或文化村','伝統・文化村','傳統聚落或文化村','傳統村落或文化村'],
 market:['관광 전통시장','Traditional market','传统市场','伝統市場','傳統市場','傳統市場'],
 shopping:['공예·기념품 공간','Craft and souvenir shopping','工艺品与纪念品商场','工芸品・お土産の施設','工藝品與紀念品商場','手工藝品同手信商場'],
 tower:['전망대','Observation deck','观景台','展望台','觀景台','觀景台'],
 museum:['박물관·전시 공간','Museum or exhibition venue','博物馆或展览空间','博物館・展示施設','博物館或展覽空間','博物館或展覽空間'],
 park:['테마파크','Theme park','主题乐园','テーマパーク','主題樂園','主題樂園'],
 rail:['관광 열차 탑승장','Scenic rail boarding station','观光列车乘车站','観光列車の乗り場','觀光列車搭乘站','觀光列車上車站'],
 nature:['자연 관광지','Nature attraction','自然景点','自然観光スポット','自然景點','自然景點']
};
const tourismPhraseRows=[
 ['입장권','Admission ticket','门票','入場券','門票','門票'],['매표소','Ticket office','售票处','チケット売り場','售票處','售票處'],
 ['안내 지도','Visitor map','导览图','案内マップ','導覽圖','導覽地圖'],['관람 예절','Visitor etiquette','参观礼仪','見学マナー','參觀禮儀','參觀禮儀'],
 ['기념품','Souvenir','纪念品','お土産','紀念品','手信'],['포장','Wrapping','包装','包装','包裝','包裝'],
 ['전망대','Observation deck','观景台','展望台','觀景台','觀景台'],['엘리베이터','Elevator','电梯','エレベーター','電梯','升降機'],
 ['전시실','Exhibition room','展厅','展示室','展覽室','展覽室'],['오디오 가이드','Audio guide','语音导览','音声ガイド','語音導覽','語音導覽'],
 ['탑승장','Boarding area','乘车处','乗り場','搭乘處','上車處'],['예약 확인','Reservation check','预约确认','予約確認','預約確認','預約確認'],
 ['탐방로','Walking trail','步道','散策路','步道','步道'],['안내소','Information center','咨询处','案内所','服務中心','旅客諮詢處']
];
tourismPhraseRows.forEach(registerTravelText);
const tourismSentences=[
 ['입장권은 어디에서 사요?','Where can I buy admission tickets?','在哪里购买门票？','入場券はどこで買えますか。','在哪裡購買門票？','喺邊度買門票？'],
 ['지금 입장할 수 있어요?','Can I enter now?','现在可以入场吗？','今、入場できますか。','現在可以入場嗎？','而家可以入場嗎？'],
 ['한국어 안내 지도 있어요?','Do you have a visitor map in Korean?','有韩语导览图吗？','韓国語の案内マップはありますか。','有韓語導覽圖嗎？','有冇韓文導覽地圖？'],
 ['여기에서 사진을 찍어도 돼요?','May I take photos here?','这里可以拍照吗？','ここで写真を撮ってもいいですか。','這裡可以拍照嗎？','呢度可以影相嗎？'],
 ['이거 하나 포장해 주세요.','Please wrap one of these.','请帮我把这个包一个。','これを一つ包んでください。','請幫我把這個包一個。','唔該幫我包一個呢款。'],
 ['이 상품은 한국에서 만든 거예요?','Was this made in Korea?','这个商品是韩国制造的吗？','これは韓国製ですか。','這項商品是韓國製造的嗎？','呢件貨係韓國製造嘅嗎？'],
 ['이 음식은 많이 매워요?','Is this dish very spicy?','这道菜很辣吗？','この料理はとても辛いですか。','這道菜很辣嗎？','呢款食物好辣嗎？'],
 ['조금씩 살 수 있어요?','Can I buy a small portion?','可以买少量吗？','少量でも買えますか。','可以買少量嗎？','可以買少少嗎？'],
 ['전망대로 가는 엘리베이터는 어디예요?','Where is the elevator to the observation deck?','去观景台的电梯在哪里？','展望台へのエレベーターはどこですか。','前往觀景台的電梯在哪裡？','去觀景台嘅升降機喺邊？'],
 ['재입장할 수 있어요?','Can I re-enter after leaving?','离开后可以再次入场吗？','一度出ても再入場できますか。','離開後可以再次入場嗎？','離開之後可以再入場嗎？'],
 ['이 전시는 어디에서 봐요?','Where can I see this exhibition?','在哪里看这个展览？','この展示はどこで見られますか。','在哪裡看這個展覽？','喺邊度睇呢個展覽？'],
 ['영어 오디오 가이드를 빌릴 수 있어요?','Can I rent an English audio guide?','可以租英语语音导览吗？','英語の音声ガイドを借りられますか。','可以租借英語語音導覽嗎？','可以租英文語音導覽嗎？'],
 ['이 예약으로 어디에서 타요?','Where do I board with this reservation?','这个预约要在哪里乘车？','この予約ではどこから乗りますか。','這個預約要在哪裡搭乘？','呢個預約要喺邊度上車？'],
 ['해변열차 타는 줄이 여기예요?','Is this the line for the beach train?','这是海岸列车的队伍吗？','海岸列車の列はここですか。','這是海岸列車的隊伍嗎？','呢條係海岸列車嘅隊嗎？'],
 ['이 길로 가면 입구가 나와요?','Does this path lead to the entrance?','这条路通向入口吗？','この道は入口につながっていますか。','這條路通往入口嗎？','沿呢條路行會到入口嗎？'],
 ['한 바퀴 도는 데 얼마나 걸려요?','How long does the full walk take?','走一圈需要多久？','一周するのにどのくらいかかりますか。','走一圈需要多久？','行一圈要幾耐？']
];
tourismSentences.forEach(registerTravelText);
const tourismKinds=['palace','palace','village','shopping','market','market','market','tower','museum','park','tower','museum','village','rail','market','market','village','nature','market','nature'];
const approvedTourismSigns=approvedTourismPhotoData.map((row,i)=>{
 const [area,name,en,ko,english,clue,image,source]=row;const id='tourism-'+String(i+1).padStart(2,'0');const kind=tourismKinds[i];
 const meaning=tourismTypes[kind];registerTravelText(meaning);registerTravelText([ko,english,...tourismContexts[i]]);
 const clueRow=['이름·로고와 주변 입구 안내를 함께 확인하세요. 사진 속 운영 정보는 현재와 다를 수 있어요.','Check the name, logo and entrance signs together. Operational information in the photo may be outdated.','请同时查看名称、标志和入口指引，照片中的运营信息可能已改变。','名前・ロゴと入口案内を一緒に確認しましょう。写真内の営業情報は現在と異なる場合があります。','請同時查看名稱、標誌與入口指引，照片中的營運資訊可能已變更。','請一齊睇名稱、標誌同入口指示，相中營運資料可能已改。'];registerTravelText(clueRow);
 const wordOffset={palace:0,village:2,shopping:4,market:4,tower:6,museum:8,park:0,rail:10,nature:12}[kind];
 const sentenceOffset={palace:0,village:2,shopping:4,market:6,tower:8,museum:10,park:0,rail:12,nature:14}[kind];
 // Alternate order across similar places; each sign has its own group for later editing.
 const phrases=tourismSentences.slice(sentenceOffset,sentenceOffset+2).map(r=>r.slice(0,2));if(i%2)phrases.reverse();
 placePhraseGroups[id]={words:tourismPhraseRows.slice(wordOffset,wordOffset+2).map(r=>r.slice(0,2)),sentences:phrases};signPhraseGroup[id]=id;
 return {id,category:kind==='rail'?'transport':kind==='market'?'food':'support',korean:name,spoken:name.replace(' / ',' '),meaningKo:meaning[0],meaning:meaning[1],contextKo:ko,context:english,clueKo:clueRow[0],clue:clueRow[1],romanization:en,image,alt:name+' 간판·입구 사진',sourcePage:source,photoDate:'미확인',photoLicense:'재사용 허가 미확인',reviewCandidate:i+1};
});
