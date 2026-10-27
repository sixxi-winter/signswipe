# 간판 사진 한 장 분석

## 현재 구현

- 하단 중앙 `찍어서 찾기`: 촬영 / 사진 선택 → 미리보기 → 명시적으로 분석 → Gemini 결과.
- 한국어 기본 + 영어·간체·일본어·대만 번체·홍콩 번체. 분석은 선택한 언어로 응답.
- 기존 카드와 간판 이름이 정확히 일치하면 설명·단어·문장·기존 음성 상세 열기와 저장 제공. 카메라 저장은 스와이프 이력에 추가하지 않음.
- 불명확하거나 간판이 없으면 재촬영 안내. AI 결과는 검증된 지점 정보와 구분.
- AI 설명으로 새 학습 카드를 자동 생성하지 않음. 매칭되지 않은 결과는 이번 화면에서만 표시.
- 사진은 브라우저에서 긴 변 1600px 이하 JPEG로 재인코딩하여 EXIF 제거. 원본 선택 최대 12MB, 전송 base64 최대 4,000,000자.
- 앱 서버는 사진을 디스크·DB·요청 로그에 저장하지 않음. 사용자가 분석을 누르면 외부 Google Gemini로 전송. Google 측 데이터 처리 정책은 별도 적용.
- API 키는 Git에서 제외된 `.env.gemini`에 서버 전용으로 보관. HTML·앱 번들에 넣지 않음. 노출된 키는 교체 권장.
- 로컬 서버 전체에서 분당 6회 / 동시 2회 제한, Gemini 30초 제한. 클라이언트 취소는 결과 반영 중단이며 이미 Google에 전송된 요청의 과금 취소를 보장하지 않음.

## 실행

Node 22 이상에서 기존 서버 사용:

```sh
node --env-file=.env.places serve-signswipe-places.mjs
```

`.env.gemini`는 서버 모듈이 로드합니다. 값은 다음 이름으로 설정합니다(키를 문서에 붙여 넣지 마세요).

```text
GEMINI_API_KEY=<server secret>
GEMINI_MODEL=gemini-3.1-flash-lite
```

`http://localhost:3010/`에서 사용합니다. `file://` 직접 열기에서는 분석 서버에 연결하지 않습니다. Places 키가 없어도 서버의 사진 분석 엔드포인트는 별도로 사용할 수 있습니다.

## iOS

공식 `@capacitor/camera` 플러그인과 iOS 카메라·사진 사용 설명을 추가했습니다. 사진을 앨범에 자동 저장하지 않습니다.

```sh
SIGNSWIPE_PLACES_BASE_URL=http://127.0.0.1:3010 npm run ios:sync
```

현재는 기존 지점 API와 같은 서버 주소로 `/api/signs/analyze`를 호출합니다. 위 loopback은 Mac의 iOS 시뮬레이터 전용입니다. 실제 iPhone/외부 배포는 공인 HTTPS 백엔드 주소와 접근 제어·사용자별 제한을 설정한 뒤 다시 빌드해야 합니다. Supabase 배포나 외부 공개 서버는 이번에 생성하지 않았습니다.

시뮬레이터는 사진 선택을 사용하고, 실제 촬영·카메라 권한 거절·HEIC 사진은 실제 iPhone에서 확인해야 합니다.

## 검증

- `node --test scripts/test-scan.mjs scripts/test-qa-fixes.mjs`: 15/15 통과.
- 실제 GS25 예시 사진으로 Gemini 응답 성공, 브라우저의 선택 → 미리보기 → 분석 → 편의점 설명 → GS25 학습 카드 열기 성공.
- iOS 빌드·기존 iPhone 17 Pro 시뮬레이터 설치·새 중앙 카메라 탭 표시 확인.
- 네이티브 창은 스크린샷을 읽을 수 있으나 조작 도구에서 `noWindowsAvailable`이 반복되어 iOS 사진 선택부터 분석까지는 검증하지 못함. 새 시뮬레이터를 만들거나 사용자 데이터를 초기화하지 않음.
- Gemini 2.5 Flash는 이 계정의 실제 호출에서 신규 사용자 사용 불가 404. 3.8 Flash는 30초 초과. 3.1 Flash Lite로 실제 분석 성공을 확인하여 현재 설정.
- 원격 Gemini 오인식률·언어별 결과 품질·분당 한도·실기기·배포 환경은 전수검증 아님.

## 참고 문서

- [Gemini 이미지 분석](https://ai.google.dev/gemini-api/docs/image-understanding)
- [Gemini generateContent](https://ai.google.dev/api/generate-content)
- [Capacitor Camera](https://capacitorjs.com/docs/apis/camera)
