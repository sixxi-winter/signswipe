# SignSwipe 설치형 iOS QA 보고서

검사일: 2026-10-27 / 기준 커밋: `8793bad` + 현재 설치형 빌드 환경

## 1. 결론

**출시 판정: 보류.** 설치·실행은 성공했지만 네이티브 로그인·지점 검색이 차단되고, 화면 잘림이 관찰되었습니다. 이 보고서는 **전 화면·전 버튼·전체 문장 QA 완료 선언이 아닙니다.** 지원 보조 언어 5종을 실제 앱에서 전환하며 주요 화면을 검사했고, 차단 때문에 완료하지 못한 항목은 아래에 명시했습니다.

앱 코드는 수정하지 않았습니다. QA 산출물과 테스트용 앱 내 상태만 생성했습니다. 실제 계정 연결·로그아웃·사용자 데이터 삭제·알림 권한 변경·API 키 변경은 하지 않았습니다.

## 2. 환경과 증거 신뢰도

- iPhone 17 Pro 시뮬레이터 / iOS 26.4 / Capacitor 설치형 `com.signswipe.app`.
- 앞선 빌드 단계에서 설치한 앱을 이번에 직접 조작. 이번 QA에서 재설치해 기존 상태를 지우지는 않음.
- 앱 내부 웹 리소스 방식(`capacitor://localhost`), Safari 웹 테스트 결과를 앱 결과로 대체하지 않음.
- 한국어는 항상 기본. 영어·중국어 간체·일본어·대만 번체·홍콩 번체를 실제 설정에서 선택.
- 현재 `signswipe-prototype.html`과 설치 원본 `ios/App/App/public/index.html` SHA-256 일치: `b0e5c1d8a8940a7403c97be6def6faafacb9d89f3ddc4f911b4aef23c33aa842`.
- `git diff --exit-code`로 주요 앱 HTML·지점·언어·인증 파일의 커밋 대비 변경 없음 확인. 이전부터 있던 음성 관련 미커밋 변경은 유지했으며 이번 QA에서 수정하지 않음.
- 화면은 실제 Simulator 창 캡처. 시뮬레이터 테두리·마우스 커서도 포함됨.
- 원시 캡처 56개. **파일명은 촬영 시도 이름이지 검증 성공을 뜻하지 않음.** 아래 링크한 증거를 우선 사용. `ios-search-ko`, `ios-search-ja`는 붙여넣기 도구가 의도한 문자열을 입력하지 못해 검색 판정에서 제외. `ios-en-visit`, `ios-ja-visit`, `ios-ja-account`도 중단된 조작 뒤 잘못된 화면이 촬영되어 증거에서 제외. 영어 지점 화면은 `ios-en-visit-verified`만 사용.

## 3. 중요도

- P1 높음: 핵심 기능 사용 불가 또는 주요 화면 조작 방해. 출시 전 해결.
- P2 중간: 사용자를 오도하거나 설정·오류 복구가 불완전. 출시 전 해결 권장.
- P3 낮음: 이해·일관성·문구 개선. 기능 차단과 별도 관리.

## 4. 발견 사항

### QA-01 · P1 · 상단 상태바 중첩 및 하단 내비게이션 잘림

**근거:** [온보딩 상단 중첩](screenshots/ios-en-onboard-category.png), [간판 화면 위치 변동](screenshots/ios-en-safe-area-shift.png), [일본어 간판 화면](screenshots/ios-ja-discover.png), [영어 보관함](screenshots/ios-en-library.png).

**상황·재현:** 온보딩 완료 → 간판 찾기, 또는 언어 변경·텍스트 입력 후 화면 복귀. 한 상태에서는 로고·진행 표시가 기기 시간/노치와 겹치고, 다른 상태에서는 상단 여백이 생기면서 하단 탭이 화면 아래로 밀립니다. 탭 아이콘만 보이고 보조 언어 라벨이 잘리는 화면도 있습니다. 화면 위치는 상태 전환 중 달라져 모든 시점에 같은 잘림이 있는 것은 아닙니다.

**영향:** 사용자가 하단 메뉴의 역할을 읽기 어렵고 터치 영역이 기기 가장자리에 걸립니다. 번역 품질과 무관한 레이아웃 문제입니다.

