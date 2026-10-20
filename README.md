# 중간고사 프로젝트

## Google 계정 연결

내 정보에서 Google 계정을 연결하고 게스트 저장 간판을 계정으로 가져올 수 있습니다. 설정 방법은 [계정 설정 안내](ACCOUNT_SETUP.md)를 참고하세요. Apple 로그인은 추후 iOS 개발 시 연결할 예정이며 현재 앱에서는 제공하지 않습니다. 로컬 실행은 `node serve-signswipe.mjs`입니다.

이 저장소는 프로젝트의 개발 과정과 변경 이력을 기록합니다.

## Git 작업 흐름

작업 단위가 끝날 때마다 목적이 드러나는 메시지로 커밋합니다. 이후 포크하거나 브랜치를 만들어도 이 기준 커밋부터 변경 내역을 추적하고 보여줄 수 있습니다.

## Typecast 발음 재생

`signswipe-prototype.html`의 카드 뒷면 **Play pronunciation** 버튼은 Typecast의 한국어 **은경** 음성으로 현재 간판 단어를 재생합니다. 브라우저에 API 키를 넣지 않기 위해 `typecast-server.mjs`가 로컬 API 프록시 역할을 합니다.

1. Typecast API 키를 현재 터미널 세션에만 설정합니다. 키는 저장소나 HTML 파일에 저장하지 마세요.
2. Node.js 18 이상에서 서버를 시작합니다.

```bash
export TYPECAST_API_KEY="YOUR_TYPECAST_API_KEY"
node typecast-server.mjs
```

3. 서버를 실행한 상태에서 `signswipe-prototype.html`을 열고, 카드 뒷면의 발음 버튼을 누릅니다.

서버는 `ssfm-v30` 지원 음성 목록에서 이름이 **은경**인 음성을 찾아 캐시한 뒤, MP3로 반환합니다. Typecast attribution은 코드에 `source=api-page`, `generated_by=codex`로 고정되어 있습니다.
