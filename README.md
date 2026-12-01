# 춘스토리 퀴즈

한국사 실시간 퀴즈 게임 (GitHub Pages + Firebase Realtime Database)

- 학생 참가: https://chunyge.github.io/chunstory-quiz/play.html
- 선생님 진행: https://chunyge.github.io/chunstory-quiz/host.html

## 사용 방법
1. 선생님은 `host.html`을 열어 문제를 확인·수정하고 **방 만들기**를 누릅니다.
2. 학생은 폰으로 `play.html`에 들어와 PIN과 별명을 입력합니다.
3. **시작하기** → 문제마다 20초, 빨리 맞힐수록 높은 점수(500~1000점).

## 문제 고치기
host.html 첫 화면에서 한 줄에 한 문제씩 적습니다.

```
문제 | 보기1 | 보기2 | 보기3 | 보기4 | 정답번호
```

고친 문제는 그 컴퓨터의 브라우저에 저장됩니다.

## 한반도 땅따먹기 (학급별 게임판)
- 주소: https://chunyge.github.io/chunstory-quiz/land/

1. 학급을 만들면(쉼표로 여러 개) 학급마다 게임판이 따로 생기고, 다섯 나라의 기본 땅에 돌이 놓인 채 시작합니다.
2. 학급을 누르면 그 학급 판이 열립니다. 판은 저장되어 다음 시간에 이어서 할 수 있습니다.
3. 오른쪽에서 나라를 고르고 지도의 땅을 누르면 돌이 놓입니다(다른 나라 땅이면 빼앗기, 같은 나라 돌을 다시 누르면 빼기, 지우개·되돌리기 가능).
4. 라운드마다 제목, 공격(국가·지역), 방어(국가·지역)를 기록하면 PPT 표처럼 보여 줍니다.
5. 지도는 `tools/make_basemap.py`가 그린 일러스트 지도(`land/basemap.js`)입니다. 땅 위치는 생성기의 `SP`(경위도)에서 고치고 `python3 tools/make_basemap.py land/basemap.js`로 다시 만듭니다. 나라별 기본 땅·능력·색은 `land/land.js`의 `TEAMS`에서 고칩니다.

## 보안 규칙
Firebase 테스트 모드는 2026-12-27에 끝납니다. 그 전에 Firebase 콘솔 → Realtime Database → 규칙에
`database.rules.json` 내용을 붙여 넣고 게시하세요. (rooms 아래 4자리 PIN 방, landboard 아래 학급 판 4자리 PIN 방만 쓸 수 있게 제한)
