# Google 계정 연결 설정

현재 앱은 Google 로그인만 제공합니다. Apple 로그인 UI와 실행 경로는 제거했으며, 아래 Apple 설정 항목은 추후 개발을 위한 참고입니다.

구현된 기능: OAuth PKCE 로그인과 복귀 처리, 게스트 간판의 계정 합치기, 계정별 저장 복원, 저장·되돌리기 동기화, 실패 시 기기 보관과 재시도, 로그아웃.

실제 로그인은 아래 외부 설정을 완료해야 사용할 수 있습니다. 설정 전 버튼은 비활성화되며 로그인 성공 상태를 만들지 않습니다.

## 1. Supabase

1. Supabase 프로젝트를 만들고 SQL Editor에서 `supabase/signswipe-auth.sql`을 한 번 실행합니다.
2. Project URL과 **publishable key**(또는 legacy anon key)를 `signswipe-auth-config.js`에 입력합니다. 이 두 값은 브라우저 공개용입니다. service_role/secret 키는 넣지 않습니다.
3. Authentication → URL Configuration의 Site URL에 배포 주소를 설정합니다.
4. Redirect URLs에 실제 앱 주소와 로컬 테스트 주소 `http://localhost:3000/signswipe-prototype.html`을 정확히 등록합니다. 로그인 시작과 복귀는 같은 브라우저·도메인을 사용해야 합니다.

로그인 전 저장은 기기에서 유지하고, 로그인 후 해당 계정으로 합칩니다. Supabase 익명 로그인 설정은 필요하지 않습니다. `saved_signs`는 RLS로 본인 행만 읽기·추가·삭제할 수 있습니다.

## 2. Google

Google Cloud에서 OAuth 동의 화면과 Web application 클라이언트를 생성합니다. Authorized redirect URI는 Supabase Google Provider 화면에 표시된 `https://<project-ref>.supabase.co/auth/v1/callback`입니다. 앱 웹 주소는 Authorized JavaScript origins에도 등록합니다. 테스트 상태라면 테스트 계정을 등록합니다.

Client ID와 Client Secret은 Supabase Authentication → Providers → Google에 저장하고 활성화합니다. 비밀값은 HTML이나 저장소에 넣지 않습니다.

## 3. Apple

Apple Developer에서 Sign in with Apple이 켜진 App ID와 연결된 Services ID를 준비합니다. Services ID의 웹 설정에 Supabase 콜백 도메인과 Return URL `https://<project-ref>.supabase.co/auth/v1/callback`을 등록합니다. Supabase Apple Provider에 Services ID와 Apple 서명키로 생성한 client secret을 설정합니다. Apple client secret은 만료 전에 갱신해야 합니다. 공개된 HTTPS 환경에서도 복귀까지 확인합니다.

Apple Developer 계정 및 제공자 설정은 소유자가 진행해야 하며, 앱 파일만으로 발급할 수 없습니다.

## 4. 실행

```bash
node serve-signswipe.mjs
```

`http://localhost:3000/signswipe-prototype.html`에서 열고 내 정보 → 계정 연결을 누릅니다. 파일 주소(`file://`)에서는 OAuth를 시작하지 않습니다. 음성을 쓰려면 기존 Typecast 서버도 별도로 실행합니다.

## 5. 실제 계정 검수

- 게스트로 간판 저장 → Google 로그인 → 기존 저장 유지 → 새로고침 후 복원.
- Apple 로그인 → 복귀 후 계정 표시 및 저장 복원.
- 로그아웃 → 계정 저장 목록이 게스트 화면에 노출되지 않음 → 같은 계정 재로그인 시 복원.
- 다른 계정에서 로그인했을 때 첫 계정 저장 목록이 섞이지 않음.
- 오프라인 저장·되돌리기 → 온라인 복구 또는 동기화 다시 시도 → 올바른 결과 유지.
- Supabase SQL Editor 또는 서로 다른 JWT로 RLS를 검증하여 타인의 행 접근이 차단되는지 확인.

현재 동기화 대상은 저장한 간판입니다. 간격 복습 일정은 아직 데이터 모델이 구현되지 않았으므로 계정 동기화 대상에 포함되지 않습니다. 서로 다른 Apple·Google 계정의 강제 통합이나 추가 제공자 연결은 자동 실행하지 않습니다.

## 공식 참고

- [Google 설정](https://supabase.com/docs/guides/auth/social-login/auth-google)
- [Apple 설정](https://supabase.com/docs/guides/auth/social-login/auth-apple)
- [OAuth 로그인](https://supabase.com/docs/reference/javascript/auth-signinwithoauth)
