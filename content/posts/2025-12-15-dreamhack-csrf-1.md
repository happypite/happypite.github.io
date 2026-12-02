---
title: "Dreamhack csrf-1"
category: "ctf-wargame"
date: "2025-12-15"
summary: "필터에 걸리지 않는 img 태그로 봇이 /admin/notice_flag를 부르게 해서 메모에 플래그를 남겼다."
tags: ["Wargame","Dreamhack","웹 보안","CSRF"]
status: "published"
---

CSRF를 잘 몰라서 개념부터 보고 풀었다. 공격자가 만든 페이지에 피해자가 들어오면, 피해자의 브라우저가 피해자 권한으로 요청을 보내게 만드는 공격이다. XSS가 쿠키 같은 인증 정보를 빼내는 쪽이라면, CSRF는 피해자 권한으로 기능을 실행시키는 쪽이다.

## 문제

`/flag`에 값을 보내면 봇이 `127.0.0.1`에서 `/vuln?param=<값>`을 연다. `/vuln`은 입력을 그대로 페이지에 출력하는데, 그 전에 몇 단어를 `*`로 바꾼다.

```py
param = request.args.get("param", "").lower()
xss_filter = ["frame", "script", "on"]
for _ in xss_filter:
    param = param.replace(_, "*")
```

플래그는 여기서 나온다.

```py
@app.route("/admin/notice_flag")
def admin_notice_flag():
    global memo_text
    if request.remote_addr != "127.0.0.1":
        return "Access Denied"
    if request.args.get("userid", "") != "admin":
        return "Access Denied 2"
    memo_text += f"[Notice] flag is {FLAG}\n"
    return "Ok"
```

내가 직접 부르면 IP 검사에서 막힌다. 봇이 `127.0.0.1`에서 `userid=admin`을 붙여 불러야 한다.

## 풀이

script와 on 이벤트가 막혀 있으니, 페이지를 열기만 해도 요청이 나가는 img 태그를 썼다.

```html
<img src="/admin/notice_flag?userid=admin">
```

이걸 `/flag`에 제출하니 봇이 이미지를 불러오면서 `/admin/notice_flag`를 호출했다. `/memo`에 들어가니 `[Notice] flag is ...`가 찍혀 있었다.