**수정 대상·방향:** `capacitor.config.json`의 iOS inset 설정, `signswipe-prototype.html`의 `.phone/.app/.screen/.bottom-tabs/.onboarding` 높이 및 safe-area 처리. WKWebView inset과 CSS safe-area 중복/누락을 함께 확인하고 `100dvh`, 내부 스크롤, 키보드 표시·해제 시 크기 변화를 테스트할 것. 단순히 모든 화면에 상단 padding을 추가하는 방식은 피할 것.

**재검증:** 최초 실행·온보딩 3단계·언어 5종·검색 키보드 표시/해제·회전·재실행에서 상하단 메뉴 전체가 보여야 함.

### QA-02 · P1 · 설치형 앱에서 지점 검색 불가

**근거:** [중국어 간체 검색 실패](screenshots/ios-zh-CN-places-error.png), [영어 지점 화면 검증본](screenshots/ios-en-visit-verified.png).

**상황·재현:** 하단 길찾기·리뷰 → `GS25 Hongdae` 입력 → Return으로 검색. 검색 결과 대신 `The string did not match the expected pattern.` 표시. 결과 선택·실제 지점 리뷰·외부 길찾기까지 진행 불가.

**원인 근거:** `signswipe-places.js`가 `/api/places/search` 상대 주소를 사용. 설치형 번들의 `capacitor://localhost`에는 기존 Node API 서버가 없습니다. 구체적인 예외 발생 지점은 네트워크 디버거로 추가 확인해야 하므로 메시지 하나만으로 단정하지 않음.

**수정 대상·방향:** 지점 API 주소 구성과 HTTPS 백엔드, 허용 Origin. 앱에서 접근 가능한 서버로 분리하고 타임아웃·오프라인·서버 오류를 분류할 것. Google 비밀키를 앱 번들에 포함하지 말 것.

**재검증:** 5개 언어에서 검색 → 결과 → 다른 지점 → 리뷰 → 검색 결과 복귀 → 외부 지도 이동 후 앱 복귀까지 통과해야 함.

### QA-03 · P1 · 설치형 Google 로그인 비활성

**근거:** [영어 계정 연결](screenshots/ios-en-account-blocked.png), [홍콩어 계정 연결](screenshots/ios-zh-HK-account.png).

**상황·재현:** 내 정보 → 계정 연결. Google 버튼이 비활성이고 “로그인은 웹 주소로 앱을 열어야 사용할 수 있어요.” 안내가 표시됨. 앱을 설치한 사용자가 앱 내부에서 계정을 연결할 수 없음.

**원인 근거:** `signswipe-auth.js`는 HTTP(S) 프로토콜만 허용하며 현재 설치형은 Capacitor 스킴입니다. 기존 웹 인증 성공과 별개의 네이티브 통합 미완료 사항입니다.

**수정 대상·방향:** 인증 진입·시스템 브라우저 OAuth·앱 딥링크 콜백·Supabase 허용 URL. WebView에서 Google 화면을 억지로 여는 대신 네이티브에 적합한 인증 흐름 구성. 게스트 저장 유지와 로그인 후 병합/온보딩 생략을 회귀 검사할 것.

### QA-04 · P2 · 알림을 예약하지 않고 “켰어요” 표시

**근거:** [홍콩어 알림 시트](screenshots/ios-zh-HK-reminder.png), [설정 완료 표시](screenshots/ios-zh-HK-reminder-enabled.png).

**상황·재현:** 내 정보 → 다시 보기 알림 → 나중에: 시트 닫힘. 다시 열기 → 알림 켜기: “매일 오후 7시”와 완료 토스트 표시. 실제 iOS 권한 요청/알림 예약 여부는 확인되지 않음.

**코드 근거:** `#allow-reminders` 처리에는 시트 닫기·문자열 변경·토스트만 있고, 현재 iOS 프로젝트에는 알림 플러그인이나 네이티브 예약 구현이 없음. 따라서 실제 알림 활성화로 볼 수 없음. 오후 7시까지 기다려 수신 검증한 것은 아님.

**수정 대상·방향:** 알림 설정과 상태 저장. 권한·예약 성공 후에만 켜짐을 표시하고, 실패·거부 상태와 끄기/시간 변경을 제공. 구현 전이라면 비활성 또는 준비 중 안내로 바꿀 것. “시간은 나중에 바꿀 수 있어요”는 실제 시간 변경 UI가 생긴 뒤 사용할 것.

### QA-05 · P2 · 개인정보와 데이터 버튼 무응답

**근거:** [누르기 전 프로필](screenshots/ios-en-profile.png), [누른 후 동일 화면](screenshots/ios-en-privacy-noop.png).

