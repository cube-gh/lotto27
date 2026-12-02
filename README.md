# 통계로 추출하는 로또 6/45

동행복권 로또 6/45 역대 당첨번호 통계로 번호를 뽑아 보는 웹페이지입니다. 로또는 매번 무작위라 통계를 써도 당첨 확률은 같아요. 재미로만 써 주세요.

## 들어 있는 파일

| 파일 | 하는 일 |
|---|---|
| `index.html` | 페이지 본체 (제1~1252회 당첨번호 포함) |
| `extra.json` | 제1253회부터 새로 나온 당첨번호가 쌓이는 곳 (처음엔 `[]`) |
| `scripts/update-lotto.mjs` | 동행복권에서 새 회차를 받아 `extra.json`에 붙이는 프로그램 |
| `.github/workflows/update-lotto.yml` | 위 프로그램을 매주 일요일 오전 9시(한국 시간)에 자동으로 돌리는 설정 |

## 처음 한 번만 하면 되는 일

1. **저장소 만들기**: GitHub에서 `New repository` → 이름 입력 → **Public**(공개) 선택 → `Create repository`.
2. **파일 올리기**: 저장소 화면의 `Add file` → `Upload files`에서 이 폴더 안의 파일을 폴더째 끌어다 놓고 `Commit changes`.
   - `.github` 폴더는 점(.)으로 시작해서 컴퓨터에서 숨김 폴더로 보일 수 있어요. 꼭 같이 올려 주세요.
3. **웹페이지 켜기(GitHub Pages)**: `Settings` → `Pages` → Source를 `Deploy from a branch`, Branch를 `main` / `(root)`로 두고 `Save`.
   1~2분 뒤 `https://내아이디.github.io/저장소이름/` 주소가 생겨요.
4. **자동 반영 허락하기**: `Settings` → `Actions` → `General` → 맨 아래 `Workflow permissions`에서 **Read and write permissions**를 고르고 `Save`.
5. **한 번 시험해 보기**: `Actions` 탭 → 왼쪽 `로또 새 회차 반영` → `Run workflow`.
   초록 체크가 뜨면 성공이에요. 새 회차가 있으면 `extra.json`이 바뀌고, 페이지에도 몇 분 안에 반영돼요.

## 그다음부터는

매주 일요일 아침에 자동으로 돌아가요. 손댈 일은 없어요.

## 잘 안 될 때

- Actions가 빨간 X로 실패하고 "접속 차단일 수 있어요"라고 나오면, 동행복권이 GitHub 서버(해외)의 접속을 막은 경우예요. 이럴 땐 Claude에게 새 회차를 넣은 파일을 다시 만들어 달라고 하면 돼요.
- 60일 동안 저장소에 아무 변화가 없으면 GitHub가 예약 실행을 멈출 수 있어요. 그럴 땐 `Actions` 탭에서 다시 켜 주세요.
- 날씨 조건의 과거 날씨는 제1252회까지만 들어 있어요. 그 뒤 회차는 날씨 비교에서 빠져요.
