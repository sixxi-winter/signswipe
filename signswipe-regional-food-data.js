// Approved regional numbers 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16, 18, 19, plus Hanjungsun. Sungsimdang already exists; no duplicate.
const approvedRegionalFoodData=[
  {
    "number": 1,
    "row": [
      "경주 · 십원빵",
      "경주 십원빵 판매점",
      "Gyeongju Ten-won Bread",
      "황리단길·대릉원 여행 때 찾는 동전 모양 빵 판매점이에요. 십원빵은 가격 10원이라는 뜻이 아니라 상품 이름이에요.",
      "A shop selling coin-shaped ten-won bread. The name describes the design, not a ten-won price.",
      "십원빵 / 10원 동전 그림",
      "https://stat.ameba.jp/user_images/20230627/15/amebakii1023/a7/3a/j/o1080081015305119165.jpg",
      "https://ameblo.jp/amebakii1023/entry-12806926435.html"
    ]
  },
  {
    "number": 2,
    "row": [
      "경주 · 황남빵",
      "황남빵",
      "Hwangnam Bread",
      "팥소를 넣은 경주 명물 빵을 사는 곳이에요. 황남빵이라는 상호와 상품 이름을 함께 알아봐요.",
      "A bakery selling Gyeongju-style small pastries filled with red bean paste.",
      "황남빵 한글 상호",
      "https://d12zq4w4guyljn.cloudfront.net/750_750_20260112122838149_photo_409545df80f9.webp",
      "https://www.diningcode.com/profile.php?rid=dN5To85XJgZy"
    ]
  },
  {
    "number": 4,
    "row": [
      "천안 · 호두과자",
      "학화호도과자",
      "Hakhwa Walnut Cakes",
      "천안 호두과자를 살 수 있는 가게예요. 간판의 호도는 호두를 뜻하는 옛 표기예요.",
      "A shop for Cheonan walnut-shaped cakes. 호도 is an older spelling of walnut.",
      "학화 호도과자 / walnut cakes",
      "https://cgeimage.commutil.kr/phpwas/restmb_allidxmake.php?idx=3&nmt=30&pp=002&simg=202403080643580766446a9e4dd7f121162136145.jpg",
      "https://www.beyondpost.co.kr/view.php?ud=202403080643139246a9e4dd7f_30"
    ]
  },
  {
    "number": 5,
    "row": [
      "전주 · 초코파이",
      "PNB 풍년제과",
      "PNB Bakery",
      "전주 여행에서 포장 간식으로 찾는 초코파이를 파는 빵집이에요. 비슷한 상호와 구분해 PNB를 확인해요.",
      "A bakery selling choco pies popular as take-home treats from Jeonju. Look for PNB.",
      "PNB / 풍년제과",
      "https://stat.ameba.jp/user_images/20240621/12/korilakkuma0714/a0/6e/j/o4012300915454130266.jpg",
      "https://ameblo.jp/korilakkuma0714/entry-12856972198.html"
    ]
  },
  {
    "number": 6,
    "row": [
      "대전 · 지역 베이커리",
      "하레하레",
      "Hare Hare",
      "대전의 지역 베이커리예요. 이 지역에서 찾는 빵집 후보이며 모든 상품이 대전 고유 음식인 것은 아니에요.",
      "A local Daejeon bakery; not every product is unique to the city.",
      "HARE HARE / 하레하레",
      "https://d12zq4w4guyljn.cloudfront.net/750_750_20260224123802_photo2_8554628ab456.webp",
      "https://www.diningcode.com/profile.php?rid=94gSnzjqrzkb"
    ]
  },
  {
    "number": 7,
    "row": [
      "대구 · 단팥빵",
      "근대골목단팥빵",
      "Modern Alley Red Bean Bread",
      "대구 도심 여행 동선에서 단팥빵을 살 수 있는 빵집이에요. 단팥빵이라는 글자가 상품을 알려줘요.",
      "A bakery in central Daegu selling red-bean buns.",
      "근대골목 단팥빵",
      "https://d12zq4w4guyljn.cloudfront.net/750_750_20240803174408_photo1_bb9c100cee7c.webp",
      "https://www.diningcode.com/profile.php?rid=ihTl9B6vHHG2"
    ]
  },
  {
    "number": 8,
    "row": [
      "안동 · 지역 베이커리",
      "맘모스제과",
      "Mammoth Bakery",
      "안동 도심 여행에서 빵을 사는 지역 베이커리예요. 크림치즈빵 등 판매 메뉴는 현장에서 확인해요.",
      "A local bakery in central Andong; check available breads such as cream-cheese buns on site.",
      "맘모스제과 / MAMMOTH",
      "https://t1.daumcdn.net/news/202601/13/551748-p1FC4NB/20260113152811576zgzx.jpg",
      "https://v.daum.net/v/20260113152810440"
    ]
  },
  {
    "number": 9,
    "row": [
      "군산 · 단팥빵·야채빵",
      "이성당",
      "Iseongdang",
      "군산 구도심 관광 때 찾는 빵집이에요. 단팥빵과 야채빵을 사는 곳으로 알아봐요.",
      "A bakery in old downtown Gunsan known for red-bean and vegetable buns.",
      "이성당 간판",
      "https://contents-cdn.viewus.co.kr/image/2024/07/CP-2023-0027/image-d5a45e17-1194-4c0d-8419-d84c626e100f.jpeg",
      "https://view.nate.com/travel/view/236834/"
    ]
  },
  {
    "number": 10,
    "row": [
      "통영 · 꿀빵",
      "오미사꿀빵",
      "Omisa Honey Bread",
      "통영의 꿀빵을 사는 가게예요. 달콤하게 코팅된 빵을 포장 간식으로 살 수 있어요.",
      "A shop selling Tongyeong honey-glazed pastries as takeaway treats.",
      "오미사꿀빵 / 꿀빵",
      "https://d12zq4w4guyljn.cloudfront.net/750_750_20250329114958_photo2_69914cec7995.webp",
      "https://www.diningcode.com/profile.php?rid=HPFqXXsA2bhd"
    ]
  },
  {
    "number": 11,
    "row": [
      "강릉 · 커피콩빵",
      "강릉커피콩빵",
      "Gangneung Coffee Bean Bread",
      "강릉 중앙시장 동선에서 커피콩 모양의 작은 빵을 사는 판매점이에요. 실제 원두를 파는 간판과 구분해요.",
      "A shop on the Gangneung market route selling coffee-bean-shaped cakes, not bags of coffee beans.",
      "커피콩빵 / COFFEE BREAD",
      "https://media.triple.guide/triple-cms/c_limit%2Cf_auto%2Ch_1024%2Cw_1024/8b722bd6-6a27-49b6-9c02-c0023620d551.jpeg",
      "https://triple.guide/restaurants/6af6f163-2514-4a8f-b469-c4d35b6178ff"
    ]
  },
  {
    "number": 12,
    "row": [
      "속초 · 마늘바게트",
      "봉브레드",
      "Bong Bread",
      "속초 여행에서 마늘바게트를 찾는 지역 빵집이에요. 바게트와 빵집 상호를 함께 알아봐요.",
      "A local Sokcho bakery known for garlic baguettes.",
      "봉 브레드 / BONG BREAD",
      "https://media.triple.guide/triple-cms/c_limit%2Cf_auto%2Ch_1024%2Cw_1024/214d8c82-e2cb-4754-aee7-b27e8a7066f5.jpeg",
      "https://triple.guide/restaurants/3db8e71a-8fb6-4c58-8045-558956ac3cdf"
    ]
  },
  {
    "number": 14,
    "row": [
      "제주 · 오메기떡",
      "진아떡집",
      "Jina Rice Cake Shop",
      "제주 동문시장에서 오메기떡을 살 수 있는 떡집이에요. 떡집은 빵집과 다른 종류의 간식을 팔아요.",
      "A rice-cake shop in Jeju Dongmun Market selling omegi-tteok, a Jeju specialty.",
      "진아떡집 / 오메기떡",
      "https://media.triple.guide/triple-cms/c_limit%2Cf_auto%2Ch_2048%2Cw_2048/aa116004-6f86-4b9e-b3ff-666511860543.jpeg",
      "https://triple.guide/restaurants/7bfaee75-efaf-4357-91ea-6d010833b720"
    ]
  },
  {
    "number": 15,
    "row": [
      "천안 · 돌가마빵",
      "뚜쥬루과자점",
      "Toujours Bakery",
      "천안의 지역 빵집이에요. 돌가마빵 등 현장 메뉴를 확인하고, 비슷하게 들리는 체인 이름과 구분해요.",
      "A local Cheonan bakery. Check the stone-oven breads and distinguish the name from similar-sounding chains.",
      "뚜쥬루 과자점 / TOUJOURS",
      "https://d12zq4w4guyljn.cloudfront.net/20240224092639_photo2_95c5d6689daa.jpg",
      "https://www.diningcode.com/profile.php?rid=8OxVC3Louofe"
    ]
  },
  {
    "number": 16,
    "row": [
      "공주 · 밤파이",
      "베이커리 밤마을",
      "Bammauel Bakery",
      "공산성 주변 관광 때 밤으로 만든 파이와 간식을 사는 빵집이에요. 밤은 시간대가 아니라 chestnut이에요.",
      "A bakery near Gongsanseong selling chestnut pastries. 밤 here means chestnut, not night.",
      "베이커리 밤마을 / 밤파이",
      "https://ak-d.tripcdn.com/images/1mi15224x90j5syf13F29_R_600_400_R5_Q90.jpg?proc=source%2Ftrip",
      "https://sa.trip.com/moments/detail/gongju-si-14762-131021011?locale=en-SA"
    ]
  },
  {
    "number": 18,
    "row": [
      "강릉 · 육쪽마늘빵",
      "팡파미유",
      "Pain Famille",
      "육쪽으로 갈라진 마늘빵을 사는 빵집이에요. 육쪽은 6개로 나뉜 모양을 설명해요.",
      "A bakery selling garlic bread cut into six sections. 육쪽 describes the six-part shape.",
      "팡파미유 / 육쪽마늘빵",
      "https://d12zq4w4guyljn.cloudfront.net/750_750_20250201055530_photo1_a18d806adde6.webp",
      "https://www.diningcode.com/profile.php?rid=405MdJ6WnRVX"
    ]
  },
  {
    "number": 19,
    "row": [
      "여수 · 쑥 디저트",
      "여수당",
      "Yeosudang",
      "이순신광장 관광 동선에서 쑥 디저트와 바게트버거 등을 찾는 가게예요. 메뉴는 현장에서 확인해요.",
      "A shop on the Yi Sun-sin Square route in Yeosu offering mugwort desserts and baguette burgers.",
      "여수당 / 쑥초코파이",
      "https://d12zq4w4guyljn.cloudfront.net/750_750_20250504055922_photo2_1a484ecf71c7.webp",
      "https://www.diningcode.com/profile.php?rid=72M6dhQG3MHB"
    ]
  },
  {
    "number": 21,
    "row": [
      "서울 성수 · 과일찹쌀떡",
      "한정선 성수",
      "Hanjungsun Seongsu",
      "성수에서 과일이 들어간 찹쌀떡을 사는 디저트 가게예요. 사진 속 상호와 주문·수령 안내를 구분해요.",
      "A dessert shop in Seongsu selling fruit-filled glutinous rice cakes. Check the shop name and order/pickup signs.",
      "韓貞仙 / HANJUNGSUN",
      "https://stat.ameba.jp/user_images/20240822/15/seoul-2021/89/ae/j/o1080140515477700756.jpg",
      "https://ameblo.jp/seoul-2021/entry-12864574094.html"
    ]
  }
];
