# 지점 검색·Google 리뷰 시안

실행:
```sh
/opt/homebrew/opt/node@22/bin/node --env-file=.env serve-signswipe-places.mjs
```

브라우저에서 http://localhost:3010/ 을 열면 본 앱입니다. 간판 뒷면 또는 저장·다시 보기 상세의 ‘실제 지점 찾기’를 누르세요. 파일 주소에서는 실제 검색이 되지 않습니다.

현재 별도 키 파일을 사용하는 경우 `node --env-file=.env.places serve-signswipe-places.mjs`로 실행합니다. 기존 가상 지점 시안은 `/signswipe-branch-review-concept.html`에서 별도로 유지됩니다.

## 실제 데이터 활성화

1. Google Cloud 프로젝트에서 Places API (New)를 활성화하고 Maps Platform 결제를 설정합니다. 이 작업은 사용자가 직접 진행합니다. 요청 필드·횟수에 따라 비용이 발생할 수 있습니다.
2. 서버 전용 API 키를 발급합니다. Places API (New)만 허용하고, 운영 시 고정 서버 IP 제한도 설정합니다. Google 로그인용 OAuth 클라이언트와 다른 키입니다.
3. Git에서 제외된 `.env`에 `GOOGLE_PLACES_API_KEY` 값을 추가합니다. 기존 Typecast 키는 지우지 마세요. 키를 HTML·JS나 커밋에 넣지 마세요.
4. 서버를 재시작하고 실제 검색창에서 `GS25 홍대`처럼 검색합니다.

## 현재 범위

- 지역·매장명 검색, Place ID에 따른 정확한 지점 상세
- Google 평점·평가 수·API가 제공하는 관련성 순 리뷰 최대 5개
- 작성자 링크, 리뷰 원문·번역 구분, Google Maps 출처 및 제공자 표시
- 외부 Google Maps 대중교통 길찾기 및 장소 상세 연결. 한국의 경로 제공을 보장하지 않습니다.
- 키는 서버에만 존재하며 Google 응답은 파일이나 DB에 저장하지 않습니다.
- 예시 SignSwipe 작성 후기는 실제 지점·Google 리뷰와 합치지 않습니다. 실제 지점에 SignSwipe 후기를 영구 등록하는 기능은 아직 없습니다.
- 로컬 테스트 전용 서버로, 다른 Origin과 Host를 차단하고 API 요청은 분당 20회로 제한합니다. 공개 배포 전 인증·사용자별 할당량·예산 알림·공개 약관/개인정보처리방침과 Google 출처 표시 정책을 검토해야 합니다. 이 요청 제한은 비용 상한이 아닙니다.

공식 문서:
- https://developers.google.com/maps/documentation/places/web-service/text-search
- https://developers.google.com/maps/documentation/places/web-service/place-details
- https://developers.google.com/maps/documentation/places/web-service/policies
- https://developers.google.com/maps/documentation/urls/get-started
