---
title: "웹 워게임 19개 학습 기록"
category: "ctf-wargame"
date: "2026-12-02"
summary: "SQL·NoSQL 인젝션, 세션·CSRF, 브라우저 처리, 입력 검증, 명령 실행, HTTP 요청을 다룬 워게임 19개의 풀이와 원인을 주제별로 정리했다."
tags: ["Wargame","웹 보안","Dreamhack","SQL Injection","XSS","CSRF"]
status: "published"
---

Dreamhack과 wargame.kr의 웹 워게임 19개를 풀면서 남긴 기록을 학습 주제로 묶었다. 번호가 붙은 기록 수를 기준으로 했고, 각 문제의 소스코드에서 확인한 취약점과 실제로 통한 입력을 함께 정리했다.

| 주제 | 문제 |
| --- | --- |
| 데이터베이스 질의 | simple_sqli, error based sql injection, Mango |
| 인증·세션 | session-basic, session, [wargame.kr] strcmp |
| 브라우저 요청과 CSRF | CSRF-1, CSRF-2 |
| 출력과 입력 검증 | XSS Filtering Bypass, XSS Filtering Bypass Advanced, phpreg, ex-reg-ex |
| 브라우저에서 보이는 자료 | devtools-sources, Flying Chars, Carve Party |
| 요청 전달과 파일 처리 | image-storage, Ctf-12, proxy-1, simple-web-request |

## 데이터베이스 질의

simple_sqli는 로그인 질의를 문자열로 조립했다. admin 비밀번호를 모르는 상태라 비밀번호 검증을 주석으로 무력화해야 했는데, `admin#`은 그냥 문자로 취급돼서 먼저 큰따옴표로 문자열을 끊고 `--`로 뒷부분을 주석 처리했다. 입력을 질의 값이 아니라 질의 구조로 끼워 넣을 수 있었던 것이 원인이다.

```sql
select * from users where userid="admin"-- " and userpassword="..."
```

error based sql injection은 결과가 화면에 나오지 않는 대신 오류 메시지가 그대로 노출됐다. `extractvalue`에 논리 오류가 포함된 인수를 넣어, 추출하려는 값이 오류 메시지에 실려 나오게 했다. 처음엔 오타로 문법 오류(1064)가 났고, 대문자로 바로잡으니 통했다.

```sql
admin' AND extractvalue(1,concat(0x3a,(SELECT upw FROM user)))-- 
```

Mango는 MongoDB를 쓰는 NoSQL 문제로, admin·dh 같은 단어를 필터링했다. SQL 문법이 아니라 쿼리 연산자를 이용하는 접근이 필요했고, 사용자 입력이 질의 객체로 직접 들어가는 구조가 핵심이었다. 세 문제 모두 입력을 데이터 값으로 전달하는지, 오류 응답이 내부 질의 정보를 드러내는지를 보는 관점으로 정리했다.

## 인증·세션

session-basic은 세션 저장소를 코드에서 그대로 노출하는 `/admin` 경로가 주석 처리되지 않은 채 남아 있었다. guest로 로그인한 뒤 `/admin`에 접근하니 admin의 세션 ID가 보였고, 내 쿠키의 sessionid를 그 값으로 바꾸자 admin으로 인식됐다. 로그인 여부를 서버가 세션으로만 판단했기 때문이다.

session은 admin 세션 ID를 `os.urandom(1)`으로 만들어 1바이트(최대 256가지)뿐이었다. 가짓수가 적으면 세션 ID를 추측할 수 있다는 점을 확인했다. strcmp는 PHP의 `strcmp($_POST['password'], $password) == 0` 비교에서, 배열을 넘기면 비교가 NULL을 반환하고 `== 0`이 참이 되는 느슨한 비교 문제였다. 세 문제 모두 로그인 상태를 어디에 보관하고 서버가 무엇으로 권한을 판단하는지를 나눠 봤다.

## 브라우저 요청과 CSRF

CSRF-1은 봇이 관리자 권한으로 `/admin/notice_flag`를 호출하게 만드는 문제였다. 필터가 frame·script·on을 치환했지만 이미지 태그는 걸리지 않아, 봇이 페이지를 렌더링할 때 자동으로 관리자 요청이 발생하도록 했다.

```html
<img src="/admin/notice_flag?userid=admin">
```

