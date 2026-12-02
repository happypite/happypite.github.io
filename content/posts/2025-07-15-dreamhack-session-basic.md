---
title: "Dreamhack session-basic"
category: "ctf-wargame"
date: "2025-07-15"
summary: "주석 처리 안 된 /admin 경로에서 admin 세션 ID를 보고, 내 쿠키의 sessionid를 바꿔 admin이 됐다."
tags: ["Wargame","Dreamhack","웹 보안","세션"]
status: "published"
---

로그인하면 서버가 `os.urandom(32).hex()`로 세션 ID를 만들어 `sessionid` 쿠키에 넣는다. 메인 페이지는 그 세션의 사용자가 admin이면 플래그를 보여 준다.

계정은 소스에 나와 있다.

```py
users = {
    'guest': 'guest',
    'user': 'user1234',
    'admin': FLAG
}
```

## 시도

첫 화면에서 about을 눌러 봤는데 주소 뒤에 `#`만 붙고 바뀌는 게 없었다. guest와 user로 로그인해 봐도 "you are not admin"만 나왔다.

소스를 다시 보니 `/admin` 경로가 있었다.

```py
@app.route('/admin')
def admin():
    # developer's note: review below commented code and uncomment it (TODO)

    #session_id = request.cookies.get('sessionid', None)
    #username = session_storage[session_id]
    #if username != 'admin':
    #    return render_template('index.html')

    return session_storage
```

권한 검사는 주석으로 막혀 있고, 세션 저장소를 통째로 돌려준다. 서버가 시작할 때 admin 세션도 미리 하나 만들어 둔다.

## 풀이

guest로 로그인한 다음 `/admin`에 들어가니 세션 ID와 사용자 이름 목록이 나왔다. 거기서 admin의 세션 ID를 복사했다.

개발자 도구에서 내 `sessionid` 쿠키 값을 그 값으로 바꾸고 새로고침하니 admin으로 인식되면서 플래그가 나왔다.
