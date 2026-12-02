---
title: "Dreamhack Carve Party"
category: "ctf-wargame"
date: "2026-01-20"
summary: "호박을 1만 번 눌러야 해서 콘솔에서 jQuery 클릭을 반복문으로 돌렸다."
tags: ["Wargame","Dreamhack","웹 보안","JavaScript"]
status: "published"
---

화면에 호박이 하나 있고, 누를 때마다 10000에서 1씩 줄어든다. 0까지 가려면 1만 번을 눌러야 한다.

직접 누를 수는 없어서 개발자 도구 콘솔에서 클릭을 반복시켰다. 페이지가 jQuery를 쓰고 있었고 호박의 id는 `jack-target`이었다.

```javascript
for (i = 0; i <= 10000; i++) {
  $('#jack-target').click()
}
```

반복문이 끝나니 호박 아래에 플래그가 나왔다.