**상황·재현:** 내 정보 → 개인정보와 데이터. 새 화면·시트·안내가 나타나지 않음. 해당 설정 행에 연결된 동작도 소스에서 발견하지 못함.

**수정 대상·방향:** 개인정보 행 이벤트와 데이터 관리 화면. 기기 저장·계정 동기화 범위 및 개인정보 안내로 연결하고, 미구현이면 눌러도 되는 행처럼 보이지 않게 할 것. 법률 적합성 검토를 수행한 것은 아님.

### QA-06 · P2 · 오류 메시지가 현지화되지 않은 기술 문구

**근거:** [간체 선택 중 영어 예외](screenshots/ios-zh-CN-places-error.png), [대만 번체 화면에 남은 예외](screenshots/ios-zh-TW-visit.png), [홍콩 번체 화면에 남은 예외](screenshots/ios-zh-HK-visit.png).

**상황:** 한국어+선택 언어가 표시되는 화면에서 지점 검색 실패 메시지만 영어 예외로 노출. 언어를 변경해도 기존 상태 문자열이 그대로 남음.

**수정 대상·방향:** `signswipe-places.js`의 오류 처리·상태 갱신. 원시 `e.message`를 사용자에게 그대로 보여주지 말고 오류 유형을 키로 보관해 언어 변경 시 다시 표시. 아래처럼 원인을 이해하고 다음 행동을 선택할 수 있는 문구 사용.

| 기본/보조 언어 | 권장 문구 예시 |
|---|---|
| 한국어 | 지점 정보를 불러오지 못했어요. 잠시 후 다시 시도해 주세요. |
| 영어 | We couldn’t load the branches. Please try again shortly. |
| 간체 | 暂时无法加载门店信息，请稍后重试。 |
| 일본어 | 店舗情報を読み込めませんでした。しばらくしてからもう一度お試しください。 |
| 대만 번체 | 暫時無法載入門市資訊，請稍後再試。 |
| 홍콩 번체 | 暫時載入唔到分店資料，請稍後再試。 |

이는 수정 제안이며 실제 앱 문구를 변경하지 않았습니다. 배포 전 각 지역 원어민 검수 권장.

### QA-07 · P3 · 저장 0개인데 진행 바는 약 58%

**근거:** [영어 프로필](screenshots/ios-en-profile.png), [일본어 프로필](screenshots/ios-ja-profile.png), [대만 번체 프로필](screenshots/ios-zh-TW-profile.png).

**상황:** 신규 게스트의 저장 간판은 0개인데 바는 절반 이상 채워져 있음. 무엇을 기준으로 진행했는지 설명이 없음.

**코드 근거:** `.progress-bar span` 폭이 `58%`로 고정되어 있음.

**수정 대상·방향:** 프로필 진행 바와 접근성 설명. 목표·완료 정의를 정해 실제 수치와 연동하거나, 진행률이 없는 제품이라면 제거. 개수 표시를 다른 화면에 새로 추가하자는 제안은 아님.

### QA-08 · P3 · 저장 대상·검색 예시·안내 말투 정리 필요

**근거:** [영어 간판 찾기](screenshots/ios-en-discover.png), [간체 보관함](screenshots/ios-zh-CN-library-empty.png), [홍콩어 방문](screenshots/ios-zh-HK-visit.png), [대만 번체 프로필](screenshots/ios-zh-TW-profile.png).

**상황·설명:** 저장은 브랜드 간판을 보관하지만 영어 버튼은 `Save place`여서 방문할 특정 지점을 저장하는 것으로 오해할 수 있음. 다른 언어에서도 검색 placeholder는 `GS25, 편의점, pharmacy…`로 고정. 홍콩어는 일부 설명에 구어체를 쓰고 설정·계정에서는 문어체를 쓰는데, 틀린 번역이라기보다는 톤 통일이 필요한 부분.

**수정 대상·방향:** 버튼명, 검색 placeholder, 언어별 스타일 가이드. 영어는 `Save sign`으로 대상 명확화. 검색 예시는 언어별로 간체 `便利店` / 일본어 `コンビニ` / 대만 `便利商店` / 홍콩 `便利店` 등 실제 검색 색인에 맞춰 제공. 홍콩어는 표준 문어체 또는 친근한 광둥어 중 톤을 정하고 지역 어휘를 일관되게 사용할 것.