CSRF-2는 비밀번호 변경이 GET 요청만으로, CSRF 토큰 없이 가능했다. 봇 세션으로 비밀번호를 바꾼 뒤 그 계정으로 로그인하는 흐름이었다.

```html
<img src="/change_password?pw=asdf">
```

두 문제 모두 로그인한 브라우저가 요청을 보냈다는 것만으로 사용자의 의도라고 볼 수 없다는 점을 보여줬다. 대응으로는 상태 변경을 GET으로 두지 않기, 요청 출처와 토큰 검사, 쿠키 SameSite 설정을 정리했다.

## 출력과 입력 검증

XSS Filtering Bypass는 필터가 소문자로 검사하면서 치환은 원본에 수행하는 불일치가 있었다. 금지어를 사이에 끼워 넣어 제거 뒤 다시 조립되게 했다. `script`와 `on`을 동시에 복원하는 방식이다.

```txt
<sscriptcript>locatioonn.href="/memo?memo="+document.cookie;</sscriptcript>
```

XSS Filtering Bypass Advanced는 window·document·괄호까지 막아 난도가 높았다. 금지 키워드를 피해 쿠키를 반출하는 벡터를 구성해야 했다. phpreg는 `preg_replace`와 알파벳 금지 조건을 역이용해, nyang를 겹쳐 넣고 숫자·기호로만 패스워드를 맞춘 뒤 명령 실행 단계에서 `fla*.txt` 와일드카드로 필터를 우회했다. ex-reg-ex는 정규식 `dr\w{5,7}e\d+am@[a-z]{3,7}\.\w+`를 그대로 만족하는 문자열(`dr00000e1am@aaa.0`)을 만드는 문제였다. 입력을 거르는 코드와 출력 위치에 맞게 인코딩하는 처리가 서로 다른 일이라는 점을 네 문제에서 반복해 확인했다.

## 브라우저에서 보이는 자료

devtools-sources는 개발자 도구의 Sources 탭에서 플래그 형식을 검색해 바로 찾았다. Flying Chars는 글자가 날아다녀 읽기 어려웠는데, 콘솔에서 애니메이션 속도를 0으로 만들거나 Sources의 이미지 조각을 순서대로 정렬해 같은 플래그를 얻었다. Carve Party는 호박을 1만 번 클릭해야 해서 콘솔 반복문으로 처리했다.

```javascript
for (var i = 0; i < 10000; i++) { $('#jack-target').click(); }
```

세 문제 모두 브라우저가 이미 받은 스크립트와 화면 상태를 그대로 볼 수 있다는 점을 이용했다. 서버가 아니라 클라이언트에 이미 내려온 정보라는 공통점이 있었다.

## 요청 전달과 파일 처리

image-storage는 업로드 파일을 검사 없이 그대로 저장해, PHP 파일을 올려 실행했다. Ctf-12는 `ping -c 3 {host}`에 입력을 그대로 넣어, `; cat flag.py`로 명령을 이어 붙이는 명령 주입이었다. proxy-1은 관리자 기능이 localhost·특정 User-Agent·쿠키·헤더·파라미터를 모두 요구했는데, 서버의 소켓 기능을 프록시 삼아 127.0.0.1로 조건을 맞춘 요청을 직접 작성해 보냈다. simple-web-request는 step1·step2·flag 단계마다 정해진 GET/POST 파라미터(getget/rerequest → pooost/requeeest)를 순서대로 보내는 문제였다.

```txt
; cat flag.py
```

파일 저장·제공 방식과 HTTP 요청·응답의 데이터 흐름을 따라가며, 서버가 받은 값이 어디에서 어떻게 실행되는지를 구분하는 연습이 됐다.

## 정리

19개를 묶어 보니 반복되는 축이 분명했다. 입력을 데이터로 다루는지 구조로 다루는지(SQL·NoSQL·명령 주입), 권한을 서버가 판단하는지 클라이언트 값에 맡기는지(세션·CSRF·프록시), 그리고 입력 검증과 출력 인코딩을 구분하는지(XSS·정규식)다. 문제별로 소스코드에서 취약 지점을 먼저 찾고, 통한 입력과 그 이유를 함께 적어 두어 나중에 같은 유형을 만나면 다시 참고할 수 있게 했다.
