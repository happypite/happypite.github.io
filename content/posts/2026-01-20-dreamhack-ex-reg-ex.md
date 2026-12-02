---
title: "Dreamhack ex-reg-ex"
category: "ctf-wargame"
date: "2026-01-20"
summary: "정규식 dr\\w{5,7}e\\d+am@[a-z]{3,7}\\.\\w+를 한 조각씩 읽고 맞는 문자열 dr00000e1am@aaa.0을 넣었다."
tags: ["Wargame","Dreamhack","웹 보안","정규표현식"]
status: "published"
---

입력값이 정규식에 맞으면 플래그를 보여 준다.

```py
m = re.match(r'dr\w{5,7}e\d+am@[a-z]{3,7}\.\w+', input_val)
if m:
    return render_template("index.html", pre_txt=input_val, flag=FLAG)
```

regex가 정규표현식이라는 것부터 찾아봤다. 식을 앞에서부터 나눠 읽었다.

| 조각 | 뜻 |
| --- | --- |
| `r'...'` | 파이썬 raw 문자열. 역슬래시를 그대로 둔다 |
| `dr` | 문자 dr |
| `\w{5,7}` | 영문자·숫자·밑줄 5~7개 |
| `e` | 문자 e |
| `\d+` | 숫자 1개 이상 |
| `am@` | 문자 am@ |
| `[a-z]{3,7}` | 소문자 3~7개 |
| `\.` | 점 하나 |
| `\w+` | 영문자·숫자·밑줄 1개 이상 |

각 조각에 가장 짧게 맞는 값을 넣어 문자열을 만들었다.

```txt
dr00000e1am@aaa.0
```

제출하니 플래그가 나왔다.
