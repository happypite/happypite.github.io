---
title: "웹 워게임 풀이 목록"
category: "ctf-wargame"
date: "2026-12-02"
updated: "2026-12-03"
summary: "Dreamhack에서 푼 웹 워게임 20문제와 아직 못 푼 문제. 풀이를 적어 둔 문제는 글로 연결했다."
tags: ["Wargame","웹 보안","Dreamhack"]
status: "published"
---

Dreamhack에서 웹 워게임 20문제를 풀었다. 전부 웹해킹 분야이고 339점이다. 풀이를 적어 둔 14문제는 제목을 누르면 글로 넘어간다.

## 푼 문제

- 2025-05-19 cookie · 쿠키
- 2025-05-19 xss-1 · XSS
- 2025-05-19 simple_sqli_chatgpt · SQL Injection
- 2025-07-03 file-download-1 · 파일 다운로드
- 2025-07-08 command-injection-1 · Command Injection
- 2025-07-15 [session-basic](https://happypite.github.io/read/?category=ctf-wargame&note=gh-bd1484d61906ef33c3b7) · 세션
- 2025-08-12 xss-2 · XSS
- 2025-11-20 [simple_sqli](https://happypite.github.io/read/?category=ctf-wargame&note=gh-0fd88dec278727f25cc5) · SQL Injection
- 2025-11-30 [devtools-sources](https://happypite.github.io/read/?category=ctf-wargame&note=gh-ef5647141cb080d99f92) · 개발자 도구
- 2025-12-15 [csrf-1](https://happypite.github.io/read/?category=ctf-wargame&note=gh-38a1fbab47c9cb883cb4) · CSRF
- 2025-12-15 [csrf-2](https://happypite.github.io/read/?category=ctf-wargame&note=gh-606fd103b69133d92b56) · CSRF
- 2025-12-22 [XSS Filtering Bypass](https://happypite.github.io/read/?category=ctf-wargame&note=gh-ba6715868df4948bc708) · XSS
- 2025-12-22 [image-storage](https://happypite.github.io/read/?category=ctf-wargame&note=gh-ec9dd1054bfe68cda96f) · 파일 업로드
- 2025-12-29 [Flying Chars](https://happypite.github.io/read/?category=ctf-wargame&note=gh-35b60dd8dd46205f7c57) · 개발자 도구
- 2025-12-29 [command-injection-chatgpt](https://happypite.github.io/read/?category=ctf-wargame&note=gh-aa2eee9485362ad8a2ac) · Command Injection
- 2026-01-06 [proxy-1](https://happypite.github.io/read/?category=ctf-wargame&note=gh-3320e0341714475ce8db) · HTTP 요청
- 2026-01-06 [phpreg](https://happypite.github.io/read/?category=ctf-wargame&note=gh-25b02a39a220b080b1bd) · 정규표현식
- 2026-01-06 [simple-web-request](https://happypite.github.io/read/?category=ctf-wargame&note=gh-0f33bc1427a92d1643fa) · HTTP 요청
- 2026-01-20 [ex-reg-ex](https://happypite.github.io/read/?category=ctf-wargame&note=gh-3f92b9385d52f367074d) · 정규표현식
- 2026-01-20 [Carve Party](https://happypite.github.io/read/?category=ctf-wargame&note=gh-e20ed5b56ea86f254d47) · JavaScript

## 아직 못 푼 문제

Dreamhack에 시도한 문제로 남아 있는 것들이다.

| 문제 | 어디까지 했나 |
| --- | --- |
| Mango | MongoDB 질의에 들어가는 입력에서 admin, dh, admi가 막혀 있다. 플래그가 admin의 upw에 있고 DH{영숫자 32자} 형식이라는 것까지 봤다. |
| XSS Filtering Bypass Advanced | script, on, javascript에 window, document, location, 괄호까지 막혀 있다. 필터 목록을 정리하는 데서 멈췄다. |
| error based sql injection | `extractvalue`로 오류 메시지에 값을 실어 보내려 했다. 처음 넣은 질의는 select를 slect로 잘못 써서 1064 문법 오류가 났다. |
| session | admin 세션 ID가 `os.urandom(1).hex()`라 256가지뿐이라는 것까지 봤다. |
| php-1 | 따로 적어 둔 기록이 없다. |

wargame.kr의 strcmp도 소스를 보며 시도했다. 지금은 사이트에 접속이 안 돼서 푼 기록을 확인하지 못했다.
