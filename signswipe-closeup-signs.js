// Review 07: 1–8 approved. External images require internet; dates and reuse permissions remain unverified.
const closeupSources = [
  {
    "image": "https://storage.googleapis.com/veltra-kurios/media/uploads/Miru/2023/10/24/dc5d70682d537798a2229feceb0f3076.jpg",
    "source": "https://www.veltra.com/jp/yokka/article/korea-seoul-trip/"
  },
  {
    "image": "https://stat.ameba.jp/user_images/20250128/10/day---star/cb/ee/j/o3024302415537953316.jpg",
    "source": "https://ameblo.jp/day---star/entry-12884157283.html"
  },
  {
    "image": "https://stat.ameba.jp/user_images/20250801/00/waimanalobeach/27/91/j/o1080081015643709781.jpg",
    "source": "https://ameblo.jp/waimanalobeach/entry-12919998874.html"
  },
  {
    "image": "https://file2.nocutnews.co.kr/newsroom/image/2024/10/25/202410252118523355_0.jpg",
    "source": "https://www.nocutnews.co.kr/news/6233726"
  },
  {
    "image": "https://stat.ameba.jp/user_images/20240403/02/travel-sometimes-btsjin/cc/eb/p/o0642089915420806621.png?caw=800",
    "source": "https://ameblo.jp/travel-sometimes-btsjin/entry-12846858871.html"
  },
  {
    "image": "https://www.bntnews.co.kr/data/bnt/image/2024/02/29/bnt202402290116.jpg",
    "source": "https://www.bntnews.co.kr/article/view/bnt202402290048"
  },
  {
    "image": "https://stat.ameba.jp/user_images/20240614/21/mayuchan2001/d0/89/j/o1080101415451517889.jpg",
    "source": "https://ameblo.jp/mayuchan2001/entry-12856141079.html"
  },
  {
    "image": "https://pimg.mk.co.kr/news/cms/202406/11/news-p.v1.20240611.884c883c00604fe283ae2d603786fde8_R.jpg",
    "source": "https://www.mk.co.kr/news/business/11038444"
  }
];
const closeupRows = [
  [
    "isaac-toast",
    "food",
    [
      "이삭토스트",
      "토스트·커피",
      "Toast and coffee",
      "吐司与咖啡",
      "トースト・コーヒー",
      "吐司與咖啡",
      "多士及咖啡"
    ],
    [
      "아침에 토스트와 커피를 사는 가게예요.",
      "A shop for breakfast toast and coffee.",
      "可以买早餐吐司和咖啡的店。",
      "朝食のトーストやコーヒーを買えるお店です。",
      "可以買早餐吐司與咖啡的店。",
      "可以買早餐多士及咖啡的店。"
    ],
    [
      [
        "토스트",
        "Toast",
        "吐司",
        "トースト",
        "吐司",
        "多士"
      ],
      [
        "포장",
        "Takeaway",
        "打包",
        "持ち帰り",
        "外帶",
        "外賣"
      ],
      [
        "햄치즈 토스트 하나 주세요.",
        "One ham-and-cheese toast, please.",
        "请给我一份火腿芝士吐司。",
        "ハムチーズトーストを一つください。",
        "請給我一份火腿起司吐司。",
        "請給我一份火腿芝士多士。"
      ],
      [
        "포장해 주세요.",
        "To go, please.",
        "请打包。",
        "持ち帰りでお願いします。",
        "請幫我外帶。",
        "唔該外賣。"
      ]
    ]
  ],
  [
    "egg-drop",
    "food",
    [
      "에그드랍",
      "달걀 샌드위치",
      "Egg sandwiches",
      "鸡蛋三明治",
      "卵サンドイッチ",
      "雞蛋三明治",
      "雞蛋三文治"
    ],
    [
      "EGG DROP은 달걀 샌드위치를 파는 가게예요.",
      "EGG DROP sells egg sandwiches.",
      "EGG DROP是卖鸡蛋三明治的店。",
      "EGG DROPは卵サンドイッチのお店です。",
      "EGG DROP是賣雞蛋三明治的店。",
      "EGG DROP是賣雞蛋三文治的店。"
    ],
    [
      [
        "샌드위치",
        "Sandwich",
        "三明治",
        "サンドイッチ",
        "三明治",
        "三文治"
      ],
      [
        "세트",
        "Combo meal",
        "套餐",
        "セット",
        "套餐",
        "套餐"
      ],
      [
        "이 샌드위치에 뭐가 들어가요?",
        "What is in this sandwich?",
        "这个三明治里有什么？",
        "このサンドイッチには何が入っていますか。",
        "這個三明治裡有什麼？",
        "這款三文治有甚麼材料？"
      ],
      [
        "음료도 같이 나오나요?",
        "Does it come with a drink?",
        "包含饮料吗？",
        "飲み物も付いていますか。",
        "包含飲料嗎？",
        "包唔包飲品？"
      ]
    ]
  ],
  [
    "sulbing",
    "food",
    [
      "설빙",
      "빙수·디저트 카페",
      "Shaved ice and desserts",
      "刨冰甜品店",
      "かき氷・デザートカフェ",
      "刨冰甜點店",
      "刨冰甜品店"
    ],
    [
      "설빙 간판을 보면 빙수와 디저트를 먹는 카페예요.",
      "Sulbing is a cafe for Korean shaved ice and desserts.",
      "雪冰是吃韩式刨冰和甜品的咖啡店。",
      "ソルビンは韓国式かき氷やデザートのカフェです。",
      "雪冰是吃韓式刨冰與甜點的咖啡店。",
      "雪冰是吃韓式刨冰及甜品的咖啡店。"
    ],
    [
      [
        "빙수",
        "Shaved ice",
        "刨冰",
        "かき氷",
        "刨冰",
        "刨冰"
      ],
      [
        "연유",
        "Condensed milk",
        "炼乳",
        "練乳",
        "煉乳",
        "煉奶"
      ],
      [
        "이 빙수는 몇 명이 먹기 좋아요?",
        "How many people is this shaved ice good for?",
        "这份刨冰适合几个人吃？",
        "このかき氷は何人で食べるのにちょうどいいですか。",
        "這份刨冰適合幾個人吃？",
        "這份刨冰適合幾個人食？"
      ],
      [
        "연유를 조금 더 받을 수 있을까요?",
        "Could I have a little more condensed milk?",
        "可以再给我一点炼乳吗？",
        "練乳をもう少しいただけますか。",
        "可以再給我一點煉乳嗎？",
        "可以多給我一點煉奶嗎？"
      ]
    ]
  ],
  [
    "musinsa-standard",
    "essentials",
    [
      "무신사 스탠다드",
      "의류 매장",
      "Clothing store",
      "服装店",
      "衣料品店",
      "服飾店",
      "服裝店"
    ],
    [
      "musinsa standard는 옷을 사는 매장이에요.",
      "musinsa standard is a clothing store.",
      "musinsa standard是服装店。",
      "musinsa standardは服を買うお店です。",
      "musinsa standard是服飾店。",
      "musinsa standard是服裝店。"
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
        "피팅룸",
        "Fitting room",
        "试衣间",
        "試着室",
        "試衣間",
        "試身室"
      ],
      [
        "이거 입어 봐도 돼요?",
        "May I try this on?",
        "可以试穿这件吗？",
        "これを試着してもいいですか。",
        "可以試穿這件嗎？",
        "可以試穿這件嗎？"
      ],
      [
        "한 사이즈 큰 거 있어요?",
        "Do you have one size larger?",
        "有大一号的吗？",
        "一つ大きいサイズはありますか。",
        "有大一號的嗎？",
        "有大一個碼嗎？"
      ]
    ]
  ],
  [
    "artbox",
    "essentials",
    [
      "아트박스",
      "문구·캐릭터 소품점",
      "Stationery and character goods",
      "文具与卡通周边店",
      "文房具・キャラクター雑貨店",
      "文具與角色商品店",
      "文具及卡通精品店"
    ],
    [
      "ARTBOX는 문구와 캐릭터 소품을 살 수 있는 곳이에요.",
      "ARTBOX sells stationery and character-themed accessories.",
      "ARTBOX卖文具和卡通周边。",
      "ARTBOXでは文房具やキャラクター雑貨を買えます。",
      "ARTBOX賣文具與角色商品。",
      "ARTBOX賣文具及卡通精品。"
    ],
    [
      [
        "스티커",
        "Stickers",
        "贴纸",
        "シール",
        "貼紙",
        "貼紙"
      ],
      [
        "선물",
        "Gift",
        "礼物",
        "プレゼント",
        "禮物",
        "禮物"
      ],
      [
        "이 캐릭터 스티커는 어디에 있어요?",
        "Where are the stickers of this character?",
        "这个角色的贴纸在哪里？",
        "このキャラクターのシールはどこにありますか。",
        "這個角色的貼紙在哪裡？",
        "這個角色的貼紙在哪裏？"
      ],
      [
        "선물용 봉투도 살 수 있어요?",
        "Can I buy a gift bag too?",
        "也可以买礼品袋吗？",
        "プレゼント用の袋も買えますか。",
        "也可以買禮物袋嗎？",
        "也可以買禮物袋嗎？"
      ]
    ]
  ],
  [
    "life-four-cuts",
    "support",
    [
      "인생네컷",
      "셀프 사진관",
      "Self-service photo studio",
      "自助照相馆",
      "セルフ写真館",
      "自助照相館",
      "自助影相館"
    ],
    [
      "인생네컷은 여행 기념사진을 직접 찍는 곳이에요.",
      "Life Four Cuts is a self-service photo studio for travel memories.",
      "人生四格是自拍旅行纪念照的地方。",
      "人生4カットは旅行の記念写真を自分で撮る場所です。",
      "人生四格是自拍旅行紀念照的地方。",
      "人生四格是自己影旅行紀念相的地方。"
    ],
    [
      [
        "사진",
        "Photo",
        "照片",
        "写真",
        "照片",
        "相片"
      ],
      [
        "프레임",
        "Photo frame",
        "相框",
        "写真フレーム",
        "相框",
        "相框"
      ],
      [
        "두 명이 같이 찍을 수 있어요?",
        "Can two people take photos together?",
        "两个人可以一起拍吗？",
        "二人で一緒に撮れますか。",
        "兩個人可以一起拍嗎？",
        "兩個人可以一齊影嗎？"
      ],
      [
        "사진 파일은 어떻게 받아요?",
        "How do I get the digital photos?",
        "怎么获取照片文件？",
        "写真のデータはどうやって受け取れますか。",
        "怎麼取得照片檔案？",
        "怎樣取得電子相片？"
      ]
    ]
  ],
  [
    "bhc-chicken",
    "food",
    [
      "bhc",
      "치킨 가게",
      "Fried-chicken restaurant",
      "炸鸡店",
      "フライドチキン店",
      "炸雞店",
      "炸雞店"
    ],
    [
      "bhc와 CHICKEN 글자는 치킨을 먹거나 포장하는 곳의 단서예요.",
      "bhc and CHICKEN identify a place for fried chicken and takeaway.",
      "bhc和CHICKEN表示可以吃炸鸡或打包的店。",
      "bhcとCHICKENがチキンの食事や持ち帰りのお店の目印です。",
      "bhc與CHICKEN表示可以吃炸雞或外帶的店。",
      "bhc及CHICKEN表示可以食炸雞或外賣的店。"
    ],
    [
      [
        "순살",
        "Boneless",
        "去骨",
        "骨なし",
        "去骨",
        "無骨"
      ],
      [
        "양념",
        "Seasoned sauce",
        "调味酱",
        "味付けソース",
        "調味醬",
        "調味醬"
      ],
      [
        "순살로 주문할 수 있어요?",
        "Can I order it boneless?",
        "可以点去骨的吗？",
        "骨なしで注文できますか。",
        "可以點去骨的嗎？",
        "可以叫無骨的嗎？"
      ],
      [
        "소스는 따로 주세요.",
        "Please put the sauce on the side.",
        "请把酱汁另放。",
        "ソースは別にしてください。",
        "請把醬汁另放。",
        "醬汁請另外放。"
      ]
    ]
  ],
  [
    "moms-touch",
    "food",
    [
      "맘스터치",
      "버거·치킨 가게",
      "Burgers and chicken",
      "汉堡炸鸡店",
      "バーガー・チキン店",
      "漢堡炸雞店",
      "漢堡包及炸雞店"
    ],
    [
      "MOM’S TOUCH는 버거와 치킨을 파는 가게예요.",
      "MOM’S TOUCH sells burgers and chicken.",
      "MOM’S TOUCH卖汉堡和炸鸡。",
      "MOM’S TOUCHはバーガーとチキンのお店です。",
      "MOM’S TOUCH賣漢堡與炸雞。",
      "MOM’S TOUCH賣漢堡包及炸雞。"
    ],
    [
      [
        "단품",
        "Single item",
        "单品",
        "単品",
        "單點",
        "單點"
      ],
      [
        "감자튀김",
        "French fries",
        "薯条",
        "フライドポテト",
        "薯條",
        "薯條"
      ],
      [
        "싸이버거 단품 하나 주세요.",
        "One Thigh Burger on its own, please.",
        "请给我单点一个鸡腿堡。",
        "サイバーガーを単品で一つください。",
        "請給我單點一個雞腿堡。",
        "請給我單點一個雞腿漢堡包。"
      ],
      [
        "콜라 대신 물로 바꿀 수 있어요?",
        "Can I have water instead of cola?",
        "可以把可乐换成水吗？",
        "コーラを水に替えられますか。",
        "可以把可樂換成水嗎？",
        "可以把可樂換成水嗎？"
      ]
    ]
  ]
];
const closeupPhotoNotice=registerTravelText(['외부 원본 사진이에요. 촬영일과 현재 매장 모습은 확인되지 않았어요.','External source photo. Capture date and current storefront appearance are unverified.','外部来源照片。拍摄日期和当前店面外观尚未确认。','外部の写真です。撮影日と現在の店舗の外観は未確認です。','外部來源照片。拍攝日期與目前店面外觀尚未確認。','外部來源照片。拍攝日期及目前店舖外觀尚未確認。']);
const approvedCloseupSigns=closeupRows.map(([id,category,label,context,phrases],index)=>{
 const [korean,...meaning]=label,m=registerTravelText([meaning[0],...meaning.slice(1)]),c=registerTravelText(context);
 phrases.forEach(registerTravelText);placePhraseGroups[id]={words:phrases.slice(0,2),sentences:phrases.slice(2)};signPhraseGroup[id]=id;
 return {id,korean,spoken:korean==='bhc'?'비에이치씨':korean,category,meaningKo:m.ko,meaning:m.en,contextKo:c.ko,context:c.en,clueKo:closeupPhotoNotice.ko,clue:closeupPhotoNotice.en,romanization:'',signType:m.en,image:closeupSources[index].image,alt:korean+' 실제 매장 간판',sourcePage:'signswipe-closeup-photo-review.html#candidate-'+(index+1)};
});

