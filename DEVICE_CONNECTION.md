# 실제 아이폰 테스트 서버 연결

현재는 배포 서비스가 아닌 Cloudflare Quick Tunnel 기반의 임시 테스트 연결입니다. 기기에 포함된 테스트 접속 토큰은 Google/Gemini API 키가 아닙니다. 토큰은 앱을 분석하면 추출할 수 있으므로 운영용 사용자 인증을 대체하지 않습니다.

## 보안 범위

- 외부 공개 대상: `/api/places/status`, `/api/places/search`, `/api/places/details`, `/api/signs/analyze`만.
- HTML·이미지·서버 소스·환경 파일은 게이트웨이에서 제공하지 않습니다.
- 무작위 256비트 토큰을 HTTP 헤더로 확인하며 URL에 넣지 않습니다. 토큰은 Git에서 제외한 `.env.device`에 저장.
- 토큰 유효 시간 8시간, 전체 최대 120요청, 동시 2요청. 기존 분석 분당 6회·지점 분당 20회 제한도 유지.
- 브라우저 Origin 요청은 차단. iOS의 네이티브 HTTP 클라이언트 전용.
- Google/Gemini API 키는 Mac의 기존 서버에만 존재. 사진 요청은 Cloudflare 터널을 거쳐 Google Gemini로 전달됩니다. Mac 서버는 사진을 파일/DB에 저장하지 않습니다.
- HTTPS 인증서 검증을 끄거나 iOS ATS의 전역 HTTP 예외를 추가하지 않았습니다.

## 사용·종료

Mac이 켜져 있고 기존 로컬 API 서버와 아래 연결 프로세스가 실행 중이어야 합니다.

```sh
node --env-file=.env.places serve-signswipe-places.mjs
node scripts/start-device-api.mjs
```

두 번째 명령은 토큰과 URL을 새로 생성하고 `.env.device`를 갱신합니다. 종료하려면 해당 명령을 실행한 터미널에서 Ctrl+C. 연결을 종료하면 아이폰의 온라인 기능은 동작하지 않습니다. 토큰은 만료 후 다시 시작해야 하며 주소·토큰이 바뀌면 앱 재빌드·설치가 필요합니다. 공개 운영 환경에는 고정 HTTPS 백엔드와 실제 사용자 인증·사용자별 할당량이 필요합니다.

아이폰용 웹 패키지 생성:

```sh
SIGNSWIPE_DEVICE_CONFIG=1 npm run ios:sync
```

이 옵션을 생략한 시뮬레이터/기본 빌드에는 접속 토큰을 넣지 않습니다. `.env.device`와 생성된 네이티브 런타임 번들은 Git 커밋하거나 공유하지 마세요.

## 검증

- 게이트웨이·사진 분석·기존 회귀 테스트 총 21건 통과.
- 공개 HTTPS API: 토큰 없음 401, 환경 파일 404, 인증 후 서버 상태 200, 실제 지점 검색 200/8개 결과 확인.
- 같은 HTTPS 경로로 GS25 예시 사진을 분석하여 200 / identified / 편의점 결과 확인.
- 실제 아이폰용 앱의 공개 JS·HTML 33개 검사에서 Google Places·Gemini API 키 포함 없음.
- 실제 아이폰 전체 버튼·촬영 검증과 외부 API 경로 검증은 구분해야 합니다.

[Cloudflare Quick Tunnels 공식 문서](https://developers.cloudflare.com/tunnel/get-started/quick-tunnels/)
