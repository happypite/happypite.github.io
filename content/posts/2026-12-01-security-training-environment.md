---
title: "i-Keeper 피싱 메일 모의훈련 환경 구축"
category: "development"
date: "2026-12-01"
summary: "i-Keeper 팀 프로젝트에서 피싱 메일 훈련 조합 15가지를 설계하고 두 가지를 로컬에서 시연했다."
tags: ["i-Keeper", "피싱 메일 모의훈련", "보안 교육"]
status: "published"
---

2025년 2학기 i-Keeper에서 중소·중견 조직이 반복해서 쓸 수 있는 피싱 메일 모의훈련 환경을 만들었다. 팀에서 메일 유형 조사, 시나리오 작성, 훈련 메일 서버와 테스트 페이지 구성에 참여했다.

## 프로젝트 선정 이유

2014년 한국수력원자력 해킹 사건에서 내부 자료가 유출됐고, 악성 메일에 감염된 일부 PC의 하드디스크가 초기화되는 피해가 발생했다. 이 사건을 계기로 메일을 통한 공격에 대비하고 실제 상황에서 대응을 연습할 수 있는 모의훈련 시스템을 구축하기로 했다.

## 훈련 흐름

시험 메일 발송부터 훈련 담당자의 결과 확인과 보안 관리자 보고까지 흐름을 설계했다.

![훈련 메일 발송부터 결과 확인과 보고까지.](/media/projects/ikeeper/training-workflow-original.webp)

## 시나리오

다섯 가지 업무 상황과 세 가지 메일 유형을 조합해 15가지를 설계했다. 공공시설 업무를 가정한 실행파일 첨부와 PDF 첨부를 최종 시연했다.

![훈련 조합 15가지와 최종 시연 2가지.](/media/projects/ikeeper/training-scenario-matrix.webp)

| 시연 유형 | 로컬에서 확인한 결과 | 훈련에서 점검할 행동 |
| --- | --- | --- |
| 실행파일 첨부 | 첨부 실행 후 테스트 파일이 실습 환경의 별도 서버로 전송됐다. | 예상하지 않은 첨부는 실행 전에 담당자에게 확인한다. |
| PDF 첨부 | 문서 속 링크가 모의 로그인 화면으로 연결됐다. | 로그인이 필요하면 평소 쓰던 접속 경로로 확인한다. |

## 실습 환경과 수신 확인

VMware에서 GoPhish로 훈련을 운영하고, Windows의 hMailServer와 Thunderbird로 시험 메일을 받았다. 중간 시험에서는 수신함 도착과 운영 화면의 열람 상태를 확인했다.

![GoPhish 운영 환경과 hMailServer·Thunderbird 수신 환경.](/media/projects/ikeeper/training-lab-setup.webp)

![시험 메일 한 건의 발송 대시보드와 수신함.](/media/projects/ikeeper/training-dashboard-evidence.webp?v=3)

## 산출물

시나리오 15가지의 설계안, 로컬 발송·수신 환경, 시연 기록 두 건을 남겼다. GCP 이전, 기업 메일 인프라, 운영 화면 개선, Splunk 연동, 오픈소스 배포는 후속 과제다.
