// Review 04 approvals: 1,4,6,7,8,9,10. Candidate 8 replaces emart24's photo.
const recentApprovedRows = [
 [1,'01','seoul-arex-way','서울역','transport',['공항철도 연결 안내','Airport railroad directions','机场铁路指引','空港鉄道への案内','機場鐵路指引','機場鐵路指示'],['열차 그림과 화살표를 따라 서울역 공항철도 연결 통로를 찾아요.','Follow the train symbol and arrow toward the airport railroad at Seoul Station.','按列车图标和箭头前往首尔站机场铁路通道。','電車のマークと矢印でソウル駅の空港鉄道への通路を探します。','依列車圖示與箭頭前往首爾站機場鐵路通道。','按列車圖示及箭嘴前往首爾站機場鐵路通道。'],'rail'],
 [4,'04','airport-wayfinding','입국장·노선버스','transport',['공항 방향 안내','Airport wayfinding','机场方向指引','空港の方向案内','機場方向指引','機場方向指示'],['입국장·버스·택시 중 원하는 곳의 글자와 화살표를 확인해요.','Read the label and arrow for the arrival hall, bus or taxi area.','查看入境大厅、巴士或出租车区域的文字和箭头。','到着ロビー・バス・タクシーの表示と矢印を確認します。','查看入境大廳、巴士或計程車區的文字與箭頭。','查看入境大堂、巴士或的士區的文字及箭嘴。'],'transport'],
 [6,'07','naeho-noodles','내호냉면','food',['냉면·밀면 식당','Cold noodle restaurant','冷面餐厅','冷麺のお店','冷麵餐廳','冷麵店'],['냉면과 밀면을 먹는 식당이에요. 사진 속 내호냉면 글자를 찾아보세요.','Look for the Naeho Naengmyeon sign for a cold noodle restaurant.','寻找内湖冷面招牌，识别冷面餐厅。','内湖冷麺の看板が冷麺のお店の目印です。','尋找內湖冷麵招牌，辨識冷麵餐廳。','找內湖冷麵招牌，辨認冷麵店。'],'noodles'],
 [7,'08','bored-hungry','보어드앤헝그리','food',['햄버거 가게','Burger restaurant','汉堡店','ハンバーガー店','漢堡店','漢堡包店'],['노란 간판의 Burger와 BORED & HUNGRY를 보고 햄버거 가게임을 알아봐요.','The yellow Burger and BORED & HUNGRY sign marks a burger restaurant.','黄色Burger和BORED & HUNGRY招牌表示汉堡店。','黄色いBurgerとBORED & HUNGRYの看板がハンバーガー店の目印です。','黃色Burger與BORED & HUNGRY招牌表示漢堡店。','黃色Burger及BORED & HUNGRY招牌表示漢堡包店。'],'burger'],
 [9,'14','time-stream','타임스트림','essentials',['쇼핑몰','Shopping mall','购物中心','ショッピングモール','購物中心','購物商場'],['여러 매장을 찾아볼 수 있는 쇼핑몰 입구예요. 층별 안내를 보고 매장을 찾아요.','A shopping mall entrance. Use the floor directory to find a store.','购物中心入口。可查看楼层指南寻找店铺。','ショッピングモールの入口です。フロア案内でお店を探します。','購物中心入口。可查看樓層指南尋找店家。','商場入口。可查看樓層指南找店舖。'],'mall'],
 [10,'12','naksan-park','낙산공원','support',['공원·관광지 입구','Park entrance','公园入口','公園の入口','公園入口','公園入口'],['낙산공원 입구 표지예요. 공원 이름을 확인하고 산책을 시작해요.','Recognize the Naksan Park entrance sign before starting your walk.','确认骆山公园入口标志后开始散步。','駱山公園の入口表示を確認して散策を始めましょう。','確認駱山公園入口標誌後開始散步。','確認駱山公園入口標誌後開始散步。'],'park']
];
const recentPhraseRows={
 noodles:[['물냉면','Cold noodles in broth','冷汤面','スープ入り冷麺','冷湯麵','冷湯麵'],['비빔냉면','Spicy mixed cold noodles','辣拌冷面','ビビン冷麺','辣拌冷麵','辣拌冷麵'],['물냉면 하나 주세요.','One bowl of cold noodles in broth, please.','请给我一碗冷汤面。','水冷麺を一つください。','請給我一碗冷湯麵。','請給我一碗冷湯麵。'],['많이 매워요?','Is it very spicy?','很辣吗？','とても辛いですか。','很辣嗎？','很辣嗎？']],
 mall:[['층별 안내','Floor directory','楼层指南','フロア案内','樓層指南','樓層指南'],['식당가','Restaurant floor','餐饮区','レストラン街','餐飲區','食肆區'],['식당가는 몇 층이에요?','Which floor are the restaurants on?','餐饮区在几楼？','レストランは何階ですか。','餐飲區在幾樓？','食肆在哪一層？'],['엘리베이터는 어디에 있어요?','Where is the elevator?','电梯在哪里？','エレベーターはどこですか。','電梯在哪裡？','升降機在哪裏？']],
 park:[['산책로','Walking path','步道','散策路','步道','步行徑'],['전망대','Viewpoint','观景台','展望台','觀景台','觀景台'],['전망대까지 얼마나 걸려요?','How long does it take to walk to the viewpoint?','走到观景台需要多久？','展望台まで歩いてどのくらいですか。','走到觀景台要多久？','行到觀景台要幾耐？'],['이 길로 가면 돼요?','Should I go this way?','走这条路对吗？','この道で合っていますか。','走這條路對嗎？','行這條路對嗎？']]
};
for(const [key,rows] of Object.entries(recentPhraseRows)){rows.forEach(registerTravelText);placePhraseGroups[key]={words:rows.slice(0,2),sentences:rows.slice(2)};}
const approvedRecentSigns=recentApprovedRows.map(([number,asset,id,korean,category,meaning,context,group])=>{
 const m=registerTravelText(meaning),c=registerTravelText(context);signPhraseGroup[id]=group;
 return {id,korean,spoken:korean,category,meaningKo:m.ko,meaning:m.en,contextKo:c.ko,context:c.en,clueKo:travelClue.ko,clue:travelClue.en,romanization:'',signType:m.en,image:`assets/recent-review/${asset}.jpg`,alt:`${korean} 실제 간판 사진`,sourcePage:`signswipe-recent-photo-review.html#candidate-${number}`};
});
const emartPhotoReplacement=approvedSigns.find(sign=>sign.id==='emart24');
const recentSpecificSentences={
 'seoul-arex-way':[['공항철도는 어디서 타요?','Where do I board the airport railroad?','机场铁路在哪里坐？','空港鉄道はどこで乗れますか。','機場鐵路在哪裡搭？','機場鐵路在哪裏搭？'],['직통열차 표는 어디서 사요?','Where can I buy an express train ticket?','直达列车票在哪里买？','直通列車の切符はどこで買えますか。','直達列車票在哪裡買？','直達列車車票在哪裏買？']],
 'airport-wayfinding':[['입국장은 이쪽이에요?','Is the arrival hall this way?','入境大厅在这边吗？','到着ロビーはこちらですか。','入境大廳在這邊嗎？','入境大堂在這邊嗎？'],['일반택시는 어디서 타요?','Where do I take a standard taxi?','普通出租车在哪里坐？','一般タクシーはどこで乗れますか。','一般計程車在哪裡搭？','普通的士在哪裏搭？']],
 'bored-hungry':[['치즈버거 하나 주세요.','One cheeseburger, please.','请给我一个芝士汉堡。','チーズバーガーを一つください。','請給我一個起司漢堡。','請給我一個芝士漢堡包。'],['양파는 빼 주세요.','No onions, please.','请不要放洋葱。','玉ねぎを抜いてください。','請不要放洋蔥。','請不要加洋蔥。']]
};
for(const [id,sentences] of Object.entries(recentSpecificSentences)){
 const base=placePhraseGroups[signPhraseGroup[id]];sentences.forEach(registerTravelText);
 placePhraseGroups[id]={words:base.words,sentences};signPhraseGroup[id]=id;
}
Object.assign(emartPhotoReplacement,{image:'assets/recent-review/09.jpg',alt:'2024년 촬영 이마트24 실제 매장 간판',sourcePage:'signswipe-recent-photo-review.html#candidate-8'});
