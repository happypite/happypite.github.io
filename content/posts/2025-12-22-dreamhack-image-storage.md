---
title: "Dreamhack image-storage"
category: "ctf-wargame"
date: "2025-12-22"
summary: "업로드 파일을 검사하지 않아서 PHP 파일을 올리고 열어 플래그를 읽었다."
tags: ["Wargame","Dreamhack","웹 보안","파일 업로드"]
status: "published"
---

이미지를 올리고 목록에서 보는 PHP 사이트다. 업로드 코드는 이게 전부다.

```php
$directory = './uploads/';
$file = $_FILES["file"];
$name = $file["name"];
$tmp_name = $file["tmp_name"];

if (file_exists($directory . $name)) {
  echo $name . " already exists. ";
} else {
  if (move_uploaded_file($tmp_name, $directory . $name)) {
    echo "Stored in: " . $directory . $name;
  }
}
```

확장자도 내용도 보지 않고 받은 이름 그대로 `./uploads/`에 저장한다. 이미지가 아닌 파일을 올려 봐도 그냥 올라갔다.

## 풀이

PHP를 잘 몰라서 기본 문법부터 봤다. 요청이 오면 웹 서버가 PHP 파서에 코드를 넘기고, 실행 결과로 페이지를 만들어 돌려준다.

```php
<?php
	echo "Hello World";
?>
```

이 구조로 서버의 플래그 파일을 읽어 출력하는 PHP 파일을 만들어 올렸다. 업로드된 경로로 들어가니 서버에서 코드가 실행되면서 플래그가 나왔다.
