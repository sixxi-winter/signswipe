// Review 08: all ten approved. External image references; rights/date metadata stays in the review.
const moreCloseupImages = ["https://stat.ameba.jp/user_images/20240818/09/everydaysmile27/9b/50/j/o1080144015476108578.jpg","https://ojsfile.ohmynews.com/PHT_IMG_FILE/2023/0821/IE003192730_PHT.jpg","https://stat.ameba.jp/user_images/20240312/21/bloominglife3/e5/58/j/o1080075615412302615.jpg","https://stat.ameba.jp/user_images/20231016/15/oshiroiya/a9/f1/j/o1080060715351706490.jpg","https://img1.newsis.com/2024/06/17/NISI20240617_0001577528_web.jpg","https://image.fnnews.com/resource/media/image/2024/06/10/202406101737188446_l.jpg","https://img1.newsis.com/2023/12/28/NISI20231228_0020176606_web.jpg","https://img1.newsis.com/2023/03/26/NISI20230326_0019834529_web.jpg","https://img1.newsis.com/2023/04/06/NISI20230406_0001236294_web.jpg","https://pictori.anu.edu.au/files/2024-12/900.jpg"];
const moreCloseupRows = [
 ['embassy-exchange','support','대사관 앞 환전소',
  ['환전소','Currency exchange','货币兑换处','両替所','外幣兌換處','找換店'],
  ['외화를 한국 원화로 바꾸는 곳이에요. 환전 글자와 통화 기호를 찾아보세요.','Exchange foreign currency for Korean won. Look for currency symbols.','把外币换成韩元的地方。请找货币符号。','外貨を韓国ウォンに両替する場所です。通貨記号が目印です。','將外幣換成韓元的地方。請找貨幣符號。','將外幣兌換成韓圜的地方，留意貨幣符號。'],
  [['환전','Currency exchange','兑换','両替','兌換','找換'],['현금','Cash','现金','現金','現金','現金'],['이 돈을 원화로 바꾸고 싶어요.','I would like to exchange this money for Korean won.','我想把这些钱换成韩元。','このお金を韓国ウォンに両替したいです。','我想把這些錢換成韓元。','我想將這些錢換成韓圜。'],['여권이 필요한가요?','Do I need my passport?','需要护照吗？','パスポートは必要ですか。','需要護照嗎？','需要護照嗎？']]],
 ['t-luggage','transport','티러기지',
  ['짐 보관·배송','Luggage storage and delivery','行李寄存与配送','荷物預かり・配送','行李寄放與配送','行李寄存及運送'],
  ['T luggage는 여행 가방을 맡기거나 배송 서비스를 문의하는 곳이에요.','T luggage offers luggage storage and delivery services.','T luggage提供行李寄存和配送服务。','T luggageは荷物預かりや配送のサービス窓口です。','T luggage提供行李寄放與配送服務。','T luggage提供行李寄存及運送服務。'],
  [['보관','Storage','寄存','預かり','寄放','寄存'],['찾는 시간','Pick-up time','取件时间','受け取り時間','領取時間','領取時間'],['이 가방을 저녁까지 맡길 수 있어요?','Can I leave this bag until this evening?','这个包可以寄存到晚上吗？','この荷物を夕方まで預けられますか。','這個包包可以寄放到晚上嗎？','這個袋可以寄存到今晚嗎？'],['인천공항으로 보낼 수 있나요?','Can you send it to Incheon Airport?','可以送到仁川机场吗？','仁川空港まで送れますか。','可以送到仁川機場嗎？','可以送到仁川機場嗎？']]],
 ['k-mecca','essentials','케이메카',
  ['K-POP 굿즈 매장','K-pop merchandise shop','K-pop周边商店','K-POPグッズ店','K-pop周邊商品店','K-pop周邊商品店'],
  ['K-MECCA는 K-POP 관련 굿즈와 기념품을 구경하는 매장이에요.','K-MECCA is a shop for K-pop merchandise and souvenirs.','K-MECCA是购买K-pop周边和纪念品的商店。','K-MECCAはK-POPグッズやお土産のお店です。','K-MECCA是購買K-pop周邊商品與紀念品的商店。','K-MECCA是購買K-pop周邊商品及紀念品的店舖。'],
  [['응원봉','Light stick','应援棒','ペンライト','應援棒','應援棒'],['포토카드','Photo card','小卡','トレーディングカード','小卡','小卡'],['이 가수의 굿즈는 어디에 있어요?','Where can I find merchandise for this artist?','这位歌手的周边在哪里？','このアーティストのグッズはどこにありますか。','這位歌手的周邊商品在哪裡？','這位歌手的周邊商品在哪裏？'],['이건 공식 굿즈인가요?','Is this official merchandise?','这是官方周边吗？','これは公式グッズですか。','這是官方周邊商品嗎？','這是官方周邊商品嗎？']]],
 ['hbaf','essentials','바프',
  ['견과류·간식 매장','Nut and snack shop','坚果零食店','ナッツ・お菓子店','堅果零食店','果仁零食店'],
  ['HBAF는 다양한 맛의 아몬드와 견과류 간식을 파는 곳이에요.','HBAF sells flavored almonds and nut snacks.','HBAF销售各种口味的杏仁和坚果零食。','HBAFは様々な味のアーモンドやナッツのお菓子を売るお店です。','HBAF販售各種口味的杏仁與堅果零食。','HBAF售賣不同口味的杏仁及果仁零食。'],
  [['아몬드','Almonds','杏仁','アーモンド','杏仁','杏仁'],['선물용','For a gift','送礼用','贈り物用','送禮用','送禮用'],['여러 가지 맛이 들어 있는 세트 있어요?','Do you have a set with different flavors?','有多种口味的组合装吗？','いろいろな味が入ったセットはありますか。','有多種口味的組合包嗎？','有不同口味的套裝嗎？'],['작은 봉지로 포장된 것도 있나요?','Do you have any packed in small bags?','有小袋包装的吗？','小袋入りのものもありますか。','有小袋包裝的嗎？','有小袋包裝的嗎？']]],
 ['gong-cha','food','공차',
  ['차·밀크티 카페','Tea and milk tea cafe','茶饮店','お茶・ミルクティーのカフェ','茶飲店','茶飲店'],
  ['Gong cha는 밀크티와 차 음료를 주문하는 카페예요.','Gong cha is a cafe serving milk tea and other tea drinks.','Gong cha是供应奶茶等茶饮的店。','Gong chaはミルクティーなどのお茶を注文するカフェです。','Gong cha是提供奶茶等茶飲的店。','Gong cha是供應奶茶等茶飲的店舖。'],
  [['당도','Sweetness level','甜度','甘さ','甜度','甜度'],['펄','Tapioca pearls','珍珠','タピオカ','珍珠','珍珠'],['당도는 삼십 퍼센트로 해 주세요.','Please make it thirty percent sweet.','甜度请做百分之三十。','甘さは30パーセントにしてください。','甜度請做三分糖。','唔該三分糖。'],['펄을 추가해 주세요.','Please add tapioca pearls.','请加珍珠。','タピオカを追加してください。','請加珍珠。','唔該加珍珠。']]],
 ['paiks-coffee','food','빽다방',
  ['커피·음료 카페','Coffee and drinks cafe','咖啡饮品店','コーヒー・ドリンクのカフェ','咖啡飲品店','咖啡飲品店'],
  ['빽다방과 PAIK’S COFFEE는 커피와 음료를 파는 카페의 이름이에요.','PAIK’S COFFEE is a cafe selling coffee and other drinks.','PAIK’S COFFEE是卖咖啡和其他饮品的店。','PAIK’S COFFEEはコーヒーやドリンクを売るカフェです。','PAIK’S COFFEE是賣咖啡與其他飲品的店。','PAIK’S COFFEE是售賣咖啡及其他飲品的店舖。'],
  [['아이스','Iced','冰的','アイス','冰的','凍'],['빨대','Straw','吸管','ストロー','吸管','飲管'],['아이스 아메리카노 한 잔 주세요.','One iced Americano, please.','请给我一杯冰美式咖啡。','アイスアメリカーノを一杯ください。','請給我一杯冰美式咖啡。','唔該一杯凍美式咖啡。'],['빨대는 어디에 있어요?','Where are the straws?','吸管在哪里？','ストローはどこにありますか。','吸管在哪裡？','飲管在哪裏？']]],
 ['compose-coffee','food','컴포즈커피',
  ['커피 전문점','Coffee shop','咖啡店','コーヒーショップ','咖啡店','咖啡店'],
  ['노란 COMPOSE COFFEE 간판은 커피와 음료를 파는 카페를 알려줘요.','The yellow COMPOSE COFFEE sign marks a cafe selling coffee and other drinks.','黄色COMPOSE COFFEE招牌表示这里是卖咖啡等饮品的店。','黄色のCOMPOSE COFFEEの看板がコーヒーやドリンクのお店の目印です。','黃色COMPOSE COFFEE招牌表示這裡是賣咖啡等飲品的店。','黃色COMPOSE COFFEE招牌表示這是售賣咖啡等飲品的店舖。'],
  [['디카페인','Decaf','低因咖啡','デカフェ','低咖啡因咖啡','低咖啡因咖啡'],['따뜻한','Hot','热的','ホット','熱的','熱'],['디카페인으로 바꿀 수 있어요?','Can you make it decaf?','可以换成低因咖啡吗？','デカフェに変更できますか。','可以改成低咖啡因咖啡嗎？','可以轉低咖啡因咖啡嗎？'],['따뜻한 라테 한 잔 주세요.','One hot latte, please.','请给我一杯热拿铁。','ホットラテを一杯ください。','請給我一杯熱拿鐵。','唔該一杯熱鮮奶咖啡。']]],
 ['kyochon','food','교촌치킨',
  ['한국식 치킨 가게','Korean fried-chicken restaurant','韩式炸鸡店','韓国式チキンのお店','韓式炸雞店','韓式炸雞店'],
  ['KYOCHON 1991은 한국식 치킨을 먹거나 포장하는 가게예요.','KYOCHON 1991 serves Korean fried chicken for dining in or takeaway.','KYOCHON 1991是可以堂食或打包韩式炸鸡的店。','KYOCHON 1991は韓国式チキンを食べたり持ち帰ったりするお店です。','KYOCHON 1991是可以內用或外帶韓式炸雞的店。','KYOCHON 1991是可以堂食或外賣韓式炸雞的店。'],
  [['순살','Boneless chicken','无骨鸡肉','骨なしチキン','無骨雞肉','無骨雞肉'],['반반','Half-and-half','双拼','ハーフ＆ハーフ','雙拼','雙拼'],['두 가지 맛을 반반으로 주문할 수 있어요?','Can I order half-and-half with two flavors?','可以点两种口味双拼吗？','二種類の味を半分ずつ注文できますか。','可以點兩種口味雙拼嗎？','可以點兩種口味雙拼嗎？'],['순살 메뉴도 있나요?','Do you have boneless options?','有无骨的吗？','骨なしのメニューもありますか。','有無骨的嗎？','有無骨的嗎？']]],
 ['myungrang-hotdog','food','명랑핫도그',
  ['한국식 핫도그 가게','Korean corn dog shop','韩式热狗店','韓国式ホットドッグ店','韓式熱狗店','韓式熱狗店'],
  ['명랑핫도그는 막대에 꽂아 튀긴 한국식 핫도그를 파는 곳이에요.','Myungrang Hotdog sells Korean-style corn dogs on sticks.','名朗热狗卖的是插在竹签上油炸的韩式热狗。','ミョンランホットドッグは串に刺して揚げた韓国式ホットドッグのお店です。','名朗熱狗販售串在竹籤上油炸的韓式熱狗。','名朗熱狗售賣串在竹籤上油炸的韓式熱狗。'],
  [['설탕','Sugar','糖','砂糖','糖','糖'],['치즈','Cheese','芝士','チーズ','起司','芝士'],['설탕은 빼 주세요.','No sugar coating, please.','请不要撒糖。','砂糖は付けないでください。','請不要撒糖。','唔該唔好加糖。'],['치즈만 들어 있는 핫도그가 있나요?','Do you have a corn dog filled only with cheese?','有只放芝士的热狗吗？','チーズだけが入ったホットドッグはありますか。','有只包起司的熱狗嗎？','有只有芝士餡的熱狗嗎？']]],
 ['coin-noraebang','support','악쓰는하마 코인노래방',
  ['코인노래방','Coin karaoke','自助KTV','コインカラオケ','自助KTV','自助卡拉OK'],
  ['코인노래방은 작은 방에서 노래나 시간 단위로 요금을 내고 노래하는 곳이에요.','Coin karaoke offers small singing rooms, typically charged by song or time.','自助KTV通常按歌曲或时间收费，在小包间里唱歌。','コインカラオケは小さな部屋で曲数や時間ごとに料金を払って歌う場所です。','自助KTV通常按歌曲或時間收費，在小包廂裡唱歌。','自助卡拉OK通常按歌曲或時間收費，在小房間內唱歌。'],
  [['마이크','Microphone','麦克风','マイク','麥克風','咪高峰'],['예약','Queue a song','点歌','曲の予約','點歌','點歌'],['영어 노래는 어떻게 검색해요?','How do I search for English songs?','怎么搜索英文歌？','英語の曲はどうやって検索しますか。','怎麼搜尋英文歌？','怎樣搜尋英文歌？'],['노래 한 곡을 취소하고 싶어요.','I would like to cancel one queued song.','我想取消一首已点的歌。','予約した曲を一曲取り消したいです。','我想取消一首已點的歌。','我想取消一首已點的歌。']]]
];
const moreCloseupPhotoNotice=registerTravelText(['과거 사진이에요. 사진 속 가격·환율·영업시간은 현장에서 다시 확인하세요.','Historical photo. Check current prices, exchange rates and opening hours on site.','这是历史照片。请现场确认价格、汇率和营业时间。','過去の写真です。現在の価格・為替レート・営業時間は現地で確認してください。','這是歷史照片。請現場確認價格、匯率與營業時間。','這是舊照片。請在現場確認價格、匯率及營業時間。']);
const approvedMoreCloseupSigns=moreCloseupRows.map(([id,category,korean,meaning,context,phrases],index)=>{
 const m=registerTravelText(meaning),c=registerTravelText(context);
 phrases.forEach(registerTravelText);placePhraseGroups[id]={words:phrases.slice(0,2),sentences:phrases.slice(2)};signPhraseGroup[id]=id;
 return {id,korean,spoken:korean,category,meaningKo:m.ko,meaning:m.en,contextKo:c.ko,context:c.en,clueKo:moreCloseupPhotoNotice.ko,clue:moreCloseupPhotoNotice.en,romanization:'',signType:m.en,image:moreCloseupImages[index],alt:korean+' 실제 간판 사진',sourcePage:'signswipe-more-closeup-photo-review.html#candidate-'+(index+1)};
});