**추가 개선 제안(결함과 구분):** 대만의 `按照自己的步調準備旅行。`는 의미는 통하지만 추상적입니다. 여행 준비 화면이라면 `用自己的步調，認識旅途會用到的招牌。`처럼 앱의 행동에 연결할 수 있습니다. 영어 `Your travel learning, your pace.`도 `Get to know Korea, one sign at a time.`처럼 구체화 가능. 간판 학습의 정체성·길이는 제품 판단 후 확정할 것.

## 5. 언어별 검증 현황

한국어 주 문구는 각 언어 화면에서 함께 확인. 아래는 실제 캡처가 있는 대표 화면입니다. 전체 165개를 5언어로 직접 넘기며 전수 촬영한 것은 아닙니다.

| 언어 | 설정·프로필 | 간판·상세 | 보관함 | 지점·오류 |
|---|---|---|---|---|
| 영어 | [프로필](screenshots/ios-en-profile.png) | [간판](screenshots/ios-en-discover.png), [상세](screenshots/ios-en-detail-top.png) | [저장 목록](screenshots/ios-en-saved-list.png), [상세](screenshots/ios-en-saved-detail.png) | [오류](screenshots/ios-en-visit-verified.png) |
| 중국어 간체 | [설정](screenshots/ios-zh-CN-language.png), [프로필](screenshots/ios-zh-CN-profile.png) | [간판](screenshots/ios-zh-CN-discover.png), [상세](screenshots/ios-zh-CN-detail.png) | [전체 빈 상태](screenshots/ios-zh-CN-library-empty.png), [저장 빈 상태](screenshots/ios-zh-CN-saved-empty.png) | [검색 요청 실패](screenshots/ios-zh-CN-places-error.png) |
| 일본어 | [설정](screenshots/ios-ja-language.png), [프로필](screenshots/ios-ja-profile.png) | [간판](screenshots/ios-ja-discover.png), [상세](screenshots/ios-ja-detail.png) | [이력](screenshots/ios-ja-library-all.png), [상세](screenshots/ios-ja-library-detail.png) | 설치형 검색 차단으로 결과/리뷰 미검증 |
| 대만 번체 | [설정](screenshots/ios-zh-TW-language.png), [프로필](screenshots/ios-zh-TW-profile.png) | [간판](screenshots/ios-zh-TW-discover.png), [상세](screenshots/ios-zh-TW-detail.png) | [목록](screenshots/ios-zh-TW-library.png) | [언어 변경 후 남은 오류](screenshots/ios-zh-TW-visit.png) |
| 홍콩 번체 | [설정](screenshots/ios-zh-HK-language.png), [프로필](screenshots/ios-zh-HK-profile.png) | [간판](screenshots/ios-zh-HK-discover.png), [상세](screenshots/ios-zh-HK-detail.png) | [목록](screenshots/ios-zh-HK-library.png) | [언어 변경 후 남은 오류](screenshots/ios-zh-HK-visit.png) |

**보조 소스 검사:** 간판 165개 / ID 고유값 165개. 의미·설명·단서의 4개 비영어 보조 언어 번역 등록 누락 0개, 문구 그룹 168개. 이는 문자열 존재 검사이며 정확성·원어민 자연스러움·렌더링 통과 판정이 아님.

**혼용 의심 재검토:** 진행 중 언급한 간체/번체 혼용은 화면 글꼴에서의 판독과 사전 데이터 재확인만으로 실제 결함을 확정하지 못했습니다. 이번 확정 결함 목록에서 제외했습니다. 오류에 남는 영어는 QA-06으로 별도 확정.

## 6. 버튼·동선 결과

