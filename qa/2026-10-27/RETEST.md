# QA 수정 및 재검사

2026-10-27 / 대상: `REPORT.md` QA-01 ~ QA-08

## 절차

수정 전 시뮬레이터에서 지점 검색 오류와 잘린 하단 메뉴를 다시 확인하고 기존 QA 근거·소스를 대조했습니다. 이후 코드 수정 → iOS 동기화 → 시뮬레이터 빌드·교체 설치 → 같은 경로 재검사를 진행했습니다. 이전 QA 보고서는 당시 상태의 기록으로 유지합니다.

## 결과

| 항목 | 수정 | 재검사 및 판정 |
|---|---|---|
| QA-01 safe-area / 높이 | 자동 inset 대신 CSS safe-area 단일 처리, native viewport 높이, 고정 760px 최소 높이 제거, native 카드 덱 높이 대응 | 시뮬레이터 간판·검색·키보드·지점 상세·프로필에서 상단 중첩과 하단 탭 잘림 미재현. [수정 화면](retest/01-layout-discover.png), [키보드 검색](retest/02-native-search-results.png). 모든 회전·기기 크기의 완전한 검사는 미완료 |
| QA-02 설치형 지점 검색 | 상대 주소 대신 CapacitorHttp와 빌드 환경의 백엔드 주소 사용. 미설정 번들은 준비 중 안내 | 동일 검색어 `GS25 Hongdae`로 실제 결과 → GS25 홍대레드로드점 → 평점/Google 리뷰 표시 성공. [검색](retest/02-native-search-results.png), [상세](retest/03-native-branch-reviews.png). Mac 로컬 서버에 연결한 시뮬레이터 한정이며 실제 아이폰 배포 연결 완료가 아님 |
| QA-03 설치형 로그인 | Browser/App 플러그인, 시스템 브라우저 OAuth, 커스텀 URL 스킴, PKCE 콜백·취소 처리 추가 | 비활성 오류 제거 및 Google 로그인 화면 도달 확인. [진입](retest/06-native-login-enabled.png), [Google 화면](retest/07-native-google-login-page.png). 사용자가 나중에 직접 로그인하기로 답변. **인증 완료·콜백·계정 병합 미검증**. Supabase 허용 URL 등록 필요 |
| QA-04 알림 오표시 | 성공 토스트·고정 19시 표시 제거. 준비 중과 미예약 안내, 켜기 비활성화 | 웹 비활성 상태와 최종 설치 앱의 미예약 안내·준비 중·닫기 확인. [시트](retest/08-reminder-not-scheduled.png), [프로필](retest/04-profile-honest-state.png). 실제 알림 기능을 새로 구현한 것은 아님 |
| QA-05 개인정보 무응답 | 게스트 데이터·계정 동기화·Google 검색 전송 범위를 안내하는 닫기 가능한 다이얼로그 연결 | 웹과 시뮬레이터에서 열기·닫기 확인. [안내창](retest/05-privacy-open.png). 법률 검토나 계정 데이터 삭제 기능 구현을 의미하지 않음 |
| QA-06 원시 오류 | 오류 분류(연결 미설정/시간 초과/일반 실패)와 한국어+지원 5언어 문구. raw e.message 출력 제거 | 요청 성공 회귀 및 HTTP 오류·미설정·문구 존재 단위 테스트 통과. 실제 네이티브 네트워크 장애를 강제한 전체 5언어 화면 검사는 미완료 |
| QA-07 진행 바 | 고정 58% 바 제거, 실제 저장 수는 기존대로 유지 | 시뮬레이터 프로필에 진행 바 없음 확인. [프로필](retest/04-profile-honest-state.png) |
| QA-08 표현 일관성 | Save place → Save sign, 보관함/지점 검색 placeholder 언어별 제공 | 웹에서 5언어 전환과 placeholder 확인, 시뮬레이터 Save sign 확인. [간판](retest/01-layout-discover.png). 전체 165개 본문 번역이나 홍콩어 전체 말투를 임의로 재작성하지 않음 |

## 자동 테스트

`node --test scripts/test-qa-fixes.mjs` — **7/7 통과**

1. 웹은 기존 same-origin API 경로 유지.
2. HTTP 실패를 검색 결과로 취급하지 않음.
3. file/미설정 네이티브는 잘못된 상대 요청 대신 설정 오류로 분류.
4. 네이티브는 명시적 백엔드 주소와 타임아웃 사용, JSON 응답 처리.
5. 네이티브 HTTP 오류 차단.
6. 오류 3종의 한국어+5언어 문구 존재, raw 예외 노출 패턴 제거.
7. OAuth 콜백의 다른 스킴/호스트 무시, 정상 경로는 초기화 전 대기.

이는 단위 테스트이며 실제 로그인 성공을 대신하지 않습니다.

## 웹 5언어 회귀

| 언어 | 검색 예시 | 화면 |
|---|---|---|
| 영어 | GS25, 편의점, convenience store… | [보관함](retest/web-library-en.png) |
| 중국어 간체 | GS25, 편의점, 便利店… | [보관함](retest/web-library-zh-CN.png) |
| 일본어 | GS25, 편의점, コンビニ… | [보관함](retest/web-library-ja.png) |
| 대만 번체 | GS25, 편의점, 便利商店… | [보관함](retest/web-library-zh-TW.png) |
| 홍콩 번체 | GS25, 편의점, 便利店… | [보관함](retest/web-library-zh-HK.png) |

## 유지·제한 사항

- 기존 비행기 인트로의 애니메이션·문구 코드는 변경하지 않음. 부모 레이아웃은 safe-area 수정의 적용 대상.
- 기존 API 비밀키는 `.env.places` 서버에 유지. 앱에 포함하지 않음.
- 실제 아이폰은 Mac의 loopback 서버를 사용할 수 없음. HTTPS 백엔드 설정 필요.
- 새 알림·푸시 기능, 데이터 삭제, 전체 음성 교체, 모든 화면 전수 QA는 이번 수정에 포함하지 않음.
- 계정 자격증명 입력·외부 인증 설정 변경·프로덕션 배포·Git 커밋은 수행하지 않음.

종합: 로컬 시뮬레이터의 확인된 UI·검색 결함은 수정·재검사. 로그인 전체 흐름과 배포 환경은 조건부/미검증으로 남깁니다.

최종 변경(로그인 브라우저 취소 시 상태 복구 포함)을 다시 빌드·교체 설치했고 실행 성공을 확인했습니다. [최종 설치 화면](retest/09-final-installed.png). 커밋은 요청받지 않아 하지 않았습니다.
