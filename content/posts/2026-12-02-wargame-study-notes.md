---
title: "웹 워게임 19개 학습 기록"
category: "ctf-wargame"
date: "2026-12-02"
summary: "Dreamhack과 wargame.kr에서 푼 웹 워게임 19개. SQL·NoSQL 인젝션, 세션, CSRF, XSS, 명령 주입 문제와 통한 입력."
tags: ["Wargame","웹 보안","Dreamhack","SQL Injection","XSS","CSRF"]
status: "published"
---

Dreamhack과 wargame.kr에서 웹 워게임 19개를 풀었다. 비슷한 것끼리 묶고, 통한 입력을 같이 적었다.

| 주제 | 문제 |
| --- | --- |
| 데이터베이스 질의 | simple_sqli, error based sql injection, Mango |
| 인증·세션 | session-basic, session, [wargame.kr] strcmp |
| 브라우저 요청과 CSRF | CSRF-1, CSRF-2 |
| 출력과 입력 검증 | XSS Filtering Bypass, XSS Filtering Bypass Advanced, phpreg, ex-reg-ex |
| 브라우저에서 보이는 자료 | devtools-sources, Flying Chars, Carve Party |
| 요청 전달과 파일 처리 | image-storage, Ctf-12, proxy-1, simple-web-request |

## 데이터베이스 질의

simple_sqli는 로그인 질의를 문자열로 조립했다. admin 비밀번호를 몰라서 비밀번호 조건을 주석으로 지워야 했다. `admin#`은 그냥 문자로 들어가서 안 됐고, 큰따옴표로 문자열을 먼저 닫은 다음 `--`로 뒤를 잘랐다.

```sql
select * from users where userid="admin"-- " and userpassword="..."
```

error based sql injection은 결과는 안 보이고 오류 메시지만 그대로 나왔다. `extractvalue`에 잘못된 인수를 넣어서 꺼내려는 값이 오류 메시지에 같이 찍히게 했다. 처음엔 오타 때문에 문법 오류(1064)가 났고, 대문자로 고치니 통했다.

```sql
admin' AND extractvalue(1,concat(0x3a,(SELECT upw FROM user)))-- 
```

Mango는 MongoDB 문제였고 admin·dh 같은 단어가 막혀 있었다. 입력이 질의 객체로 바로 들어가서, SQL 문법 대신 쿼리 연산자를 넣어 풀었다.

## 인증·세션

session-basic은 세션 저장소를 통째로 보여 주는 `/admin` 경로가 살아 있었다. guest로 로그인해서 `/admin`에 들어가니 admin 세션 ID가 보였고, 내 쿠키의 sessionid를 그 값으로 바꾸자 admin이 됐다.

session은 admin 세션 ID를 `os.urandom(1)`로 만들어서 경우의 수가 256개뿐이었다. strcmp는 PHP의 `strcmp($_POST['password'], $password) == 0`에 배열을 넘기면 NULL이 나오고, `NULL == 0`이 참이라 통과됐다.

## 브라우저 요청과 CSRF

CSRF-1은 봇이 관리자 권한으로 `/admin/notice_flag`를 부르게 만드는 문제였다. 필터가 frame·script·on을 지웠지만 img 태그는 그대로 통과해서, 봇이 페이지를 열 때 요청이 나가게 했다.

```html
<img src="/admin/notice_flag?userid=admin">
```

CSRF-2는 비밀번호 변경이 토큰 없이 GET 요청 하나로 됐다. 봇 세션으로 비밀번호를 바꾸고 그 계정으로 로그인했다.

```html
<img src="/change_password?pw=asdf">
```
## 출력과 입력 검증

XSS Filtering Bypass는 필터가 소문자로 바꿔서 검사하고, 지우는 건 원본에서 했다. 금지어 사이에 금지어를 끼워 넣어서 지워진 뒤에 다시 `script`, `on`이 되게 했다.

```txt
<sscriptcript>locatioonn.href="/memo?memo="+document.cookie;</sscriptcript>
```

XSS Filtering Bypass Advanced는 window·document·괄호까지 막혀 있어서, 막힌 단어를 안 쓰고 쿠키를 빼내는 방법을 찾아야 했다. phpreg는 `preg_replace`가 nyang을 지우는 걸 이용해 nyang을 겹쳐 넣고, 비밀번호는 숫자와 기호로만 맞췄다. 명령 실행 단계에서는 `fla*.txt` 와일드카드로 필터를 피했다. ex-reg-ex는 정규식 `dr\w{5,7}e\d+am@[a-z]{3,7}\.\w+`에 맞는 문자열 `dr00000e1am@aaa.0`을 넣으면 됐다.

## 브라우저에서 보이는 자료

devtools-sources는 개발자 도구 Sources 탭에서 플래그 형식으로 검색하니 바로 나왔다. Flying Chars는 글자가 날아다녀서 읽을 수가 없었다. 콘솔에서 애니메이션 속도를 0으로 만들어 읽었고, Sources의 이미지 조각을 순서대로 늘어놔도 같은 플래그가 나왔다. Carve Party는 호박을 1만 번 눌러야 해서 콘솔에서 반복문을 돌렸다.

```javascript
for (var i = 0; i < 10000; i++) { $('#jack-target').click(); }
```
## 요청 전달과 파일 처리

image-storage는 업로드 파일을 검사하지 않아서 PHP 파일을 올려 실행했다. Ctf-12는 입력이 `ping -c 3 {host}`에 그대로 들어가서 `; cat flag.py`를 이어 붙였다. proxy-1은 관리자 기능이 localhost, 특정 User-Agent, 쿠키, 헤더, 파라미터를 다 요구했다. 서버의 소켓 기능으로 127.0.0.1에 조건을 다 맞춘 요청을 직접 써서 보냈다. simple-web-request는 step1, step2, flag 단계마다 정해진 GET/POST 파라미터(getget/rerequest → pooost/requeeest)를 순서대로 보내면 됐다.

```txt
; cat flag.py
```
