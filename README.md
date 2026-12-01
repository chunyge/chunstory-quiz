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

## 땅따먹기 (모둠전)
- 학생 참가: https://chunyge.github.io/chunstory-quiz/land/play.html
- 선생님 진행: https://chunyge.github.io/chunstory-quiz/land/host.html

1. 학생은 PIN·별명을 넣고 다섯 나라(고구려·백제·신라·고려·조선) 중 우리 모둠 나라를 골라 들어옵니다.
2. 문제마다 빨리 맞힐수록 높은 점수(500~1000점). 나라 점수는 모둠원 **평균**이라 인원 차이가 있어도 공평합니다.
3. 문제가 끝나면 그 판 1등(설정에 따라 2·3등까지) 나라가 지도에서 땅을 한 칸씩 고르고, 선생님이 지도에서 그 칸을 누릅니다.
4. 빈 땅이 있으면 빈 땅만, 빈 땅이 없으면 다른 나라 땅을 빼앗습니다.
5. 땅이 가장 많은 나라가 승리(같으면 누적 점수).

문제 형식은 퀴즈와 같습니다. 고친 문제는 그 컴퓨터 브라우저에 따로(landQuizText) 저장됩니다.

## 보안 규칙
Firebase 테스트 모드는 2026-12-27에 끝납니다. 그 전에 Firebase 콘솔 → Realtime Database → 규칙에
`database.rules.json` 내용을 붙여 넣고 게시하세요. (rooms·land 아래 4자리 PIN 방만 쓸 수 있게 제한)
