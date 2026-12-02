---
title: "HyperSonic CTF 참가 기록"
category: "ctf-wargame"
date: "2026-12-03"
summary: "HSPACE FORGE HyperSonic CTF에 i-Keeper 팀으로 나가 30위를 했다. 20문제 중 10문제를 풀었고, EasyQuiz는 Python 해시 충돌로 풀었다."
tags: ["CTF","HyperSonic","HSPACE","암호","Python"]
status: "published"
---

2026년 6월 7일 HSPACE FORGE에서 열린 HyperSonic CTF에 6명이서 참가했다. i-Keeper 팀으로 클럽부에 나갔고, 20문제 중 10문제를 풀어 2,721점으로 30위를 했다. 그중 EasyQuiz, nwp, hex, CCTV (1)은 내가 풀었다.

| 분야 | 문제 | 점수 | 해결 |
| --- | --- | --- | --- |
| crypto | I am a stegosaurus | 995 | - |
| crypto | 101010101 | 854 | - |
| crypto | Mother | 559 | - |
| crypto | EasyQuiz | 200 | 직접 |
| crypto | aaa | 200 | 팀 |
| reversing | prob 1 | 789 | 팀 |
| reversing | NORfuscated | 200 | 팀 |
| reversing | No.. This is Terrible... | 200 | 팀 |
| reversing | ele | 200 | 팀 |
| pwnable | ocreader | 489 | - |
| pwnable | SplitHellman | 332 | - |
| pwnable | hex | 332 | 직접 |
| pwnable | nwp | 200 | 직접 |
| web | enquiry | 854 | - |
| web | mcpp | 684 | - |
| web | tiny-docs | 200 | 팀 |
| windows | winprob1 - revenge | 990 | - |
| windows | winprob1 | 906 | - |
| misc | CCTV (1) | 200 | 직접 |
| misc | CCTV (2) | 489 | - |

점수는 대회가 끝난 뒤 기준이다.

## EasyQuiz

### 문제 조건

서버에 접속해 3번 문항을 고르면 Python 리스트 하나를 입력받는다. 검사 조건은 네 가지였다.

| 조건 | 의미 |
| --- | --- |
| `len(set(payload)) > 21` | 서로 다른 값이 22개 이상 |
| `len(set(hash(x) for x in payload)) == 1` | 모든 값의 해시가 같음 |
| `hash(payload[0]) == 42` | 그 해시값이 42 |
| `abs(x) < 2424242` | 모든 값의 크기가 범위 안 |

42 하나로는 서로 다른 값 22개를 만들 수 없다. 값은 다른데 해시가 42인 수를 21개 더 찾아야 했다.

### Python 숫자 해시의 성질

Python은 정수·실수·복소수의 해시를 P = 2^61 - 1로 나눈 나머지로 계산한다. 값이 같으면 타입이 달라도 해시가 같아서 42와 42.0의 해시는 둘 다 42다.

2^61을 P로 나누면 1이 남는다. 그래서 2^(-61k)도 해시 계산에서는 1처럼 취급되고, `42 × 2^(-61k)`는 아주 작은 실수인데도 해시가 42다. k를 1부터 17까지 바꿔 실수 17개를 만들었다.

```py
for k in range(1, 18):
    payload.append(math.ldexp(42.0, -61 * k))  # 42 × 2^(-61k)
```

나머지 네 개는 복소수로 채웠다. 복소수 a + bj의 해시는 `hash(a) + 1000003 × hash(b)`다. 허수부 쪽에서 더해지는 만큼 실수부에서 빼 두면 합이 42가 된다.

| 값 | 실수부 해시 | 허수부 해시 × 1000003 | 합 |
| --- | --- | --- | --- |
| 2000048 - 2j | 2000048 | -2 × 1000003 | 42 |
| 2000048 - 1j | 2000048 | -2 × 1000003 | 42 |
| -999961 + 1j | -999961 | 1 × 1000003 | 42 |
| -1999964 + 2j | -1999964 | 2 × 1000003 | 42 |

두 번째 줄은 허수부가 -1인데 -2를 곱했다. CPython은 -1을 오류 신호로 쓰기 때문에 `hash(-1)`이 -2다. 그래서 2000048 - 1j와 2000048 - 2j는 값이 다른데 해시가 같다. 네 값 모두 크기가 2424242보다 작다.

### 풀이 코드

42, 실수 17개, 복소수 4개를 합쳐 22개를 만들고, 보내기 전에 조건을 로컬에서 먼저 검사했다. 접속 주소는 가렸다.

```py
import socket, math, time

HOST, PORT = "<대회 서버>", 1337

payload = [42]
for k in range(1, 18):
    payload.append(math.ldexp(42.0, -61 * k))
payload += [2000048 - 2j, 2000048 - 1j, -999961 + 1j, -1999964 + 2j]

assert len(set(payload)) > 21
assert len(set(hash(x) for x in payload)) == 1
assert hash(payload[0]) == 42
assert all(abs(x) < 2424242 for x in payload)

s = socket.create_connection((HOST, PORT))
s.settimeout(5)
s.sendall(b"3\n")
time.sleep(0.2)
s.sendall((repr(payload) + "\n").encode())

data = b""
while True:
    try:
        chunk = s.recv(4096)
        if not chunk:
            break
        data += chunk
    except socket.timeout:
        break
print(data.decode(errors="replace"))
```

로컬 검사에서 서로 다른 값 22개, 해시 집합 {42}, 크기 조건이 모두 맞았다. 플래그는 적지 않았다.

### 배운 점

문자열 해시는 실행할 때마다 시드가 바뀌지만 숫자 해시는 시드가 없다. 규칙만 알면 충돌하는 값을 손으로 계산할 수 있다.

## SplitHellman

Diffie-Hellman 키 교환을 소재로 한 pwnable 문제였다.

![HyperSonic CTF의 SplitHellman 문제 화면.](/media/projects/ctf/hypersonic-splithellman.webp)

## Mother

Mother는 어떻게든 풀어 보려고 6시간 동안 붙잡았지만 끝내 풀지 못했다.
