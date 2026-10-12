// Photo candidates approved by the user on 2026-10-12.
const approvedSignRows = [
  ['cu','CU','씨유','편의점','Convenience store','음료·간식·간편식을 살 수 있어요.','Drinks, snacks and quick meals.','饮料、零食和简餐。','飲み物・お菓子・軽食。','飲料、零食和簡餐。','飲品、零食及輕食。'],
  ['daiso','다이소','다이소','생활용품점','Household goods store','여행 소모품과 생활용품을 살 수 있어요.','Small travel essentials and household goods.','旅行小用品和生活用品。','旅行の小物や日用品。','旅行小用品和生活用品。','旅行小用品及家居用品。'],
  ['seven','7-ELEVEN','세븐일레븐','편의점','Convenience store','음료와 간편식을 사기 좋은 곳이에요.','A stop for drinks and ready-to-eat food.','可以买饮料和即食食品。','飲み物やすぐ食べられる食品を買えます。','可以買飲料和即食食品。','可購買飲品及即食食品。'],
  ['ediya','EDIYA COFFEE','이디야커피','카페','Café','커피와 음료를 주문할 수 있어요.','Order coffee and other drinks.','可以点咖啡和其他饮料。','コーヒーやドリンクを注文できます。','可以點咖啡和其他飲料。','可點咖啡及其他飲品。'],
  ['paris','PARIS BAGUETTE','파리바게뜨','빵집','Bakery','빵·샌드위치·케이크를 살 수 있어요.','Buy bread, sandwiches and cakes.','可以买面包、三明治和蛋糕。','パン・サンドイッチ・ケーキを買えます。','可以買麵包、三明治和蛋糕。','可購買麵包、三文治及蛋糕。'],
  ['tous','TOUS les JOURS','뚜레쥬르','빵집','Bakery','빵과 케이크를 살 수 있는 베이커리예요.','A bakery selling bread and cakes.','出售面包和蛋糕的面包店。','パンやケーキを買えるベーカリーです。','販售麵包和蛋糕的麵包店。','售賣麵包及蛋糕的餅店。'],
  ['lotteria','LOTTERIA','롯데리아','햄버거 가게','Burger restaurant','햄버거와 감자튀김을 주문할 수 있어요.','Order burgers and fries.','可以点汉堡和薯条。','ハンバーガーやポテトを注文できます。','可以點漢堡和薯條。','可點漢堡包及薯條。'],
  ['emart24','이마트24','이마트 이십사','편의점','Convenience store','음료·간식·생활 필수품을 살 수 있어요.','Drinks, snacks and daily essentials.','饮料、零食和生活必需品。','飲み物・お菓子・日用品。','飲料、零食和生活必需品。','飲品、零食及生活必需品。'],
  ['baskin','baskin BR robbins','배스킨라빈스','아이스크림 가게','Ice cream shop','아이스크림과 아이스크림 케이크를 살 수 있어요.','Buy ice cream and ice cream cakes.','可以买冰淇淋和冰淇淋蛋糕。','アイスクリームやアイスケーキを買えます。','可以買冰淇淋和冰淇淋蛋糕。','可購買雪糕及雪糕蛋糕。'],
  ['hana','하나은행','하나은행','은행','Bank','은행 업무를 보는 곳이에요. 환전 가능 여부는 지점에서 확인하세요.','Banking services. Check with the branch about currency exchange.','办理银行业务。请向分行确认能否兑换货币。','銀行の窓口です。両替の取り扱いは支店に確認してください。','辦理銀行業務。請向分行確認能否兌換貨幣。','辦理銀行業務。外幣兌換服務請向分行查詢。']
];
const approvedMeanings = [
 ['Household goods store','生活用品店','日用品店','生活用品店','家居用品店'],
 ['Café','咖啡店','カフェ','咖啡店','咖啡店'],
 ['Bakery','面包店','パン屋','麵包店','餅店'],
 ['Burger restaurant','汉堡店','ハンバーガー店','漢堡店','漢堡包店'],
 ['Ice cream shop','冰淇淋店','アイスクリーム店','冰淇淋店','雪糕店'],
 ['Bank','银行','銀行','銀行','銀行'],
 ['Match the lettering in the photo. Sign designs can vary by branch and year.','留意照片中的招牌文字。不同分店和年份的设计可能不同。','写真の看板の文字が目印です。支店や年代によってデザインは異なります。','留意照片中的招牌文字。不同分店和年份的設計可能不同。','留意照片中的招牌文字。不同分店及年份的設計可能不同。'],
 ['Photo source and license','照片来源与许可','写真の出典とライセンス','照片來源與授權','照片來源及授權']
];
for (const [en, cn, ja, tw, hk] of approvedMeanings) signSwipeTranslations[en] = {en, 'zh-CN':cn, ja, 'zh-TW':tw, 'zh-HK':hk};
const approvedSigns = approvedSignRows.map(([id,korean,spoken,meaningKo,meaning,contextKo,en,cn,ja,tw,hk], index) => {
  signSwipeTranslations[en] = {en,'zh-CN':cn,ja,'zh-TW':tw,'zh-HK':hk};
  return {id,korean,spoken,meaningKo,meaning,contextKo,context:en,
    clueKo:'사진 속 간판 글자를 찾아보세요. 지점과 촬영 시기에 따라 디자인이 다를 수 있어요.',
    clue:'Match the lettering in the photo. Sign designs can vary by branch and year.',
    romanization:'',signType:meaning,image:`assets/sign-review/${id}.jpg`,alt:`${spoken} 실제 매장 간판`,
    sourcePage:`signswipe-photo-review.html#candidate-${index+1}`};
});
