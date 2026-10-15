// Review 10 approved in full. External photo credits and licenses are linked per card.
const transitFoodImages=["https://upload.wikimedia.org/wikipedia/commons/3/3f/%EC%9D%B8%EC%B2%9C%EA%B3%B5%ED%95%ADT1_%EB%B2%84%EC%8A%A4%EB%A7%A4%ED%91%9C%EC%86%8C_2024_2.jpg","https://upload.wikimedia.org/wikipedia/commons/b/be/%EC%9D%B8%EC%B2%9C%EA%B3%B5%ED%95%ADT1_%EB%B2%84%EC%8A%A4%EC%A0%84%EC%9E%90%EC%95%88%EB%82%B4%EC%8B%9C%EC%8A%A4%ED%85%9C_3_2024.jpg","https://stat.ameba.jp/user_images/20251016/11/sh1212ri/f3/e6/j/o1080112915697432899.jpg","https://t1.daumcdn.net/news/202508/01/itdonga/20250801183909939mpzt.jpg","https://cdn.okinews.com/news/photo/202402/4_13218_39989_3425.jpg","https://cliimage.commutil.kr/phpwas/restmb_allidxmake.php?idx=3&nmt=12&pp=002&simg=2025041617495008658204ead079118023320410.jpg","https://www.metainno.co.kr/upload_file/sm_image/bb6a961e_cuctl.jpg","https://cdn.incheontoday.com/news/photo/202504/301210_301448_5931.jpg","https://stat.ameba.jp/user_images/20240307/00/waimanalobeach/76/83/j/o1080081015410005799.jpg","https://pimg.mk.co.kr/news/cms/202604/15/news-p.v1.20260415.5ae61579e17941f8b1a7538bb8875c9c_P1.png"];
const transitFoodRows=[
 [
  "airport-bus-tickets",
  "transport",
  "버스매표소",
  [
   "공항버스 표를 사는 곳이에요.",
   "An airport-bus ticket counter.",
   "购买机场巴士车票的柜台。",
   "空港バスの切符売り場です。",
   "購買機場巴士車票的櫃檯。",
   "購買機場巴士車票的櫃位。"
  ],
  [
   "승차장과 매표소를 구분해요.",
   "The ticket counter is different from the boarding stop.",
   "售票处和乘车站台不同。",
   "切符売り場と乗り場は別です。",
   "售票處和乘車站牌不同。",
   "售票處與上車站不同。"
  ],
  [
   [
    "편도",
    "One-way",
    "单程",
    "片道",
    "單程",
    "單程"
   ],
   [
    "왕복",
    "Round trip",
    "往返",
    "往復",
    "來回",
    "來回"
   ],
   [
    "명동으로 가는 버스 표 한 장 주세요.",
    "One bus ticket to Myeongdong, please.",
    "请给我一张去明洞的巴士票。",
    "明洞行きのバスの切符を1枚ください。",
    "請給我一張去明洞的巴士票。",
    "唔該一張去明洞嘅巴士飛。"
   ],
   [
    "다음 버스는 몇 시예요?",
    "What time is the next bus?",
    "下一班巴士是几点？",
    "次のバスは何時ですか。",
    "下一班巴士是幾點？",
    "下一班巴士幾點開？"
   ]
  ]
 ],
 [
  "airport-bus-stop",
  "transport",
  "공항버스 승차장",
  [
   "공항버스를 기다리고 타는 곳이에요.",
   "A stop for boarding airport buses.",
   "等候和乘坐机场巴士的地方。",
   "空港バスを待って乗る場所です。",
   "等候及搭乘機場巴士的地方。",
   "等候及乘搭機場巴士的地方。"
  ],
  [
   "승차장 번호와 목적지를 함께 확인해요.",
   "Check both the stop number and the destination.",
   "同时确认站台编号和目的地。",
   "乗り場番号と行き先を確認しましょう。",
   "同時確認站牌編號和目的地。",
   "同時確認站位編號同目的地。"
  ],
  [
   [
    "승차장",
    "Boarding stop",
    "乘车站台",
    "乗り場",
    "乘車處",
    "上車站"
   ],
   [
    "목적지",
    "Destination",
    "目的地",
    "目的地",
    "目的地",
    "目的地"
   ],
   [
    "이 줄이 수원 가는 줄인가요?",
    "Is this the line for Suwon?",
    "这是去水原的队伍吗？",
    "これは水原行きの列ですか。",
    "這是去水原的隊伍嗎？",
    "呢條隊係去水原嘅嗎？"
   ],
   [
    "제 버스는 몇 번 승차장에서 타요?",
    "Which stop does my bus leave from?",
    "我的巴士在几号站台乘坐？",
    "私のバスは何番乗り場ですか。",
    "我的巴士要在幾號站牌搭乘？",
    "我架巴士喺幾號站上車？"
   ]
  ]
 ],
 [
  "transit-card-reload",
  "transport",
  "교통카드 충전기",
  [
   "교통카드를 충전하는 기계예요.",
   "A machine for topping up a transport card.",
   "为交通卡充值的机器。",
   "交通カードをチャージする機械です。",
   "為交通卡加值的機器。",
   "為交通卡增值嘅機器。"
  ],
  [
   "사용 가능한 카드와 결제수단은 기계에서 확인해요.",
   "Check the machine for supported cards and payment methods.",
   "请在机器上确认支持的卡片和付款方式。",
   "対応カードと支払い方法は機械で確認しましょう。",
   "請在機器上確認支援的卡片與付款方式。",
   "請喺機器確認支援嘅卡同付款方式。"
  ],
  [
   [
    "잔액",
    "Remaining balance",
    "余额",
    "残高",
    "餘額",
    "餘額"
   ],
   [
    "충전",
    "Top-up",
    "充值",
    "チャージ",
    "加值",
    "增值"
   ],
   [
    "오천 원 충전하고 싶어요.",
    "I'd like to add 5,000 won.",
    "我想充值五千韩元。",
    "5千ウォンチャージしたいです。",
    "我想加值五千韓元。",
    "我想增值五千韓圜。"
   ],
   [
    "충전이 되었는지 확인해 주세요.",
    "Please check whether the top-up went through.",
    "请帮我确认是否充值成功。",
    "チャージできたか確認してください。",
    "請幫我確認是否加值成功。",
    "唔該幫我確認增值成功未。"
   ]
  ]
 ],
 [
  "t-locker",
  "transport",
  "물품보관함",
  [
   "짐을 넣어 두는 무인 보관함이에요.",
   "Self-service lockers for your belongings.",
   "自助行李寄存柜。",
   "荷物を預けるセルフ式ロッカーです。",
   "自助行李寄物櫃。",
   "自助行李儲物櫃。"
  ],
  [
   "직원이 있는 T luggage와 구분해요.",
   "These are different from staffed T luggage counters.",
   "请与有工作人员的T luggage柜台区分。",
   "係員がいるT luggageとは別です。",
   "請與有工作人員的T luggage櫃檯區分。",
   "同有職員嘅T luggage櫃位唔同。"
  ],
  [
   [
    "보관함 번호",
    "Locker number",
    "寄存柜编号",
    "ロッカー番号",
    "寄物櫃編號",
    "儲物櫃編號"
   ],
   [
    "보관 시간",
    "Storage duration",
    "寄存时间",
    "預ける時間",
    "寄放時間",
    "存放時間"
   ],
   [
    "큰 캐리어가 들어가는 칸이 있나요?",
    "Is there a locker for a large suitcase?",
    "有能放大行李箱的柜子吗？",
    "大きなスーツケースが入るロッカーはありますか。",
    "有能放大型行李箱的櫃子嗎？",
    "有冇放得落大喼嘅櫃？"
   ],
   [
    "보관함이 열리지 않아요.",
    "My locker won't open.",
    "我的寄存柜打不开。",
    "ロッカーが開きません。",
    "我的寄物櫃打不開。",
    "我個儲物櫃打唔開。"
   ]
  ]
 ],
 [
  "hongkong-banjeom",
  "food",
  "홍콩반점",
  [
   "짜장면·짬뽕 같은 한국식 중화요리 식당이에요.",
   "A restaurant serving Korean-Chinese dishes.",
   "提供韩式中华料理的餐厅。",
   "韓国式中華料理のお店です。",
   "提供韓式中華料理的餐廳。",
   "供應韓式中菜嘅餐廳。"
  ],
  [
   "‘반점’이라는 글자가 중식당을 알아보는 단서예요.",
   "The word 반점 is a clue that this is a Chinese restaurant.",
   "‘반점’是辨认中餐厅的线索。",
   "「반점」は中華料理店の目印です。",
   "「반점」是辨認中餐廳的線索。",
   "「반점」係認出中菜館嘅線索。"
  ],
  [
   [
    "짜장면",
    "Jajangmyeon (black-bean noodles)",
    "炸酱面",
    "ジャージャー麺",
    "炸醬麵",
    "炸醬麵"
   ],
   [
    "탕수육",
    "Tangsuyuk (sweet-and-sour pork)",
    "糖醋肉",
    "タンスユク（酢豚）",
    "糖醋肉",
    "糖醋肉"
   ],
   [
    "짜장면 하나 주세요.",
    "One jajangmyeon, please.",
    "请给我一份炸酱面。",
    "ジャージャー麺を1つください。",
    "請給我一份炸醬麵。",
    "唔該一份炸醬麵。"
   ],
   [
    "탕수육 소스는 따로 주세요.",
    "Please serve the tangsuyuk sauce separately.",
    "请把糖醋肉的酱汁分开放。",
    "タンスユクのソースは別にしてください。",
    "請把糖醋肉的醬汁另外放。",
    "糖醋肉個汁唔該分開上。"
   ]
  ]
 ],
 [
  "hansot",
  "food",
  "한솥도시락",
  [
   "밥과 반찬이 담긴 도시락을 파는 곳이에요.",
   "A shop selling lunchboxes with rice and side dishes.",
   "售卖米饭配小菜便当的店。",
   "ご飯とおかずの入ったお弁当のお店です。",
   "販售米飯配菜便當的店。",
   "賣飯同配菜便當嘅店。"
  ],
  [
   "Hansot와 한솥이라는 상호를 찾아요.",
   "Look for the names Hansot and 한솥.",
   "寻找Hansot或한솥的招牌。",
   "Hansotと한솥の店名を探しましょう。",
   "尋找Hansot或한솥的招牌。",
   "留意Hansot同한솥嘅招牌。"
  ],
  [
   [
    "도시락",
    "Lunchbox",
    "便当",
    "お弁当",
    "便當",
    "便當"
   ],
   [
    "치킨마요",
    "Chicken mayo rice bowl",
    "鸡肉蛋黄酱盖饭",
    "チキンマヨ丼",
    "雞肉美乃滋蓋飯",
    "雞肉蛋黃醬飯"
   ],
   [
    "치킨마요 하나 포장해 주세요.",
    "One chicken mayo rice bowl to go, please.",
    "请打包一份鸡肉蛋黄酱盖饭。",
    "チキンマヨを1つ持ち帰りでお願いします。",
    "請外帶一份雞肉美乃滋蓋飯。",
    "唔該一份雞肉蛋黃醬飯外賣。"
   ],
   [
    "숟가락도 넣어 주세요.",
    "Please include a spoon too.",
    "请也放一把勺子。",
    "スプーンも入れてください。",
    "請也放一支湯匙。",
    "唔該放埋匙羹。"
   ]
  ]
 ],
 [
  "sinjeon",
  "food",
  "신전떡볶이",
  [
   "떡볶이와 튀김을 먹는 분식집이에요.",
   "A snack restaurant serving tteokbokki and fried snacks.",
   "提供辣炒年糕和炸物的小吃店。",
   "トッポッキや揚げ物の軽食店です。",
   "提供辣炒年糕和炸物的小吃店。",
   "供應辣炒年糕同炸物嘅小食店。"
  ],
  [
   "매운맛 정도를 주문할 때 확인해요.",
   "Ask about the spice level when you order.",
   "点餐时请确认辣度。",
   "注文するときに辛さを確認しましょう。",
   "點餐時請確認辣度。",
   "落單時問清楚辣度。"
  ],
  [
   [
    "순한맛",
    "Mild spice level",
    "微辣",
    "マイルドな辛さ",
    "微辣",
    "微辣"
   ],
   [
    "튀김",
    "Fried snacks",
    "炸物",
    "揚げ物",
    "炸物",
    "炸物"
   ],
   [
    "가장 덜 매운 맛으로 주세요.",
    "Please give me the least spicy option.",
    "请给我最不辣的口味。",
    "一番辛くない味にしてください。",
    "請給我最不辣的口味。",
    "唔該要最唔辣嗰款。"
   ],
   [
    "튀김도 같이 주문할게요.",
    "I'd like to order fried snacks too.",
    "我还想一起点炸物。",
    "揚げ物も一緒に注文します。",
    "我也想一起點炸物。",
    "我想一齊叫埋炸物。"
   ]
  ]
 ],
 [
  "kyobo",
  "essentials",
  "교보문고",
  [
   "책과 잡지를 찾는 서점이에요.",
   "A bookstore for books and magazines.",
   "购买书籍和杂志的书店。",
   "本や雑誌を探す書店です。",
   "購買書籍與雜誌的書店。",
   "買書同雜誌嘅書店。"
  ],
  [
   "문고와 KYOBO가 서점 간판의 단서예요.",
   "Look for 문고 and KYOBO on the bookstore sign.",
   "留意书店招牌上的문고和KYOBO。",
   "文庫を意味する문고とKYOBOが目印です。",
   "留意書店招牌上的문고和KYOBO。",
   "留意書店招牌上嘅문고同KYOBO。"
  ],
  [
   [
    "서점",
    "Bookstore",
    "书店",
    "書店",
    "書店",
    "書店"
   ],
   [
    "외국어 도서",
    "Foreign-language books",
    "外文书籍",
    "外国語の本",
    "外文書籍",
    "外文書籍"
   ],
   [
    "이 책을 찾고 있어요.",
    "I'm looking for this book.",
    "我在找这本书。",
    "この本を探しています。",
    "我在找這本書。",
    "我想搵呢本書。"
   ],
   [
    "영어로 된 책은 어디에 있어요?",
    "Where are the books in English?",
    "英文书在哪里？",
    "英語の本はどこにありますか。",
    "英文書在哪裡？",
    "英文書喺邊度？"
   ]
  ]
 ],
 [
  "tamburins",
  "essentials",
  "탬버린즈",
  [
   "향수와 핸드크림 같은 향 제품을 파는 곳이에요.",
   "A shop for fragrances and scented products.",
   "售卖香水等香氛产品的店。",
   "香水などの香りの製品を扱うお店です。",
   "販售香水等香氛產品的店。",
   "賣香水等香氛產品嘅店。"
  ],
  [
   "TAMBURINS라는 영어 상호를 기억해요.",
   "Remember the English shop name TAMBURINS.",
   "记住英文店名TAMBURINS。",
   "英語の店名TAMBURINSを覚えましょう。",
   "記住英文店名TAMBURINS。",
   "記住英文店名TAMBURINS。"
  ],
  [
   [
    "향수",
    "Perfume",
    "香水",
    "香水",
    "香水",
    "香水"
   ],
   [
    "시향",
    "Trying a fragrance",
    "试闻香水",
    "香りを試すこと",
    "試香",
    "試香"
   ],
   [
    "이 향을 맡아 봐도 돼요?",
    "May I try this fragrance?",
    "可以闻一下这个香味吗？",
    "この香りを試してもいいですか。",
    "可以聞一下這個香味嗎？",
    "可以試吓呢款香味嗎？"
   ],
   [
    "선물용으로 포장해 주실 수 있나요?",
    "Could you gift-wrap this?",
    "可以帮我包装成礼物吗？",
    "プレゼント用に包んでもらえますか。",
    "可以幫我包裝成禮物嗎？",
    "可以幫我包裝成禮物嗎？"
   ]
  ]
 ],
 [
  "spao",
  "essentials",
  "스파오",
  [
   "일상복을 파는 옷 가게예요.",
   "A clothing store for everyday wear.",
   "售卖日常服装的服装店。",
   "普段着を扱う洋服店です。",
   "販售日常服裝的服飾店。",
   "賣日常服裝嘅衫舖。"
  ],
  [
   "SPAO라는 영어 간판으로도 알아볼 수 있어요.",
   "You can recognize it by the English SPAO sign.",
   "通过英文SPAO招牌也能认出来。",
   "英語のSPAOの看板でも見分けられます。",
   "透過英文SPAO招牌也能辨認。",
   "見到英文SPAO招牌就認得出。"
  ],
  [
   [
    "탈의실",
    "Fitting room",
    "试衣间",
    "試着室",
    "試衣間",
    "試身室"
   ],
   [
    "사이즈",
    "Size",
    "尺码",
    "サイズ",
    "尺寸",
    "尺碼"
   ],
   [
    "한 사이즈 큰 걸로 보여 주세요.",
    "Please show me one size larger.",
    "请给我看大一号的。",
    "1つ大きいサイズを見せてください。",
    "請給我看大一號的。",
    "唔該畀大一個碼我睇吓。"
   ],
   [
    "같은 옷으로 다른 색도 있나요?",
    "Does this item come in another color?",
    "这件衣服还有别的颜色吗？",
    "同じ服でほかの色もありますか。",
    "這件衣服還有其他顏色嗎？",
    "呢件衫有冇其他顏色？"
   ]
  ]
 ]
];
const approvedTransitFoodSigns=transitFoodRows.map(([id,category,korean,meaning,context,phrases],index)=>{
 const m=registerTravelText(meaning),c=registerTravelText(context);
 phrases.forEach(registerTravelText);placePhraseGroups[id]={words:phrases.slice(0,2),sentences:phrases.slice(2)};signPhraseGroup[id]=id;
 return {id,korean,spoken:korean,category,meaningKo:m.ko,meaning:m.en,contextKo:c.ko,context:c.en,clueKo:moreCloseupPhotoNotice.ko,clue:moreCloseupPhotoNotice.en,romanization:'',signType:m.en,image:transitFoodImages[index],alt:korean+' 실제 간판 사진',sourcePage:'signswipe-transit-food-photo-review.html#candidate-'+(index+1)};
});

