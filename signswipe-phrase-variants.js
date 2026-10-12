// Stable phrases per sign: reviewing a card keeps the same contextual examples.
const signPhraseVariants = {
  gs25: [
    ['봉투','Bag','袋子','袋','袋子','袋'],
    ['카드 결제','Card payment','刷卡付款','カード払い','刷卡付款','信用卡付款'],
    ['봉투 하나 주세요.','One bag, please.','请给我一个袋子。','袋を一枚ください。','請給我一個袋子。','請給我一個袋。'],
    ['카드로 결제할게요.','I will pay by card.','我用卡付款。','カードで払います。','我要刷卡。','我用卡付款。']
  ],
  cu: [
    ['생수','Bottled water','瓶装水','ミネラルウォーター','瓶裝水','樽裝水'],
    ['영수증','Receipt','收据','レシート','收據','收據'],
    ['생수는 어디에 있어요?','Where is the bottled water?','瓶装水在哪里？','ミネラルウォーターはどこにありますか。','瓶裝水在哪裡？','樽裝水在哪裏？'],
    ['영수증 주세요.','A receipt, please.','请给我收据。','レシートをください。','請給我收據。','請給我收據。']
  ],
  seven: [
    ['교통카드','Transport card','交通卡','交通カード','交通卡','交通卡'],
    ['충전','Top-up','充值','チャージ','加值','增值'],
    ['교통카드 충전할 수 있어요?','Can I top up my transport card here?','这里可以给交通卡充值吗？','ここで交通カードにチャージできますか。','這裡可以幫交通卡加值嗎？','這裏可以為交通卡增值嗎？'],
    ['만 원 충전해 주세요.','Please top it up with 10,000 won.','请充值一万韩元。','一万ウォンチャージしてください。','請加值一萬韓元。','請增值一萬韓圜。']
  ],
  emart24: [
    ['젓가락','Chopsticks','筷子','箸','筷子','筷子'],
    ['전자레인지','Microwave','微波炉','電子レンジ','微波爐','微波爐'],
    ['젓가락 하나 주세요.','One pair of chopsticks, please.','请给我一双筷子。','箸を一膳ください。','請給我一雙筷子。','請給我一雙筷子。'],
    ['전자레인지 사용해도 돼요?','May I use the microwave?','可以用微波炉吗？','電子レンジを使ってもいいですか。','可以使用微波爐嗎？','可以用微波爐嗎？']
  ],
  'flight-board': [
    ['항공편','Flight','航班','便','航班','航班'],
    ['지연','Delay','延误','遅延','延誤','延誤'],
    ['이 비행기 지연됐어요?','Is this flight delayed?','这个航班延误了吗？','この便は遅れていますか。','這個航班延誤了嗎？','這班航機延誤了嗎？'],
    ['도착 시간은 어디에서 확인해요?','Where can I check the arrival time?','在哪里查看到达时间？','到着時刻はどこで確認できますか。','在哪裡查看抵達時間？','在哪裏查看抵達時間？']
  ],
  'airport-transport': [
    ['공항버스','Airport bus','机场巴士','空港バス','機場巴士','機場巴士'],
    ['매표소','Ticket office','售票处','切符売り場','售票處','售票處'],
    ['홍대 가는 버스는 어디서 타요?','Where can I catch a bus to Hongdae?','去弘大的巴士在哪里坐？','弘大行きのバスはどこで乗れますか。','去弘大的巴士在哪裡搭？','去弘大的巴士在哪裏搭？'],
    ['버스표는 어디서 사요?','Where can I buy a bus ticket?','在哪里购买巴士票？','バスの切符はどこで買えますか。','在哪裡買巴士票？','在哪裏買巴士車票？']
  ],
  'airport-taxi': [
    ['목적지','Destination','目的地','目的地','目的地','目的地'],
    ['트렁크','Car boot','后备箱','トランク','後車廂','車尾箱'],
    ['홍대로 가 주세요.','Please take me to Hongdae.','请带我去弘大。','弘大までお願いします。','請載我去弘大。','請載我去弘大。'],
    ['트렁크 열어 주세요.','Please open the boot.','请打开后备箱。','トランクを開けてください。','請打開後車廂。','請打開車尾箱。']
  ],
  'arex-terminal2': [
    ['터미널','Terminal','航站楼','ターミナル','航廈','客運大樓'],
    ['일반열차','All-stop train','普通列车','一般列車','普通列車','普通列車'],
    ['이 열차 서울역에 가요?','Does this train go to Seoul Station?','这班列车去首尔站吗？','この電車はソウル駅に行きますか。','這班列車會到首爾站嗎？','這班列車去首爾站嗎？'],
    ['1터미널은 어디서 내려요?','Where should I get off for Terminal 1?','去1号航站楼在哪里下车？','第1ターミナルへはどこで降りますか。','去第一航廈在哪裡下車？','去一號客運大樓在哪裏落車？']
  ],
  'gimpo-line5': [
    ['방면','Direction','方向','方面','方向','方向'],
    ['승강장','Platform','站台','ホーム','月台','月台'],
    ['광화문 가려면 어느 쪽에서 타요?','Which side should I board on for Gwanghwamun?','去光化门应该在哪边乘车？','光化門へはどちら側で乗りますか。','去光化門應該在哪邊搭車？','去光化門應該在哪邊上車？'],
    ['여기가 5호선 타는 곳이에요?','Is this where I board Line 5?','这里是5号线乘车处吗？','ここが5号線の乗り場ですか。','這裡是搭5號線的地方嗎？','這裏是搭5號線的地方嗎？']
  ],
  'line2-platform': [
    ['내선순환','Inner circle','内环','内回り','內環','內環'],
    ['외선순환','Outer circle','外环','外回り','外環','外環'],
    ['이쪽이 홍대입구 가는 방향이에요?','Is this the direction for Hongik University station?','这是去弘大入口站的方向吗？','こちらは弘大入口駅へ行く方向ですか。','這是去弘大入口站的方向嗎？','這邊是去弘大入口站的方向嗎？'],
    ['강남역까지 몇 정거장이에요?','How many stops is it to Gangnam station?','到江南站还有几站？','江南駅まで何駅ですか。','到江南站還有幾站？','到江南站還有幾個站？']
  ],
  'seoul-transfer': [
    ['환승','Transfer','换乘','乗り換え','轉乘','轉線'],
    ['4호선','Line 4','4号线','4号線','4號線','4號線'],
    ['4호선으로 갈아타려면 어디로 가요?','Which way do I go to transfer to Line 4?','换乘4号线往哪边走？','4号線への乗り換えはどちらですか。','轉乘4號線要往哪裡走？','轉4號線要往哪邊走？'],
    ['명동에 가려면 갈아타야 해요?','Do I need to transfer to get to Myeongdong?','去明洞需要换乘吗？','明洞へ行くには乗り換えが必要ですか。','去明洞需要轉乘嗎？','去明洞需要轉線嗎？']
  ]
};
for (const [id, rows] of Object.entries(signPhraseVariants)) {
  const key = `place-${id}`;
  placePhraseGroups[key] = {words:rows.slice(0,2), sentences:rows.slice(2)};
  signPhraseGroup[id] = key;
  for (const [ko,en,cn,ja,tw,hk] of rows) signSwipeTranslations[en] = {en,'zh-CN':cn,ja,'zh-TW':tw,'zh-HK':hk};
}
