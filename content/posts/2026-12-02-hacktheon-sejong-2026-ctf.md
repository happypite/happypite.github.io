---
title: "2026 핵테온 세종 CTF 기록"
category: "ctf-wargame"
date: "2026-12-02"
summary: "2026 핵테온 세종 경진대회에 참가했다. 로그인 문제는 SQL 주석으로 비밀번호 검사를 건너뛰었고, Voice Over는 주어진 음성으로 요구 문장을 만들어 통과했다."
tags: ["CTF","핵테온 세종","사이버보안 경진대회"]
status: "published"
---

2026 핵테온 세종 국제 대학생 사이버보안 경진대회에 참가했다.

[핵테온 세종 경진대회 공식 안내](https://www.hacktheon.org/y2026/p2/c1/)

| 문제 | 분야 | 내용 |
| --- | --- | --- |
| 로그인 문제 | 웹 | SQL 주석으로 비밀번호 검사 우회 |
| Voice Over | AI | 주어진 음성으로 요구 문장을 만들어 제출 |
| Recover It! | 리버싱 | 데이터 복구 |
| Observatory | 웹 | 팀별로 분리된 메트릭 대시보드 |
| Immutable | 시스템 | 변경이 제한된 값 |
| CathedralOfTheLastCandle | 기타 | 촛불 40개 퍼즐 |

## 로그인 문제

사용자 이름에 작은따옴표와 주석을 넣고 비밀번호는 아무 값이나 넣었더니 비밀번호 검사 없이 로그인됐다.

```txt
username: admin'-- 
password: (아무 값)
```

입력이 질의 문자열에 그대로 붙어서, 뒤쪽 비밀번호 조건이 주석으로 잘려 나갔다.

![로그인 문제의 초기 화면과 입력에 따른 응답.](/media/projects/ctf/hacktheon-login.webp)

## Voice Over

참고 음성(for_user)과 말해야 할 문장이 주어졌다. 그 음성으로 요구한 단어를 말하는 파일을 만들어 냈더니 검증을 통과했다.

![핵테온 세종의 Voice Over 문제 화면.](/media/projects/ctf/hacktheon-voice-over.webp)

## 그 밖의 문제

Observatory는 팀마다 메트릭 데이터가 따로 보이는 대시보드였다. 시험 계정 tests123으로 가입해서 들어가 로그를 봤다. Recover It!은 데이터 복구 리버싱, Immutable은 바꿀 수 없게 막힌 값을 다루는 시스템 문제였다. CathedralOfTheLastCandle은 촛불 40개가 나오는 퍼즐이었다.
