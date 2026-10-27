# SignSwipe iOS 빌드

## 실행 결과 (2026-10-27)

- Capacitor 8.5.3 / Xcode 26.6, Simulator SDK 26.5
- iPhone 17 Pro / iOS 26.4에서 unsigned Debug 빌드 성공
- `com.signswipe.app` 설치 및 실행 성공, 앱 내부 비행기 인트로 화면 확인
- HTML이 참조한 JS 27개와 assets 전체를 앱에 포함. 미디어 100개 / 25,011,154 bytes
- `.env`, 서버 코드, API 비밀키는 빌드에 포함하지 않음. Supabase 공개 publishable key만 기존 설정대로 포함

## 웹앱 수정 후 재빌드·실행

```sh
export PATH="/opt/homebrew/opt/node@22/bin:$PATH"
npm run ios:sim
```

실행 중인 iPhone 시뮬레이터를 우선 사용합니다. 없으면 설치된 iPhone을 실행합니다.

Xcode에서 열기: `npm run ios:open`

웹 리소스만 동기화: `npm run ios:sync` (이후 네이티브 앱 재빌드·실행 필요)

빌드 산출물: `build-ios/Build/Products/Debug-iphonesimulator/App.app`
이는 **시뮬레이터용**이며 실제 아이폰에 설치하는 IPA가 아닙니다.

## 아직 완료하지 않은 네이티브 연결

현재 번들은 `capacitor://localhost`에서 실행됩니다. 2026-10-27 QA 수정에서 아래 연결을 추가했습니다. 브라우저 기능과 실제 아이폰 배포 준비 완료를 동일시하지 않습니다.

- Google 로그인: 공식 Browser/App 플러그인으로 시스템 브라우저 OAuth와 PKCE 앱 콜백을 구현. Google 로그인 화면 진입 확인. Supabase Authentication → URL Configuration → Redirect URLs에 `com.signswipe.app://auth/callback` 등록 필요. 사용자가 나중에 직접 로그인하기로 하여 인증 완료·복귀·저장 병합은 미검증.
- 길찾기·리뷰: CapacitorHttp로 명시적 백엔드 요청. `npm run ios:sim`은 시뮬레이터 전용 `http://127.0.0.1:3010`을 기본 사용하며, Mac에서 기존 지점 서버가 실행 중이어야 함. GS25 검색 결과·실제 지점·Google 리뷰를 시뮬레이터에서 확인. 실제 아이폰의 127.0.0.1은 Mac이 아니므로 배포에는 공개 HTTPS 백엔드가 필요. 비밀키는 서버에만 보관.
- 음성: 기존 녹음 파일은 포함. 녹음이 없는 항목은 기기 TTS 사용 가능 여부에 의존. `127.0.0.1:8787` Typecast 서버는 실제 아이폰에서는 Mac을 뜻하지 않음.
- 일부 간판 사진은 원격 URL이므로 네트워크 필요. 로컬 이미지·음성이 모두 165개 전체에 대한 오프라인 제공을 의미하지 않음.
- 실제 아이폰 설치는 Apple 계정·개발 서명·기기 신뢰 설정이 별도로 필요. App Store 배포 설정은 하지 않음.
- 알림은 아직 실제 예약하지 않음. 준비 중으로 명시하고 활성화 버튼을 비활성화해 성공 오표시 방지.
- 전 화면·전 언어 QA는 미완료. 수정·재검사 기록은 `qa/2026-10-27/RETEST.md` 참조.

## 설치형 지점 백엔드 설정

Mac에서 기존 서버 실행:

```sh
node --env-file=.env.places serve-signswipe-places.mjs
```

별도 HTTPS 서버가 준비된 경우:

```sh
SIGNSWIPE_PLACES_BASE_URL=https://YOUR-BACKEND.example npm run ios:sim
```

단독 `npm run ios:sync`는 기본 백엔드를 넣지 않습니다. 환경변수를 지정하지 않은 번들은 검색 시 준비 중 안내를 표시합니다. 원격 공개 서버를 이 작업에서 배포하지 않았습니다.

## 직접 Google 로그인 검증

1. Supabase Redirect URLs에 위 커스텀 콜백을 등록.
2. 시뮬레이터 앱 내 정보 → 계정 연결 → Google로 계속하기.
3. Google 로그인을 사용자가 직접 완료하고 앱으로 돌아오는지 확인.
4. 온보딩이 다시 나타나지 않는지, 게스트 저장이 보존되는지, 계정 연결 상태가 표시되는지 확인.
5. 취소 후 재시도, 앱 종료 상태에서 콜백, 로그아웃 회귀 검증도 필요.

콜백은 지정된 스킴·호스트·경로만 처리하며 코드 교환은 Supabase PKCE로 수행합니다. URL에 인증 토큰을 하드코딩하거나 로그로 남기지 않습니다.

패키지 설치 시 개발 의존성에 moderate 취약점 3건이 보고됨. `npm audit --omit=dev` 기준 런타임 취약점 0건. 배포 전 개발 도구 업데이트 검토 필요.
