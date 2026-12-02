---
title: "Dreamhack simple-web-request"
category: "ctf-wargame"
date: "2026-01-06"
summary: "step1은 GET 파라미터 getget/rerequest, flag는 POST 파라미터 pooost/requeeest를 보내면 됐다."
tags: ["Wargame","Dreamhack","웹 보안","HTTP"]
status: "published"
---

step1을 통과해야 step2로, step2를 통과해야 플래그 페이지로 갈 수 있다. 단계 사이에는 랜덤 번호로 순서를 검사하는 코드가 있지만, 소스 주석대로 풀이와는 상관이 없다.

## step1

```py
prm1 = request.args.get("param", "")
prm2 = request.args.get("param2", "")
if prm1 == "getget" and prm2 == "rerequest":
    return redirect(url_for("step2", prev_step_num = step1_num))
```

GET 파라미터로 받는다. step1 입력칸에 param은 getget, param2는 rerequest를 넣으니 step2로 넘어갔다.

## step2

step2 폼은 `/flag`로 POST 요청을 보낸다.

```py
prm1 = request.form.get("param", "")
prm2 = request.form.get("param2", "")
if prm1 == "pooost" and prm2 == "requeeest":
    return render_template("flag.html", flag_txt=FLAG)
```

param에 pooost, param2에 requeeest를 넣어 제출하니 플래그가 나왔다.
