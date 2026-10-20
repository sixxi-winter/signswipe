# 중간고사 프로젝트

## Google 계정 연결

내 정보에서 Google 계정을 연결하고 게스트 저장 간판을 계정으로 가져올 수 있습니다. 설정 방법은 [계정 설정 안내](ACCOUNT_SETUP.md)를 참고하세요. Apple 로그인은 추후 iOS 개발 시 연결할 예정이며 현재 앱에서는 제공하지 않습니다. 로컬 실행은 `node serve-signswipe.mjs`입니다.

이 저장소는 프로젝트의 개발 과정과 변경 이력을 기록합니다.

## Git 작업 흐름

작업 단위가 끝날 때마다 목적이 드러나는 메시지로 커밋합니다. 이후 포크하거나 브랜치를 만들어도 이 기준 커밋부터 변경 내역을 추적하고 보여줄 수 있습니다.

## Typecast 발음 재생

간판의 발음 듣기와 단어·문장 행을 누르면 한국어 음성을 재생합니다. 다른 항목을 누르면 이전 재생은 멈춥니다. 미리 만든 은경 MP3를 우선 재생하고, 파일이 없는 표현은 실행 중인 음성 서버에서 생성한 뒤 디스크에 보관합니다. 은경 파일과 음성 서버가 모두 없을 때는 기기 한국어 음성을 사용하며 재생 중임을 별도로 표시합니다.

Git에서 제외한 `.env`에 `TYPECAST_API_KEY`를 설정했다면 다음 명령으로 음성 서버를 실행합니다.

```bash
node --env-file=.env typecast-server.mjs
```

음성 서버 실행 후 샘플 10개 또는 전체 음성을 미리 만들 수 있습니다. 생성은 Typecast API 크레딧을 사용하며, 이미 생성된 문장은 재사용합니다.

```bash
node generate-signswipe-audio.mjs --list --limit=10
node generate-signswipe-audio.mjs --limit=10
# 전체 생성은 크레딧과 샘플 발음을 확인한 뒤 실행
node generate-signswipe-audio.mjs --all
```

파일은 `assets/audio/`에, 한국어별 파일 경로는 `signswipe-audio-files.js`에 저장됩니다. 현재 대표 10개 파일을 포함합니다.

`signswipe-prototype.html`의 카드 뒷면 **Play pronunciation** 버튼은 Typecast의 한국어 **은경** 음성으로 현재 간판 단어를 재생합니다. 브라우저에 API 키를 넣지 않기 위해 `typecast-server.mjs`가 로컬 API 프록시 역할을 합니다.

1. Typecast API 키를 현재 터미널 세션에만 설정합니다. 키는 저장소나 HTML 파일에 저장하지 마세요.
2. Node.js 18 이상에서 서버를 시작합니다.

```bash
export TYPECAST_API_KEY="YOUR_TYPECAST_API_KEY"
node typecast-server.mjs
```

3. 서버를 실행한 상태에서 `signswipe-prototype.html`을 열고, 카드 뒷면의 발음 버튼을 누릅니다.

서버는 `ssfm-v30` 지원 음성 목록에서 이름이 **은경**인 음성을 찾아 캐시한 뒤, MP3로 반환합니다. Typecast attribution은 코드에 `source=api-page`, `generated_by=codex`로 고정되어 있습니다.