| 항목 | 판정 | 확인 범위 |
|---|---|---|
| 온보딩 카테고리 → 계속 → 언어 → 완료 | 부분 통과 | 현재 기기는 2단계에서 시작. 첫 단계의 처음부터 진입/건너뛰기 회귀는 이번 실행에서 미완료 |
| 언어 5개 선택·완료 | 통과 | 선택 후 프로필·주요 화면 보조 문구 변경. 레이아웃 문제 별도 |
| 하단 4개 탭 | 부분 통과 | 화면 전환 성공. 잘림으로 접근성 문제 QA-01 |
| 정보 i / 카드 의미 보기 | 통과 | 상세 화면으로 전환. 카드 아래 숨은 항목은 별도 |
| 저장 버튼 | 통과 | GS25 저장 후 저장 필터에 등장: [근거](screenshots/ios-en-saved-list.png) |
| 넘기기 버튼 | 통과 | 버스·택시는 전체 이력에 등장하고 저장에는 없음: [근거](screenshots/ios-ja-library-all.png) |
| 되돌리기 버튼 | 부분 통과 | 버튼 조작 및 이전 상태 복귀 화면 촬영. 반복 스와이프·중복/순서 조합 전수 검증 아님 |
| 실제 좌·우 터치 스와이프 | 미완료 | 버튼 대체 동작과 동일시하지 않음. 드래그 제어가 안정적이지 않아 임계값·속도·화면 경계 판정 미확정 |
| 보관함 전체 / 저장 | 통과 | 같은 목록의 범위가 달라짐. 아직 안 넘긴 항목을 목록에서 발견하지 않음(테스트한 표본 범위) |
| 검색 입력 / 검색 지우기 | 부분 통과 | GS25 일치 및 pharmacy 무결과, 지우기 복구: [일치](screenshots/ios-en-search-match.png), [무결과](screenshots/ios-en-search-no-results.png). 한국어·중국어·일본어 검색 문자열의 네이티브 입력 자동화는 미완료 |
| 검색 결과 1초 이내 | 미검증 | 육안으로 결과 갱신은 확인했으나 정확한 성능 계측 없음 |
| 보관함 항목 상세 / 닫기 | 통과 | 외부 우상단 닫기와 목록 복귀 확인 |
| 상세 내부 스크롤·하단 단어/문장·음성 버튼 | 차단/미검증 | 스크롤/드래그 시도 후 하단 접근이 안정적이지 않음. 자동화 입력 한계와 실제 앱 결함을 분리하지 못해 스크롤 불가로 확정하지 않음 |
| 발음·단어·문장 오디오 실청취 | 미검증 | 버튼을 전부 누르거나 실제 음성을 듣고 판정하지 못함. 기존 음성 서버 제한과 별개 |
| 지점 검색 | 실패 | 네이티브 오류 QA-02 |
| 지점 결과·리뷰·뒤로·외부 길찾기 | 차단 | 검색이 실패해 미도달. 웹에서의 과거 통과를 가져오지 않음 |
| Google Maps Terms / Privacy 외부 링크 | 미검증 | 화면 노출만 확인, 목적지·외부 브라우저 복귀 검사 미완료 |
| 계정 연결 / 닫기 | 통과 | 시트 열고 닫기 가능 |
| Google로 계속하기 | 차단 | 비활성 상태, QA-03. 실제 로그인·동기화 미검증 |
| 알림 시트 / 나중에 / 알림 켜기 | UI 동작 통과·기능 실패 | 시트와 완료 표시만 동작, 실제 예약 없음 QA-04 |
| 개인정보와 데이터 | 실패 | 무응답 QA-05 |
| 저장 데이터 삭제 | 미실행 | 파괴적 삭제 확인 없이 실행하지 않음. 최초 삭제 진입 화면도 하단 잘림으로 안정적으로 검증하지 못함 |
| 로그아웃·오류 재시도·로그인 후 병합 | 차단 | 로그인 선행 단계 미완료 |

## 7. 남은 검증 및 재진행 조건

1. QA-01 safe-area/키보드 레이아웃과 설치형 서비스 연결을 수정한 빌드에서 재검사.
2. 최초 상태 온보딩 전체, 선택 카테고리 혼합 순서, 뒤로/건너뛰기, 재실행 시 온보딩 생략·언어/저장/기록 유지.
3. 실제 터치 스와이프 양방향·임계값·취소·되돌리기 반복.
4. 단어·문장·발음의 전 버튼, 재생/중지·연속 탭·화면 이동 시 중지·기기 음성 폴백을 실제 청취.
5. 165개 × 5개 언어의 콘텐츠 표시·문장 자연스러움 전수 검수. 현재 번역 등록 검사로 대체 불가.
6. 모든 검색 언어와 성능 1초 요구를 기기 계측. 네트워크 끊김·오프라인·원격 이미지 실패·접근성 글자 확대 검사.
7. 인증·리뷰·외부 지도·권한·삭제는 테스트 계정 및 삭제 가능한 데이터 범위를 확정한 후 진행.

**최종 상태:** 중요 차단 사항을 재현한 설치형 1차 QA 결과. “모든 화면·모든 버튼·모든 문장 검수 완료”로 승인하지 않음.
