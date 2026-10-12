// Korean, English, Simplified Chinese, Japanese, Taiwan Traditional, Hong Kong Traditional.
const placePhraseGroups = {
  convenience: {
    words: [
      ['봉투','Bag','袋子','袋','袋子','袋'],
      ['영수증','Receipt','收据','レシート','收據','收據']
    ],
    sentences: [
      ['봉투 하나 주세요.','One bag, please.','请给我一个袋子。','袋を一枚ください。','請給我一個袋子。','請給我一個袋。'],
      ['이거 데워 주세요.','Please heat this up.','请帮我加热这个。','これを温めてください。','請幫我加熱這個。','請幫我加熱這個。']
    ]
  },
  pharmacy: {
    words: [
      ['약사','Pharmacist','药剂师','薬剤師','藥師','藥劑師'],
      ['처방전','Prescription','处方','処方箋','處方箋','處方']
    ],
    sentences: [
      ['약사님과 상담하고 싶어요.','I would like to speak with a pharmacist.','我想咨询药剂师。','薬剤師に相談したいです。','我想諮詢藥師。','我想諮詢藥劑師。'],
      ['이 약은 어떻게 먹어요?','How should I take this medicine?','这个药应该怎么吃？','この薬はどう飲めばいいですか。','這個藥應該怎麼吃？','這種藥應該怎樣服用？']
    ]
  },
  beauty: {
    words: [
      ['선크림','Sunscreen','防晒霜','日焼け止め','防曬乳','防曬霜'],
      ['샘플','Sample','试用装','サンプル','試用包','試用裝']
    ],
    sentences: [
      ['선크림은 어디에 있어요?','Where is the sunscreen?','防晒霜在哪里？','日焼け止めはどこにありますか。','防曬乳在哪裡？','防曬霜在哪裏？'],
      ['이 제품을 써 볼 수 있어요?','Can I try this product?','可以试用这个产品吗？','この商品を試せますか。','可以試用這個產品嗎？','可以試用這件產品嗎？']
    ]
  },
  household: {
    words: [
      ['우산','Umbrella','雨伞','傘','雨傘','雨傘'],
      ['충전 케이블','Charging cable','充电线','充電ケーブル','充電線','充電線']
    ],
    sentences: [
      ['우산은 어디에 있어요?','Where are the umbrellas?','雨伞在哪里？','傘はどこにありますか。','雨傘在哪裡？','雨傘在哪裏？'],
      ['이거 얼마예요?','How much is this?','这个多少钱？','これはいくらですか。','這個多少錢？','這個多少錢？']
    ]
  },
  cafe: {
    words: [
      ['포장','Takeaway','打包','持ち帰り','外帶','外賣'],
      ['얼음','Ice','冰块','氷','冰塊','冰塊']
    ],
    sentences: [
      ['아이스 아메리카노 한 잔 주세요.','One iced Americano, please.','请给我一杯冰美式咖啡。','アイスアメリカーノを一杯ください。','請給我一杯冰美式咖啡。','請給我一杯凍美式咖啡。'],
      ['포장해 주세요.','To go, please.','请打包。','持ち帰りでお願いします。','請幫我外帶。','請幫我打包。']
    ]
  },
  bakery: {
    words: [
      ['빵','Bread','面包','パン','麵包','麵包'],
      ['케이크','Cake','蛋糕','ケーキ','蛋糕','蛋糕']
    ],
    sentences: [
      ['이 빵 하나 주세요.','One of these breads, please.','请给我一个这种面包。','このパンを一つください。','請給我一個這種麵包。','請給我一個這款麵包。'],
      ['이 빵에 견과류가 들어 있어요?','Does this bread contain nuts?','这个面包里有坚果吗？','このパンにナッツは入っていますか。','這個麵包裡有堅果嗎？','這款麵包含有堅果嗎？']
    ]
  },
  burger: {
    words: [
      ['세트','Combo meal','套餐','セット','套餐','套餐'],
      ['단품','Single item','单点','単品','單點','單點']
    ],
    sentences: [
      ['세트로 주세요.','Make it a combo, please.','请给我套餐。','セットでお願いします。','請給我套餐。','請給我套餐。'],
      ['여기서 먹을게요.','For here, please.','我在这里吃。','店内で食べます。','我要內用。','我要堂食。']
    ]
  },
  icecream: {
    words: [
      ['컵','Cup','杯子','カップ','杯子','杯'],
      ['콘','Cone','蛋筒','コーン','甜筒','雪糕筒']
    ],
    sentences: [
      ['컵으로 주세요.','In a cup, please.','请装在杯子里。','カップでお願いします。','請裝在杯子裡。','請用杯裝。'],
      ['어떤 맛이 있어요?','What flavors do you have?','有什么口味？','どんな味がありますか。','有什麼口味？','有甚麼口味？']
    ]
  },
  bank: {
    words: [
      ['환전','Currency exchange','兑换货币','両替','換匯','兌換外幣'],
      ['여권','Passport','护照','パスポート','護照','護照']
    ],
    sentences: [
      ['여기서 환전할 수 있어요?','Can I exchange currency here?','这里可以兑换货币吗？','ここで両替できますか。','這裡可以換匯嗎？','這裏可以兌換外幣嗎？'],
      ['여권이 필요해요?','Do I need my passport?','需要护照吗？','パスポートは必要ですか。','需要護照嗎？','需要護照嗎？']
    ]
  }
};
const signPhraseGroup = {
  gs25:'convenience', cu:'convenience', seven:'convenience', emart24:'convenience',
  pharmacy:'pharmacy', 'olive-young':'beauty', daiso:'household', ediya:'cafe',
  paris:'bakery', tous:'bakery', lotteria:'burger', baskin:'icecream', hana:'bank'
};
const phraseLabels = [
  ['여기서 쓰는 말','Useful words and phrases','常用词语和句子','ここで使う言葉','常用詞語和句子','常用詞語及句子'],
  ['자주 쓰는 단어','Useful words','常用词语','よく使う単語','常用詞語','常用詞語'],
  ['이렇게 말해 보세요','Try saying this','试着这样说','こう言ってみよう','試著這樣說','試試這樣說']
];
for (const row of [...phraseLabels, ...Object.values(placePhraseGroups).flatMap(group=>[...group.words,...group.sentences])]) {
  const [ko,en,cn,ja,tw,hk]=row;
  signSwipeTranslations[en]={en,'zh-CN':cn,ja,'zh-TW':tw,'zh-HK':hk};
}
