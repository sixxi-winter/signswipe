// Review 09 approved in full. Photos remain external references; date/rights uncertainty is preserved.
const travelLifeImages=["https://mediahub.seoul.go.kr/uploads/mediahub/2024/06/pHxXbqEFdJfppgQNItPZRoAJRgiDNboy.jpg","https://stat.ameba.jp/user_images/20251231/11/korosuke0113/f2/c1/j/o1080108015735862185.jpg","https://tnnews.co.kr/wp-content/uploads/2024/02/IMG_9434.jpg","https://cdn.imweb.me/thumbnail/20250723/07c94d6c8a7ba.jpg","https://news.nateimg.co.kr/orgImg/sg/2023/03/15/20230315510811.jpg","https://stat.ameba.jp/user_images/20250502/14/bsmharuka/34/68/j/o1080081015583457704.jpg","https://assets.repress.co.kr/photos/64db2fed05d63672dce8e42b82527640/original.jpg","https://cdnweb01.wikitree.co.kr/webdata/editor/202501/24/img_20250124154205_37053bd9.webp","https://d2mgzmtdeipcjp.cloudfront.net/files/good/2024/12/10/17338179161129.jpg?s=608x508","https://biz.chosun.com/resizer/v2/HOBUZGIDAZK4ZJLDYTDB5MLBCY.JPG?auth=f8692800a4f728263b674e74eaacf399d4582ca83a8712f6bff528e78439b37f&height=1638&smart=true&width=2358"];
const travelLifeRows=[
 [
  "myeongdong-info",
  "support",
  "명동관광정보센터",
  [
   "관광 안내소",
   "Tourist information center",
   "旅游咨询中心",
   "観光案内所",
   "旅遊服務中心",
   "旅遊資訊中心"
  ],
  [
   "여행 정보와 길 안내를 물어볼 수 있는 곳이에요.",
   "Ask for travel information and directions here.",
   "可以咨询旅游信息和路线的地方。",
   "旅行情報や道順を相談できる場所です。",
   "可以詢問旅遊資訊與路線的地方。",
   "可以查詢旅遊資訊及路線的地方。"
  ],
  [
   [
    "지도",
    "Map",
    "地图",
    "地図",
    "地圖",
    "地圖"
   ],
   [
    "안내",
    "Information",
    "咨询",
    "案内",
    "諮詢",
    "查詢"
   ],
   [
    "영어로 된 지도 있나요?",
    "Do you have a map in English?",
    "有英文地图吗？",
    "英語の地図はありますか。",
    "有英文地圖嗎？",
    "有英文地圖嗎？"
   ],
   [
    "경복궁에 어떻게 가요?",
    "How do I get to Gyeongbokgung Palace?",
    "怎么去景福宫？",
    "景福宮へはどう行きますか。",
    "怎麼去景福宮？",
    "怎樣去景福宮？"
   ]
  ]
 ],
 [
  "olens",
  "essentials",
  "오렌즈",
  [
   "콘택트렌즈 매장",
   "Contact-lens store",
   "隐形眼镜店",
   "コンタクトレンズ店",
   "隱形眼鏡店",
   "隱形眼鏡店"
  ],
  [
   "OLENS는 콘택트렌즈를 파는 곳이에요.",
   "OLENS is a contact-lens store.",
   "OLENS是隐形眼镜店。",
   "OLENSはコンタクトレンズのお店です。",
   "OLENS是隱形眼鏡店。",
   "OLENS是隱形眼鏡店。"
  ],
  [
   [
    "도수",
    "Lens prescription",
    "度数",
    "度数",
    "度數",
    "度數"
   ],
   [
    "일회용",
    "Daily disposable",
    "日抛型",
    "ワンデー",
    "日拋型",
    "即棄型"
   ],
   [
    "이 렌즈는 일회용인가요?",
    "Are these daily disposable lenses?",
    "这款隐形眼镜是日抛的吗？",
    "このレンズはワンデーですか。",
    "這款隱形眼鏡是日拋的嗎？",
    "這款隱形眼鏡是每日即棄的嗎？"
   ],
   [
    "제가 쓰는 도수가 있나요?",
    "Do you have my lens prescription in stock?",
    "有我用的度数吗？",
    "私が使っている度数はありますか。",
    "有我使用的度數嗎？",
    "有我用開的度數嗎？"
   ]
  ]
 ],
 [
  "abc-mart",
  "essentials",
  "에이비씨마트",
  [
   "신발 매장",
   "Shoe store",
   "鞋店",
   "靴店",
   "鞋店",
   "鞋店"
  ],
  [
   "ABC-MART는 여러 브랜드의 신발과 운동화를 살 수 있는 곳이에요.",
   "ABC-MART sells shoes and sneakers from various brands.",
   "ABC-MART销售多个品牌的鞋和运动鞋。",
   "ABC-MARTは様々なブランドの靴やスニーカーを売るお店です。",
   "ABC-MART販售多種品牌的鞋與運動鞋。",
   "ABC-MART售賣不同品牌的鞋及波鞋。"
  ],
  [
   [
    "사이즈",
    "Size",
    "尺码",
    "サイズ",
    "尺寸",
    "尺碼"
   ],
   [
    "운동화",
    "Sneakers",
    "运动鞋",
    "スニーカー",
    "運動鞋",
    "波鞋"
   ],
   [
    "이 신발 이백사십 사이즈 있어요?",
    "Do you have these shoes in size 240 millimeters?",
    "这双鞋有240毫米的尺码吗？",
    "この靴の240ミリのサイズはありますか。",
    "這雙鞋有240毫米的尺寸嗎？",
    "這對鞋有240毫米的尺碼嗎？"
   ],
   [
    "한 사이즈 큰 걸 신어 봐도 돼요?",
    "Can I try one size larger?",
    "可以试大一号的吗？",
    "一つ大きいサイズを試してもいいですか。",
    "可以試穿大一號的嗎？",
    "可以試大一個碼嗎？"
   ]
  ]
 ],
 [
  "photoism",
  "support",
  "포토이즘",
  [
   "셀프사진관",
   "Self-service photo studio",
   "自助照相馆",
   "セルフ写真館",
   "自助照相館",
   "自助影樓"
  ],
  [
   "PHOTOISM은 사진 부스에서 직접 기념사진을 찍는 곳이에요.",
   "PHOTOISM offers booths for taking your own souvenir photos.",
   "PHOTOISM提供自助拍纪念照的照相亭。",
   "PHOTOISMはブースで自分たちの記念写真を撮る場所です。",
   "PHOTOISM提供自助拍紀念照的拍照亭。",
   "PHOTOISM提供自助拍紀念照的相片亭。"
  ],
  [
   [
    "프레임",
    "Photo frame",
    "相框",
    "フレーム",
    "相框",
    "相框"
   ],
   [
    "인화",
    "Photo printing",
    "冲印",
    "プリント",
    "沖印",
    "沖印"
   ],
   [
    "사진을 한 장 더 뽑을 수 있어요?",
    "Can I print one more copy of the photo?",
    "可以多打印一张照片吗？",
    "写真をもう一枚プリントできますか。",
    "可以多印一張照片嗎？",
    "可以多印一張照片嗎？"
   ],
   [
    "사진 파일은 어떻게 받아요?",
    "How do I download the photo files?",
    "怎么下载照片文件？",
    "写真データはどうやってダウンロードしますか。",
    "怎麼下載照片檔案？",
    "怎樣下載相片檔案？"
   ]
  ]
 ],
 [
  "gimgane",
  "food",
  "김가네",
  [
   "김밥·분식집",
   "Gimbap and casual meals",
   "紫菜包饭与简餐店",
   "キンパ・軽食店",
   "飯捲與簡餐店",
   "紫菜飯卷及簡餐店"
  ],
  [
   "김가네는 김밥과 간단한 한 끼 식사를 주문하는 분식집이에요.",
   "Gimgane serves gimbap and casual Korean meals.",
   "Gimgane供应紫菜包饭和韩式简餐。",
   "キムガネはキンパや韓国の軽食を注文するお店です。",
   "Gimgane提供飯捲與韓式簡餐。",
   "Gimgane提供紫菜飯卷及韓式簡餐。"
  ],
  [
   [
    "김밥",
    "Gimbap",
    "紫菜包饭",
    "キンパ",
    "韓式飯捲",
    "紫菜飯卷"
   ],
   [
    "참치",
    "Tuna",
    "金枪鱼",
    "ツナ",
    "鮪魚",
    "吞拿魚"
   ],
   [
    "참치김밥 한 줄 주세요.",
    "One tuna gimbap roll, please.",
    "请给我一卷金枪鱼紫菜包饭。",
    "ツナキンパを一本ください。",
    "請給我一卷鮪魚飯捲。",
    "唔該一條吞拿魚紫菜飯卷。"
   ],
   [
    "김밥에 햄이 들어가요?",
    "Does the gimbap contain ham?",
    "紫菜包饭里有火腿吗？",
    "キンパにハムは入っていますか。",
    "飯捲裡有火腿嗎？",
    "飯卷有火腿嗎？"
   ]
  ]
 ],
 [
  "bonjuk",
  "food",
  "본죽",
  [
   "죽 전문점",
   "Korean porridge restaurant",
   "韩式粥店",
   "韓国粥専門店",
   "韓式粥店",
   "韓式粥店"
  ],
  [
   "본죽은 쌀을 부드럽게 끓인 죽을 먹거나 포장하는 곳이에요.",
   "Bonjuk serves Korean rice porridge for dine-in or takeaway.",
   "Bonjuk供应可堂食或打包的韩式米粥。",
   "本粥は韓国のお粥を食べたり持ち帰ったりするお店です。",
   "Bonjuk提供內用或外帶的韓式米粥。",
   "Bonjuk提供堂食或外賣的韓式米粥。"
  ],
  [
   [
    "죽",
    "Rice porridge",
    "粥",
    "お粥",
    "粥",
    "粥"
   ],
   [
    "소분",
    "Separate portions",
    "分装",
    "小分け",
    "分裝",
    "分裝"
   ],
   [
    "전복죽 하나 주세요.",
    "One abalone porridge, please.",
    "请给我一份鲍鱼粥。",
    "アワビ粥を一つください。",
    "請給我一份鮑魚粥。",
    "唔該一份鮑魚粥。"
   ],
   [
    "두 그릇으로 나눠 포장할 수 있어요?",
    "Can you pack it in two separate bowls?",
    "可以分成两碗打包吗？",
    "二つの容器に分けて持ち帰れますか。",
    "可以分成兩碗外帶嗎？",
    "可以分兩碗打包嗎？"
   ]
  ]
 ],
 [
  "no-brand-burger",
  "food",
  "노브랜드 버거",
  [
   "햄버거 가게",
   "Burger restaurant",
   "汉堡店",
   "ハンバーガー店",
   "漢堡店",
   "漢堡包店"
  ],
  [
   "No Brand Burger 또는 NBB는 햄버거를 파는 곳이에요. 노브랜드 마트와 구분해요.",
   "No Brand Burger, or NBB, is a burger restaurant, not a grocery store.",
   "No Brand Burger或NBB是汉堡店，不是超市。",
   "No Brand Burger、NBBはスーパーではなくハンバーガー店です。",
   "No Brand Burger或NBB是漢堡店，不是超市。",
   "No Brand Burger或NBB是漢堡包店，不是超級市場。"
  ],
  [
   [
    "패티",
    "Burger patty",
    "肉饼",
    "パティ",
    "漢堡肉",
    "漢堡扒"
   ],
   [
    "피클",
    "Pickles",
    "酸黄瓜",
    "ピクルス",
    "酸黃瓜",
    "酸瓜"
   ],
   [
    "피클은 빼 주세요.",
    "Please leave out the pickles.",
    "请不要放酸黄瓜。",
    "ピクルスは抜いてください。",
    "請不要放酸黃瓜。",
    "唔該走酸瓜。"
   ],
   [
    "매장에서 먹고 갈게요.",
    "I will eat here.",
    "我在店里吃。",
    "店内で食べます。",
    "我要內用。",
    "我要堂食。"
   ]
  ]
 ],
 [
  "mega-coffee",
  "food",
  "메가엠지씨커피",
  [
   "커피·음료 카페",
   "Coffee and beverage cafe",
   "咖啡饮品店",
   "コーヒー・ドリンクのカフェ",
   "咖啡飲品店",
   "咖啡飲品店"
  ],
  [
   "MEGA MGC COFFEE 간판은 커피와 음료를 주문하는 카페를 알려줘요.",
   "MEGA MGC COFFEE is a cafe for coffee and other drinks.",
   "MEGA MGC COFFEE是供应咖啡等饮品的店。",
   "MEGA MGC COFFEEはコーヒーやドリンクのカフェです。",
   "MEGA MGC COFFEE是提供咖啡等飲品的店。",
   "MEGA MGC COFFEE是供應咖啡等飲品的店。"
  ],
  [
   [
    "얼음",
    "Ice",
    "冰块",
    "氷",
    "冰塊",
    "冰"
   ],
   [
    "주문 번호",
    "Order number",
    "订单号码",
    "注文番号",
    "訂單號碼",
    "訂單號碼"
   ],
   [
    "얼음은 적게 넣어 주세요.",
    "Please use less ice.",
    "请少放冰。",
    "氷は少なめにしてください。",
    "請少冰。",
    "唔該少冰。"
   ],
   [
    "제 주문 번호가 불렸나요?",
    "Has my order number been called?",
    "叫到我的订单号了吗？",
    "私の注文番号は呼ばれましたか。",
    "叫到我的訂單號碼了嗎？",
    "叫到我的訂單號碼了嗎？"
   ]
  ]
 ],
 [
  "juno-hair",
  "support",
  "준오헤어",
  [
   "미용실",
   "Hair salon",
   "美发店",
   "美容室",
   "美髮沙龍",
   "髮型屋"
  ],
  [
   "JUNO HAIR는 머리를 자르거나 스타일링하는 미용실이에요. 건물 위층 간판도 살펴봐요.",
   "JUNO HAIR is a hair salon. Look for its sign on the upper floor.",
   "JUNO HAIR是剪发和造型的美发店。也要看看楼上的招牌。",
   "JUNO HAIRはカットやスタイリングをする美容室です。上の階の看板も見てみましょう。",
   "JUNO HAIR是剪髮與造型的美髮沙龍。也看看樓上的招牌。",
   "JUNO HAIR是剪髮及造型的髮型屋，也留意樓上的招牌。"
  ],
  [
   [
    "커트",
    "Haircut",
    "剪发",
    "カット",
    "剪髮",
    "剪髮"
   ],
   [
    "앞머리",
    "Bangs",
    "刘海",
    "前髪",
    "瀏海",
    "瀏海"
   ],
   [
    "예약 없이 커트할 수 있어요?",
    "Can I get a haircut without an appointment?",
    "没有预约可以剪发吗？",
    "予約なしでカットできますか。",
    "沒有預約可以剪髮嗎？",
    "沒有預約可以剪髮嗎？"
   ],
   [
    "앞머리만 조금 잘라 주세요.",
    "Please trim just my bangs a little.",
    "请只把刘海剪短一点。",
    "前髪だけ少し切ってください。",
    "請只把瀏海剪短一點。",
    "唔該只修剪少少瀏海。"
   ]
  ]
 ],
 [
  "cleantopia-coinwash",
  "support",
  "크린토피아 코인워시",
  [
   "셀프 세탁·건조",
   "Self-service laundry",
   "自助洗衣与烘干",
   "セルフ洗濯・乾燥",
   "自助洗衣與烘乾",
   "自助洗衣及乾衣"
  ],
  [
   "Coin Wash가 함께 적힌 곳은 셀프 세탁·건조 시설을 찾는 단서예요.",
   "Look for Coin Wash to find self-service washing and drying facilities.",
   "Coin Wash是寻找自助洗衣和烘干设施的标志。",
   "Coin Washの表示がセルフ洗濯・乾燥設備の目印です。",
   "Coin Wash是尋找自助洗衣與烘乾設備的標誌。",
   "Coin Wash是尋找自助洗衣及乾衣設備的標誌。"
  ],
  [
   [
    "세탁기",
    "Washing machine",
    "洗衣机",
    "洗濯機",
    "洗衣機",
    "洗衣機"
   ],
   [
    "건조기",
    "Dryer",
    "烘干机",
    "乾燥機",
    "烘衣機",
    "乾衣機"
   ],
   [
    "세제는 자동으로 들어가나요?",
    "Is detergent added automatically?",
    "洗涤剂会自动加入吗？",
    "洗剤は自動で入りますか。",
    "洗衣精會自動加入嗎？",
    "洗衣液會自動加入嗎？"
   ],
   [
    "건조만 이용할 수 있어요?",
    "Can I use just the dryer?",
    "可以只烘干吗？",
    "乾燥だけ利用できますか。",
    "可以只烘衣服嗎？",
    "可以只用乾衣機嗎？"
   ]
  ]
 ]
];
const approvedTravelLifeSigns=travelLifeRows.map(([id,category,korean,meaning,context,phrases],index)=>{
 const m=registerTravelText(meaning),c=registerTravelText(context);
 phrases.forEach(registerTravelText);placePhraseGroups[id]={words:phrases.slice(0,2),sentences:phrases.slice(2)};signPhraseGroup[id]=id;
 return {id,korean,spoken:korean,category,meaningKo:m.ko,meaning:m.en,contextKo:c.ko,context:c.en,clueKo:moreCloseupPhotoNotice.ko,clue:moreCloseupPhotoNotice.en,romanization:'',signType:m.en,image:travelLifeImages[index],alt:korean+' 실제 간판 사진',sourcePage:'signswipe-travel-life-photo-review.html#candidate-'+(index+1)};
});
