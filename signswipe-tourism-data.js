// All 20 photos approved in the tourism review. External source links retained; reuse rights unverified.
const approvedTourismPhotoData = [
  [
    "서울 · 궁궐",
    "광화문",
    "Gwanghwamun",
    "광화문은 경복궁의 정문이에요. 전통 현판과 궁궐 입구를 알아봐요.",
    "The main gate of Gyeongbokgung Palace.",
    "光化門 현판 · 이름은 한자로 적혀 있어요.",
    "https://thumbnews.nateimg.co.kr/view610/news.nateimg.co.kr/orgImg/ee/2023/10/16/20231016134652462900.jpg",
    "https://news.nate.com/view/20231016n18176"
  ],
  [
    "서울 · 궁궐",
    "돈화문 / 창덕궁",
    "Donhwamun / Changdeokgung",
    "창덕궁의 정문을 가리키는 현판이에요. 입구 동선은 현장 안내를 확인해요.",
    "The historic main gate of Changdeokgung Palace.",
    "敦化門 현판 · 창덕궁 이름과 문 이름을 구분해요.",
    "https://www.heritage.go.kr/gung/gogung2/images/img_changdeok_story_bg_00_00.jpg",
    "https://www.heritage.go.kr/heri/gungDetail/gogungList.do?gungNum=2"
  ],
  [
    "서울 · 한옥마을",
    "북촌한옥마을",
    "Bukchon Hanok Village",
    "전통 한옥이 모여 있는 주거 지역이에요. 조용히 관람하고 현장의 방문 규칙을 지켜요.",
    "A residential neighborhood known for traditional Korean houses.",
    "북촌한옥마을 / Bukchon Hanok Village 이름판",
    "https://chronicle.lu/images/2023/Jul/20230729_Korea-2811-Seoul-Bukchon-Hanok-Village-600-450.jpg",
    "https://chronicle.lu/opinion/23046-destination-south-korea"
  ],
  [
    "서울 · 공예·기념품",
    "쌈지길",
    "Ssamziegil",
    "인사동에서 공예품과 기념품을 구경할 수 있는 복합 공간이에요.",
    "A craft and souvenir shopping complex in Insadong.",
    "벽면의 쌈지길 상호 · 노란 조형물",
    "https://ak-d.tripcdn.com/images/1i62d2224tictrfapDEEA_W_640_0_R5_Q80.jpg?proc=source%2Ftrip",
    "https://jp.trip.com/moments/detail/seoul-234-16175892/"
  ],
  [
    "서울 · 전통시장",
    "광장시장",
    "Gwangjang Market",
    "먹거리와 직물·의류 등을 파는 전통시장이에요. 시장 입구 이름을 알아봐요.",
    "A traditional market with food stalls, fabrics and clothing.",
    "광장시장 / Kwangjang Market 입구 표지",
    "https://d2mgzmtdeipcjp.cloudfront.net/files/good/2023/12/20/17030511388292.png",
    "https://www.waug.com/en/activities/135565"
  ],
  [
    "서울 · 전통시장",
    "남대문시장",
    "Namdaemun Market",
    "옷과 생활용품·기념품을 살 수 있는 큰 시장이에요. 입구 번호도 함께 확인해요.",
    "A large market for clothing, everyday goods and souvenirs.",
    "남대문시장 / Namdaemun Market 목재 표지",
    "https://img.etnews.com/news/article/2024/10/04/news-p.v1.20241004.27c4bfedabbb4f6d9e96602e98e10734_P1.png",
    "https://m.etnews.com/20241004000127"
  ],
  [
    "서울 · 전통시장",
    "통인시장",
    "Tongin Market",
    "서촌에서 반찬과 간식을 둘러볼 수 있는 전통시장이에요.",
    "A traditional market in Seochon with food and snack stalls.",
    "통인시장 입구 아치",
    "https://cf.creatrip.com/original/blog/2464/dyhcb6wqzosislouvnpg898f16ionmzc.png",
    "https://creatrip.com/en/blog/2464/Tongin-Market-Doshirak-Cafe"
  ],
  [
    "서울 · 전망대",
    "N서울타워",
    "N Seoul Tower",
    "남산에 있는 전망 명소예요. 탑 전체보다 입구의 N 로고와 이름을 기억해요.",
    "A landmark tower and observation attraction on Namsan.",
    "N / SEOUL TOWER 입구 로고",
    "https://d3hwaim9vs2gfj.cloudfront.net/15521-2631118893.jpg",
    "https://www.trazy.com/ko/spot/568/n-seoul-tower-n%EC%84%9C%EC%9A%B8%ED%83%80%EC%9B%8C-%EB%82%A8%EC%82%B0%ED%83%80%EC%9B%8C"
  ],
  [
    "서울 · 전시·디자인",
    "동대문디자인플라자",
    "Dongdaemun Design Plaza",
    "전시와 디자인 행사가 열리는 문화 공간이에요. ddp 로고를 알아봐요.",
    "A cultural venue for design exhibitions and events.",
    "ddp 로고 · 건물 전체가 아닌 이름판 중심",
    "https://www.konest.com/varimg/photogallery/Article_Photo/6909/big_299643.jpg",
    "https://www.konest.com/contents/spot_mise_detail.html?id=6925"
  ],
  [
    "서울 · 테마파크",
    "롯데월드 어드벤처",
    "Lotte World Adventure",
    "놀이기구와 공연을 즐기는 테마파크예요. 입구의 ADVENTURE 글자를 확인해요.",
    "A theme park with rides and entertainment.",
    "LOTTE WORLD ADVENTURE 입구 간판",
    "https://ak-d.tripcdn.com/images/1mi1l224x8tsg3u196E66.jpg?proc=source%2Ftrip",
    "https://www.trip.com/moments/detail/seoul-234-120017023/"
  ],
  [
    "서울 · 전망대",
    "서울스카이",
    "Seoul Sky",
    "롯데월드타워에 있는 전망대예요. 롯데월드 놀이공원 입구와 구분해요.",
    "The observation deck in Lotte World Tower—not the theme park entrance.",
    "SEOUL SKY 출입구 상단 이름",
    "https://mblogthumb-phinf.pstatic.net/MjAyNDA4MDVfMTIx/MDAxNzIyODQwMjgwOTk2.a27auTZBg176Q3yRdAHngsPf3VqXO-l5ORVwh5vl_Okg.UGRfhG7rebfdy0cQa6_Nzjq0GnGy9UwlClvs2jQ25OIg.JPEG/20240802-150024-002.jpg?type=w800",
    "https://blog.naver.com/pressinfo/223537353974"
  ],
  [
    "서울 · 박물관",
    "국립고궁박물관",
    "National Palace Museum of Korea",
    "조선 왕실의 문화와 유물을 살펴보는 박물관이에요. 국립중앙박물관과 다른 곳이에요.",
    "A museum of royal culture and artifacts, distinct from the National Museum of Korea.",
    "국립고궁박물관 / National Palace Museum of Korea 간판",
    "https://www.korea.kr/newsWeb/resources/attaches/2025.11/15/KakaoTalk_20251113_130837027_18.jpg",
    "https://korea.kr/news/reporterView.do?call_from=naver_news&newsId=148954766"
  ],
  [
    "부산 · 문화마을",
    "감천문화마을",
    "Gamcheon Culture Village",
    "언덕의 골목과 공공미술을 둘러보는 주거 지역이에요. 주민의 생활을 존중해요.",
    "A hillside residential neighborhood with public art and winding lanes.",
    "감천문화마을 / GAMCHEON Culture Village 입구",
    "https://media.traveler.es/photos/61376429f00fb1ba8d866c94/master/w_1600%2Cc_limit/190685.jpg",
    "https://www.traveler.es/viajes-urbanos/articulos/gamcheon-culture-village-corea-que-hacer-que-ver-donde-comprar/19544"
  ],
  [
    "부산 · 해안관광",
    "해운대 블루라인파크 미포정거장",
    "Haeundae Blueline Park · Mipo Station",
    "해변열차와 스카이캡슐을 이용하는 출발 지점 중 하나예요. 탑승 종류를 구분해요.",
    "A boarding station for the beach train and Sky Capsule.",
    "미포 / MIPO · HAEUNDAE BLUELINEPARK",
    "https://stat.ameba.jp/user_images/20250422/19/momoiro-usagi5555/b8/6b/j/o1080081015573123839.jpg",
    "https://ameblo.jp/momoiro-usagi5555/entry-12893652510.html"
  ],
  [
    "부산 · 수산시장",
    "자갈치시장",
    "Jagalchi Market",
    "생선과 해산물을 구경하거나 살 수 있는 수산시장이에요.",
    "A seafood market for browsing and buying fish and shellfish.",
    "여기가 자갈치시장 입니다 · 중앙 GATE",
    "https://cf.creatrip.com/original/blog/10912/p4segvqzwtx0n4xlccqr2se99vic2fcm.jpg",
    "https://creatrip.com/en/blog/10912"
  ],
  [
    "부산 · 전통시장",
    "국제시장",
    "Gukje Market",
    "생활용품과 의류·기념품 등을 파는 시장이에요. 이름만 보고 공항으로 오해하지 않아요.",
    "A traditional market for clothing, household goods and souvenirs.",
    "국제시장 / GUKJE MARKET 입구",
    "https://ak-d.tripcdn.com/images/1mi0b224x8ww64odv1BF1_R_600_400_R5_Q90.jpg?proc=source%2Ftrip",
    "https://tw.trip.com/moments/detail/busan-432-125232627/"
  ],
  [
    "전주 · 한옥마을",
    "전주한옥마을",
    "Jeonju Hanok Village",
    "전통 한옥 거리와 문화 공간을 둘러보는 관광 지역이에요.",
    "A district of traditional houses and cultural attractions in Jeonju.",
    "전주 한옥마을 / Jeonju Hanok Village 표지석",
    "https://images.tripadeal.com.au/cdn-cgi/image/format%3Dauto%2Cwidth%3D800/https%3A/cstad.s3.ap-southeast-2.amazonaws.com/4948-Japan%2BSth%2BKorea%2B-%2BHanok%2B%26%2BBeacon%2Bat%2BJeonju%2BHanok%2BVillage.jpg",
    "https://www.tripadeal.com.au/deals/5385-highlights-of-japan-and-south-korea"
  ],
  [
    "춘천 · 섬 관광",
    "남이섬",
    "Nami Island",
    "산책로와 문화 공간이 있는 섬 관광지예요. 남이섬 이름이 적힌 입구를 알아봐요.",
    "An island destination with walking paths and cultural spaces.",
    "입구 문 위 남이섬 이름판",
    "https://cf.creatrip.com/original/blog/13308/kop4mhzyqnabx9fdzigikm6ll9wnw2qc.jpeg",
    "https://creatrip.com/en/blog/13308"
  ],
  [
    "제주 · 전통시장",
    "제주동문시장",
    "Jeju Dongmun Market",
    "제주 먹거리와 지역 상품을 둘러보는 전통시장이에요. 입구 번호가 만남의 단서가 돼요.",
    "A traditional market for local food and goods in Jeju City.",
    "JEJU 동문시장 · Gate 8",
    "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/25/2b/2b/5a/caption.jpg?h=-1&s=1&w=1200",
    "https://www.tripadvisor.com/AttractionProductReview-g297885-d15830366-Sumokwon_park_Dongmun_night_market_experience-Jeju_Jeju_Island.html"
  ],
  [
    "제주 · 자연유산",
    "성산일출봉",
    "Seongsan Ilchulbong",
    "화산 지형과 바다 풍경을 만나는 자연 명소예요. 탐방로와 매표소 표지를 구분해요.",
    "A volcanic landmark with walking trails and coastal views.",
    "성산 일출봉 표지석 · 유네스코 표시",
    "https://oss.hanyouwang.com/pic/20240112/oss_1705022103_9649035400.jpg",
    "https://www.hanyouwang.com/topic/content-3125.html"
  ]
];
