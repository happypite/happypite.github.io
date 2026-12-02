---
title: "Dreamhack csrf-2"
category: "ctf-wargame"
date: "2025-12-15"
summary: "토큰 없이 GET 한 번으로 되는 비밀번호 변경을 봇에게 실행시켜 admin 비밀번호를 바꾸고 로그인했다."
tags: ["Wargame","Dreamhack","웹 보안","CSRF"]
status: "published"
---

csrf-1과 구조가 같다. `/flag`에 값을 보내면 봇이 `/vuln?param=<값>`을 열고, `/vuln`은 frame, script, on을 `*`로 바꾼 뒤 그대로 출력한다. 달라진 점은 봇이 admin 세션 쿠키를 들고 페이지를 연다는 것이다.

```py
session_id = os.urandom(16).hex()
session_storage[session_id] = 'admin'
if not check_csrf(param, {"name":"sessionid", "value": session_id}):
```

계정은 guest/guest와 admin/FLAG 두 개다. guest로 로그인하면 "you are not an admin"만 나온다.

## 비밀번호 변경

```py
@app.route("/change_password")
def change_password():
    pw = request.args.get("pw", "")
    session_id = request.cookies.get('sessionid', None)
    try:
        username = session_storage[session_id]
    except KeyError:
        return render_template('index.html', text='please login')

    users[username] = pw
    return 'Done'
```

쿠키에 있는 세션 사용자의 비밀번호를 GET 파라미터 값으로 바꾼다. CSRF 토큰도 없고 기존 비밀번호도 묻지 않는다.

## 풀이

봇이 admin 세션으로 이 경로를 부르게 하면 admin 비밀번호가 바뀐다. `/flag`에 이걸 제출했다.

```html
<img src=/change_password?pw=asdf>
```

그다음 admin / asdf로 로그인하니 메인 화면에 플래그가 나왔다.
