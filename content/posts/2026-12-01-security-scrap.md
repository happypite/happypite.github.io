---
series: "security-scrap"
scrapbook: {"month":"2026-12","days":[{"date":"2026-12-18","entries":[{"id":"cisa-barracuda-esg-kev-cve-2026-151754","title":"실제 악용된 Barracuda 메일 보안 장비 취약점, CISA KEV에 등재","sourceUrl":"https://x.com/CISACyber/status/2133662116192088131","summary":"미국 사이버보안·인프라보안국(CISA)이 실제 공격에 쓰인 Barracuda Email Security Gateway 취약점 CVE-2026-151754를 목록에 추가하면서 패치와 침해 점검을 권고했다.","memo":"CISA 공식 계정(@CISACyber)은 12월 18일 05시 34분(한국시간) X에서 Barracuda Email Security Gateway(ESG)의 CVE-2026-151754를 실제 악용 취약점 목록(KEV)에 추가했다고 밝혔다. 공식 카탈로그는 같은 날 05시 04분 공개됐으며, 미국 연방 민간 행정기관의 조치 기한은 12월 20일이다.\n\n## 일부 메일 보안 장비에서 침해 확인\n\nBarracuda는 공급사 공지 기준 12월 16일에 취약점을 공개하고 패치 BNSF-40690을 안내했다. 공식 CVE 기록은 12월 17일 04시 30분(한국시간)에 처음 공개됐다. 취약한 ESG 웹 인터페이스에 접근할 수 있으면 로그인 없이 장비에서 명령을 실행할 수 있다. Barracuda는 일부 장비에 대한 조사에서 최고 관리자(root) 권한 획득, 악성 파일 설치, 로그 삭제를 관측했다고 밝혔다. 피해 장비의 정확한 수와 데이터 유출 여부는 공개 자료에서 확인되지 않았다.\n\n## 패치 적용 여부와 기존 침해 흔적 확인\n\nESG 운영자는 펌웨어 9.2.x·9.3.x·9.4.x 장비에 BNSF-40690이 적용됐는지 확인한다. 자동 업데이트를 사용하는 장비도 적용 여부를 확인하고, 9.1.x 이하 장비는 공급사가 지정한 9.4.0.033으로 업그레이드한다. 이전에 침해된 장비에는 공격자가 만든 파일이나 설정이 남아 있을 수 있다. 패치와 함께 낯선 파일이나 예약 작업, 설명되지 않는 로그 공백을 점검하고, 침해가 의심되면 관련 기록을 보존한 뒤 Barracuda 지원팀에 연락한다.\n\n[X 원문](https://x.com/CISACyber/status/2133662116192088131) · [CISA 등재 공지](https://www.cisa.gov/news-events/alerts/2026/12/17/cisa-adds-three-known-exploited-vulnerabilities-catalog) · [Barracuda 패치 안내](https://trust.barracuda.com/security/cve-2026-151754) · [아일랜드 NCSC 권고](https://www.ncsc.gov.ie/pdfs/2612170301_CVE-2026-151754.pdf)"}]},{"date":"2026-12-17","entries":[{"id":"cisa-cisco-firewall-vpn-kev-cve-2026-131524","title":"CISA, 실제 악용된 Cisco 방화벽 VPN 취약점을 KEV에 등재","sourceUrl":"https://x.com/CISACyber/status/2133311443428647192","summary":"미국 사이버보안·인프라보안국(CISA)이 실제 악용이 확인된 취약점 22건을 목록에 추가했으며, 이 중 Cisco Secure Firewall ASA·FTD의 원격 접속 VPN 취약점 CVE-2026-131524가 포함됐다.","memo":"CISA의 보안 공식 계정(@CISACyber)은 12월 17일 06시 20분(한국시간) X에서 실제 악용 취약점 목록(KEV)에 CVE 22건을 추가했다고 밝혔다. X 게시물이 연결한 CISA 카탈로그와 같은 갱신의 공식 공지에서 Cisco 방화벽 VPN 취약점 CVE-2026-131524의 등재를 확인했다. CISA는 미국 연방 민간 행정기관의 조치 기한을 12월 19일로 지정했다.\n\n## 실제 악용 확인과 공개 시점\n\nCisco는 12월 17일 01시(한국시간) 최초 공개한 권고에서 보안 대응팀이 11월에 이 취약점의 실제 악용을 인지했다고 밝혔다. 영향 범위는 취약한 ASA 또는 FTD 버전을 사용하면서 SSL VPN 또는 클라이언트 서비스가 켜진 IKEv2 원격 접속 VPN을 운영하는 장비다. 악용에 성공하면 장비가 중단되거나 관리자 권한으로 코드가 실행될 수 있다. Cisco는 이번 공지에서 피해 장비 수나 데이터 유출 여부를 공개하지 않았다.\n\n## VPN 설정과 수정 버전 확인\n\n운영자는 장비의 ASA·FTD 버전과 원격 접속 VPN 설정을 대조하고, 외부에서 접속 가능한 영향 장비부터 Cisco Software Checker로 수정 버전을 확인해 적용할 수 있다. Cisco에 따르면 이 취약점의 수정은 9월 보안 강화 릴리스에 포함돼 있으며, 별도의 우회 조치는 안내되지 않았다. 이미 노출됐던 장비는 패치와 함께 장애·재부팅 기록과 설명되지 않는 설정 변경을 검토하고, 침해가 의심되면 관련 로그를 보존한 뒤 사고 대응 절차에 따라 조사한다.\n\n[X 원문](https://x.com/CISACyber/status/2133311443428647192) · [CISA 등재 공지](https://www.cisa.gov/news-events/alerts/2026/12/16/cisa-adds-22-known-exploited-vulnerabilities-catalog) · [Cisco 보안 권고 및 수정 버전 확인](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV)"}]},{"date":"2026-12-15","entries":[{"id":"dymension-hub-bridged-assets-incident-20261215","title":"Dymension 허브에서 약 37만 9천 달러 규모의 브리지 자산 탈취","sourceUrl":"https://x.com/dymension/status/2132611392121278973","summary":"Dymension은 일부 허브 계정과 유동성 풀에서 USDC·USDT·WETH가 탈취됐다고 밝혔다. 팀은 추가 피해를 막기 위해 체인 간 전송 처리의 일부를 긴급 차단했다.","memo":"Dymension 공식 계정(@dymension)은 12월 15일 07시 59분(한국시간) X에서 같은 날 03시 13분경 허브에서 공격이 시작됐다고 밝혔다. 다른 체인에서 브리지를 통해 옮겨 온 USDC·USDT·WETH가 일부 허브 계정과 유동성 풀에서 빠져나갔다. 팀이 발표한 유출 규모는 약 37만 9천 달러다.\n\n## 피해가 확인된 허브 계정과 유동성 풀\n\nAnceta Research는 허브의 공개 거래 기록을 독립적으로 검토해 자산이 빠져나간 허브 계정이 786개이며, 이 중 3개가 유동성 풀이라고 집계했다. 이 수치는 블록체인 계정 수를 기준으로 한다. Anceta의 달러 환산액은 약 38만 1천 달러였다. Dymension은 DYM과 스테이킹 자산, 개별 RollApp에 보관된 자금은 이번 공격의 영향 범위에서 제외된다고 밝혔다.\n\n## 긴급 차단 이후 전송 상태와 복구 공지 확인\n\nDymension은 공격 경로를 식별한 뒤 eIBC 긴급 차단을 실행했다고 밝혔다. 공개 거래 기록에는 12월 15일 06시 32분(한국시간) 허브의 전송 확정 처리 일부를 중단한 기록이 남아 있다. 이용자는 지연된 전송을 다시 요청하기 전에 기존 거래가 어느 단계에 있는지 확인할 수 있다. 연동 운영자는 전송이 최종 확정됐는지 대조하고 공식 재개 공지에 맞춰 자동 처리를 다시 켜는 편이 좋다. 팀은 후속 사고 분석과 복구 계획을 예고했다. 자산 반환과 보상 여부는 후속 공식 공지에서 확인해야 한다.\n\n[X 원문](https://x.com/dymension/status/2132611392121278973) · [허브의 긴급 차단 거래 기록](https://www.mintscan.io/dymension/tx/931A1F1DC8DD9DCF450AD5D9AC13143FB762541CC053D6FA9A57817BC876D657) · [Anceta의 공개 거래 분석](https://anceta.com/research/dymension-hub-exploit-786-accounts-traced)"}]},{"date":"2026-12-13","entries":[{"id":"czech-interior-citizen-portal-edoklady-recovery-20261213","title":"체코 내무부, 사이버 공격으로 중단된 시민 포털·디지털 신분증 앱 복구","sourceUrl":"https://x.com/vnitro/status/2131821258064957753","summary":"체코 내무부는 사이버 공격에 대응해 중단한 시민 포털과 디지털 신분증 앱 eDoklady의 운영을 재개했다고 밝혔다. 난민·이민 업무의 일부 제한은 이어진다.","memo":"체코 내무부(@vnitro)는 12월 13일 03시 39분(한국시간) X에서 시민 포털(Portál občana)과 디지털 신분증 앱(eDoklady)이 정상 작동하며 이용 제한이 해제됐다고 밝혔다. 체코 현지시간으로는 12월 12일 저녁 발표다. 내무부는 현지시간 12월 10일 사이버 공격을 탐지한 뒤 예방 조치로 관련 시스템을 연결망에서 분리했다.\n\n## 시민 포털과 디지털 신분증 앱의 복구 범위\n\n체코 디지털정보청(DIA)은 내무부의 기반 시스템이 분리되면서 시민 포털, 공공행정 포털, eDoklady가 함께 중단됐다고 밝혔다. DIA는 12월 13일 02시 18분(한국시간) 세 서비스의 접근을 순차적으로 다시 열고 있다고 알렸다. 이후 내무부는 시민 포털과 eDoklady 두 서비스의 정상화까지 확인했다. 이 발표에서 확인한 범위는 두 서비스의 운영 상태다. 개인정보 유출 여부와 공격 경로는 공개 자료에서 확정되지 않았다.\n\n## 온라인 민원과 이민 업무 이용 전 확인할 사항\n\n이용자는 시민 포털이나 eDoklady 공식 페이지에서 필요한 기능을 확인할 수 있다. 중단 전에 민원을 제출했다면 다시 접수하기 전에 포털의 처리 상태를 확인하는 편이 좋다. 내무부는 난민·이민 담당 부서의 일부 업무는 다음 주에도 제한되며, 긴급 민원을 맡을 프라하 창구와 외국인 문의 전화 운영을 준비 중이라고 별도로 안내했다. 방문이 필요한 경우 운영 중인 창구와 접수 방법을 내무부 공지에서 먼저 확인한다.\n\n[X 원문](https://x.com/vnitro/status/2131821258064957753) · [디지털정보청의 초기 중단 공지](https://x.com/agentura_dia/status/2131075178360905752) · [디지털정보청의 순차 재개 공지](https://x.com/agentura_dia/status/2131800926361194615) · [체코 총영사관 사고 안내](https://mzv.gov.cz/toronto/en/visa_and_consular_services/miscellaneous/cyberattack_on_the_information_systems.html?force_format=mobile) · [내무부의 이민 업무 안내](https://x.com/vnitro/status/2131766224866439523) · [시민 포털](https://obcan.portal.gov.cz/) · [eDoklady](https://edoklady.gov.cz/)"}]},{"date":"2026-12-12","entries":[{"id":"maryland-beacon-cyber-state-of-emergency-20261212","title":"미국 메릴랜드주, 실업보험 사이버 사고 대응에 비상사태 선포","sourceUrl":"https://x.com/GovWesMoore/status/2131465069795926390","summary":"실업보험 포털 BEACON의 중단이 이어지자 메릴랜드주가 사이버 사고 대응을 위한 비상사태를 선포했다. 주 노동부는 중단 기간에 접수하지 못한 신청을 소급 처리할 방안을 마련하고 있다.","memo":"미국 메릴랜드주 웨스 무어 주지사(@GovWesMoore)는 12월 12일 04시 04분(한국시간) X에서 사이버 사고 대응을 위해 비상사태 명령에 서명했다고 밝혔다. 행정명령에 적힌 서명일은 현지시간 12월 11일이다. 주 노동부 대변인에 따르면 실업보험 포털 BEACON을 내린 시점은 현지시간 12월 8일 저녁이었다.\n\n## 포털 중단과 비상사태 명령의 범위\n\n주 노동부와 정보기술부는 이용자 데이터와 시스템을 보호하기 위해 BEACON을 일시 중단했다. 행정명령 01.01.2026.23은 주 비상관리부에 대응 조정을, 정보기술부에 기술 대응을 맡겼으며 주방위군이 사이버 대응을 지원하도록 했다. 주정부는 여러 주를 겨냥한 사고에 AI가 쓰였다고 설명했다. 메릴랜드 포털에서 AI가 어떻게 쓰였는지와 이용자 정보가 실제로 유출됐는지는 공개 자료에서 확인되지 않았다.\n\n## 실업급여 신청과 주간 자격 확인 안내\n\nBEACON이 닫힌 동안 신규 신청과 주간 자격 확인서 제출이 중단됐다. 주 노동부는 다른 제출 방법과 신규·소급 신청 절차를 마련하고 있으며, 이의 제기와 자료 제출 요청의 기한도 연장하겠다고 안내했다. 포털 재개 시점과 신청 절차는 주 노동부 공식 안내에서 확인할 수 있다. 전화 상담은 일반 문의를 받는다. 주정부는 급여 신청이나 계정 확인을 요구하는 메시지를 받으면 메시지 속 링크 대신 주정부 공식 사이트와 연락처를 이용하라고 당부했다.\n\n[X 원문](https://x.com/GovWesMoore/status/2131465069795926390) · [메릴랜드 주지사실 발표](https://governor.maryland.gov/news/press-releases/governor-moore-declares-state-emergency-protect-marylanders-against-recent-ai-driven-cyber-inc) · [비상사태 행정명령](https://governor.maryland.gov/media/1165) · [주 노동부 BEACON 안내](https://labor.maryland.gov/unemployment-insurance/beacon-cybersecurity-faqs.shtml) · [주 노동부 대변인 답변](https://www.thebanner.com/politics-power/state-government/maryland-unemployment-ai-hack-investigation-C3M7RA7DGNG2PN6GQ5RERS4PJU/)"}]},{"date":"2026-12-11","entries":[{"id":"microsoft-iis-emergency-update-cve-2026-105519","title":"마이크로소프트, 실제 악용된 IIS 취약점 긴급 패치 배포","sourceUrl":"https://x.com/msftsecresponse/status/2131106968961991013","summary":"마이크로소프트가 실제 공격에 악용된 IIS 취약점(CVE-2026-105519)을 수정하는 긴급 Windows 업데이트를 배포했다. 인터넷에 공개된 IIS 서버부터 운영체제에 맞는 업데이트를 적용하고 재시작 후 설치 상태를 확인해야 한다.","memo":"마이크로소프트 보안 대응 센터(MSRC, @msftsecresponse)는 12월 11일 04시 21분(한국시간) X에서 인터넷 정보 서비스(IIS)의 CVE-2026-105519가 실제 공격에 악용됐으며 정기 배포 일정과 별도로 보안 업데이트를 내놓았다고 밝혔다. 공식 CVE 기록의 공개 시각은 같은 날 01시(한국시간)다. 공개된 공지에는 공격 시작 시점이나 피해 조직 수가 나와 있지 않다.\n\n## 공격에 노출되는 IIS 애플리케이션\n\n취약점을 악용하면 인증을 거치지 않은 공격자가 애플리케이션의 접근 제한을 우회할 수 있다. 마이크로소프트와 CISA는 ASP.NET Forms 인증과 구성 파일에 정의된 접근 제한을 사용하는 애플리케이션을 악용 조건으로 명시했다. 침해가 성공하면 애플리케이션 구성에 따라 보호된 데이터나 기능에 접근하거나 서버에서 코드를 실행할 수 있다. 마이크로소프트는 이 취약점을 CVSS 3.1 기준 8.1점으로 평가하고 실제 악용을 확인했다. CISA의 실제 악용 취약점 목록(KEV)에도 등재됐다.\n\n## Windows 긴급 업데이트와 재시작 확인\n\n운영자는 인터넷에서 접근할 수 있는 IIS 서버와 중요 업무 애플리케이션을 운영하는 서버부터 Windows 버전에 맞는 긴급 업데이트를 적용한다. Windows Server 2025의 경우 Microsoft가 안내한 패키지는 KB5143580이며 설치 후 OS 빌드는 26100.34034다. 재시작한 뒤 설치 여부를 확인하고, 별도 .NET Framework 보안 업데이트의 적용 상태도 점검한다. 패치 전에 침해가 의심되는 ASP.NET 서버는 로그를 보존하고 ASP.NET 머신 키 등 비밀정보의 노출 여부를 조사한다. 노출된 키는 공급사 지침에 따라 교체한다.\n\n[X 원문](https://x.com/msftsecresponse/status/2131106968961991013) · [MSRC 대응 지침](https://www.microsoft.com/en-us/msrc/blog/2026/12/customer-guidance-for-the-out-of-band-iis-security-update-cve-2026-105519) · [Windows Server 2025 업데이트](https://support.microsoft.com/en-us/servicing/os/windows-server/2026/12/kb5143580-windows-server-2025-security-update) · [공식 CVE 기록](https://www.cve.org/CVERecord?id=CVE-2026-105519) · [CISA KEV 목록](https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-105519) · [캐나다 사이버보안센터 권고](https://www.cyber.gc.ca/en/alerts-advisories/microsoft-security-advisory-av26-1260)"}]},{"date":"2026-12-09","entries":[{"id":"microsoft-dotnet-nemesiis-cve-2026-142748","title":"마이크로소프트, IIS에서 악용 시도가 관측된 .NET Framework 취약점 수정","sourceUrl":"https://x.com/OpenAI/status/2130429982266843333","summary":"OpenAI와 Searchlight Cyber가 Microsoft에 신고한 .NET Framework 취약점(CVE-2026-142748)의 보안 업데이트가 공개됐다. 같은 날 보안 연구진은 이 취약점을 겨냥한 악용 시도를 관측했다.","memo":"OpenAI(@OpenAI)는 12월 9일 07시 31분(한국시간) X에서 Searchlight Cyber가 발견한 Windows의 .NET Framework 취약점을 Microsoft가 수정했다고 밝혔다. 두 팀은 Exchange Server와 SharePoint Server에 미치는 영향을 시험 환경에서 확인하고 Microsoft에 알렸다. Microsoft는 미국 현지 날짜 12월 8일 정기 보안 업데이트에 수정 사항을 포함했다.\n\n## 영향 범위와 실제 공격 시도 관측\n\nCVE-2026-142748은 IIS에서 클래식 ASP.NET을 실행하는 .NET Framework의 원격 코드 실행 취약점이다. Microsoft 공지의 심각도는 CVSS 3.1 기준 9.8점이다. Exchange와 SharePoint 외에도 취약한 .NET Framework에서 클래식 ASP.NET을 사용하는 IIS 서비스가 영향을 받을 수 있다. GreyNoise는 한국시간 12월 9일 16시 08분 자체 관측망에서 첫 악용 시도를 확인했다고 밝혔다. 이 시각은 GreyNoise의 관측 기준이며, 그 기록만으로 개별 운영 서버의 침해 성공이나 정보 유출을 확인할 수는 없다.\n\n## IIS 서버별 .NET 보안 업데이트와 침해 흔적 점검\n\n운영자는 인터넷에 노출된 IIS 서버를 우선 파악하고 Windows와 .NET Framework 버전에 해당하는 12월 보안 업데이트를 적용한다. Exchange나 SharePoint가 설치된 서버도 .NET Framework 업데이트 여부를 확인하고 필요한 재시작을 마친 뒤 설치 결과를 점검한다. 패치 전 노출된 서버는 웹·보안 로그에 비정상적인 실행이나 접근이 있었는지 조사한다. 침해가 확인되면 사고 대응 절차에 따라 노출된 자격 증명과 키를 교체한다.\n\n[X 원문](https://x.com/OpenAI/status/2130429982266843333) · [OpenAI 공동 대응 기록](https://openai.com/index/vulnerability-response-with-ai/) · [Microsoft 보안 업데이트](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748) · [Microsoft 배포 지침](https://techcommunity.microsoft.com/blog/azurenetworksecurityblog/addressing-nemesiis-cve-2026-142748-upgrade-guidance-and-azure-waf-mitigations/4580359) · [GreyNoise 관측 기록](https://www.greynoise.io/category/vulnerabilities)"}]},{"date":"2026-12-08","entries":[{"id":"cisa-exchange-owa-kev-cve-2026-145693","title":"CISA, 실제 악용된 Exchange 웹메일 취약점을 KEV에 등재","sourceUrl":"https://x.com/CISACyber/status/2130034871196152068","summary":"미국 CISA가 온프레미스 Exchange Server의 웹메일 취약점(CVE-2026-145693)을 실제 악용 목록에 추가했다. 운영자는 영구 패치가 나오기 전까지 Microsoft의 긴급 완화 조치가 서버별로 적용됐는지 확인해야 한다.","memo":"미국 사이버보안·인프라보안국(CISA)의 공식 계정(@CISACyber)이 12월 8일 05시 21분(한국시간) X에서 CVE-2026-145693을 실제 악용이 확인된 취약점 목록(KEV)에 추가했다고 발표했다. CISA의 목록 공개 기록은 한국시간 12월 8일 02시 52분이며, Microsoft가 취약점과 악용 확인 사실을 처음 공개한 시점은 한국시간 12월 7일 01시다.\n\n## 실제 악용이 확인된 웹메일 취약점의 영향 범위\n\nMicrosoft가 심각도 9.3(CVSS 3.1)으로 평가한 이 취약점은 Exchange 웹메일(OWA)과 관련돼 있다. 공격에 성공하면 공격자가 로그인한 이용자의 웹메일 세션에서 메일을 읽거나 그 이용자 이름으로 보낼 수 있다. Microsoft는 온프레미스 Exchange Server Subscription Edition(SE)이 설치된 업데이트 수준과 관계없이 영향을 받고, 클라우드 서비스인 Exchange Online은 영향 범위에서 제외된다고 밝혔다. CISA는 실제 악용 근거를 바탕으로 등재했고, KEV에 미국 연방 민간 행정기관의 조치 기한을 12월 10일로 명시했다. 공개 자료에서 피해 조직 수와 유출 규모는 확인되지 않았다.\n\n## 긴급 완화가 적용됐는지 서버별로 확인\n\n12월 8일 21시(한국시간) 기준 Microsoft가 안내한 대응은 긴급 완화 조치다. 2026년 6월 이후 업데이트가 설치된 SE 서버에서 Exchange Emergency Mitigation Service를 사용할 수 있다. 운영자는 Exchange Health Checker로 OWA를 제공하는 각 서버의 적용 상태를 확인한다. 이전에 같은 완화 조치의 자동 적용을 차단한 서버는 차단 설정도 점검한다. 자동 적용이 어려운 환경은 Microsoft가 안내하는 최신 온프레미스 완화 도구(EOMT)를 사용하고, 영구 보안 업데이트가 공개되면 적용한다. Internet Explorer와 Edge의 IE 모드에서는 이 완화 조치가 웹메일 세션을 보호하지 않으므로 해당 접속 경로도 점검한다.\n\n[X 원문](https://x.com/CISACyber/status/2130034871196152068) · [CISA KEV 목록](https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-145693) · [Microsoft 대응 지침](https://techcommunity.microsoft.com/blog/exchange/addressing-the-exchange-server-december-2026-vulnerability-cve-2026-145693/4579588) · [공식 CVE 기록](https://www.cve.org/CVERecord?id=CVE-2026-145693) · [CERT-EU 권고](https://cert.europa.eu/publications/security-advisories/2026-023/)"}]},{"date":"2026-12-07","entries":[{"id":"bebop-settlement-incident-20261207","title":"Bebop, 결제 계약 서명 검증 결함 악용 공개","sourceUrl":"https://x.com/bebop_dex/status/2129674584764891244","summary":"Bebop은 결제 스마트 계약의 서명 검증 결함이 실제 악용돼 시장조성 업체 두 곳이 영향을 받았다고 밝혔다. 일반 이용자 지갑과 토큰 사용 권한은 이번 공격에 노출되지 않았다는 것이 회사의 설명이다.","memo":"온체인 거래 서비스 Bebop의 공식 계정(@bebop_dex)이 12월 7일 05시 29분(한국시간) X에서 결제 스마트 계약 공격을 공개했다. Bebop이 밝힌 공격 발생일은 12월 5일이다. 회사는 첫 신고를 받은 뒤 20분 이내에 모든 서비스를 일시 중단하고, 영향받은 시장조성 업체와 보안 사고 대응 조직 SEAL 911에 연락했다고 밝혔다.\n\n## 시장조성 업체 피해 규모와 자산 동결\n\nBebop의 결제 계약은 거래 조건에 붙은 서명을 확인한 뒤 토큰을 이전한다. 회사는 공격자가 이 검증 과정의 결함을 악용해 가격과 유동성을 공급하는 시장조성 업체 두 곳에 피해를 줬다고 밝혔다. Bebop이 발표하고 SlowMist가 인용한 피해 규모는 약 530만 달러이며, 이 가운데 524만 달러가 동결됐다고 한다. 동결 자산의 반환 여부와 최종 손실 규모는 추가 확인이 필요하다. Bebop은 일반 이용자의 지갑과 토큰 사용 권한, Bebop Options·RFQA·BopAMM의 자금이 공격에 노출되지 않았다고 설명했다.\n\n## 거래 재개 전 서비스와 계약 확인\n\nBebop은 공개 당시 Options를 재개했다고 밝혔으며, RFQA와 BopAMM의 재개 시각은 제시하지 않았다. 12월 7일 18시 직전(한국시간) 공식 상태 기록에서는 거래 앱과 RFQ API의 6개 네트워크 모니터가 모두 중단 상태였고, 토큰 목록과 거래 내역 조회는 정상으로 표시됐다. 이용자와 연동 운영자는 거래를 다시 보내기 전에 이용하는 기능과 네트워크 상태를 확인할 수 있다. 시장조성 업체는 관련 거래와 서명 기록을 보존하고, Bebop의 공식 연락 창구에서 수정된 계약과 권한 설정을 확인한 뒤 연동을 재개하는 편이 좋다.\n\n[X 원문](https://x.com/bebop_dex/status/2129674584764891244) · [Bebop 결제 계약 문서](https://docs.bebop.xyz/core-concepts/settlement-smart-contracts) · [Bebop 공식 서비스 상태](https://status.bebop.xyz/status/all) · [SlowMist 사고 기록](https://hacked.slowmist.io/?id=8e17eb70-9d20-46d6-8b3a-2e3c9b2f0c45)"}]},{"date":"2026-12-06","entries":[{"id":"openai-anthropic-crypto-statement-20261206","title":"OpenAI·Anthropic, 현행 암호 기술 일부의 수학적 약점 발견 공개","sourceUrl":"https://x.com/OpenAI/status/2129265016436334731","summary":"두 회사는 미공개 모델을 시험하는 과정에서 현행 암호 기술 일부의 약점을 각각 발견했다고 밝혔다. 양사는 자체 시스템의 양자내성암호 전환을 2027년 상반기로 앞당겼다.","memo":"OpenAI(@OpenAI)와 Anthropic(@AnthropicAI)이 12월 6일 02시 21분(한국시간) X에서 암호 기술에 관한 공동성명을 각각 공개했다. 양사 공식 웹사이트에는 12월 5일자로 올라왔다. 두 회사는 각각 미공개 모델을 시험하다 인터넷에서 쓰이는 일부 암호 기술의 수학적 약점을 발견해 미국 정부에 알렸다고 밝혔다.\n\n## 발견 내용과 공개된 위험 평가\n\n양사 성명은 기존 암호 기술의 바탕이 되는 수학에서 약점을 발견했다고 설명했다. 영향을 받는 알고리즘의 목록과 세부 연구 방법은 공개하지 않았다. 양사는 이번 발견이 NIST의 양자내성암호 표준에 영향을 주지 않으며 일반 대중에 대한 즉각적인 위협으로 평가하지 않는다고 밝혔다. 12월 2일 미국 국가사이버국장실(ONCD)·NSA·CISA 공동성명도 일부 현행 암호 기술에 영향을 미치는 연구 결과를 보고받았다고 확인했다. 구체적인 시스템의 영향은 후속 공개 자료를 확인해야 한다.\n\n## 암호 기술을 쓰는 곳부터 파악할 것\n\nOpenAI와 Anthropic은 자체 시스템의 양자내성암호 전환을 2027년 상반기로 앞당기고, 핵심 시스템은 그보다 먼저 마치겠다고 밝혔다. 시스템 운영자는 NIST 전환 지침에 따라 키 교환과 전자서명이 쓰이는 서비스, 인증서와 암호 라이브러리를 목록으로 정리할 수 있다. 장기간 보호해야 하는 데이터를 다루는 시스템을 우선 검토하고, 공급사가 지원하는 전환 옵션과 기존 클라이언트의 호환성을 함께 확인하는 편이 좋다.\n\n[X 원문 — OpenAI](https://x.com/OpenAI/status/2129265016436334731) · [X 원문 — Anthropic](https://x.com/AnthropicAI/status/2129264898932899987) · [양사 공동성명](https://openai.com/index/joint-statement-recent-advances-cryptography/) · [미국 정부 공동성명](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/) · [NIST 양자내성암호 전환 지침](https://csrc.nist.gov/pubs/ir/8547/final)"}]},{"date":"2026-12-05","entries":[{"id":"chimpers-chmpstr-nft-recovery-20261205","title":"Chimpers, CHMPSTR 계약 공격으로 탈취된 NFT 343개 회수 발표","sourceUrl":"https://x.com/ChimpersHQ/status/2129169034016890990","summary":"Chimpers는 CHMPSTR 전략 계약에서 탈취된 NFT 362개 중 343개를 회수했다고 밝혔다. 대응 전에 19개가 판매됐으며 전략 계약의 매매는 중단 상태로 유지됐다.","memo":"Chimpers 공식 계정(@ChimpersHQ)은 12월 5일 20시 00분(한국시간) X에 CHMPSTR 사고 보고서를 올렸다. 팀이 공개한 시간표에 따르면 같은 날 15시 27분 공격자가 전략 계약이 보유하던 Chimpers NFT를 가져갔고, 팀은 19시 13분 남아 있던 NFT의 회수를 마쳤다.\n\n## CHMPSTR 계약에서 이동한 NFT와 회수 범위\n\n사고는 이더리움에서 NFT를 보유하고 거래하는 CHMPSTR 전략 계약에서 발생했다. Chimpers는 계약 내 기존 보유분 362개가 탈취됐고, 이 중 19개가 대응 전에 판매됐다고 밝혔다. 나머지 343개는 추가 전송을 막은 뒤 Chimpers의 프로젝트 금고로 옮겼다고 보고했다. 거래 내역을 검토한 The Defiant도 기존 보유분에서 빠져나간 Chimpers가 362개라고 집계했다. 회수 수치는 Chimpers의 해당 계약에 관한 발표다.\n\n## 전략 계약의 매매 중단과 보유자 안내\n\nChimpers는 CHMPSTR 전략 계약의 매수·매도를 중단한 상태로 유지하고, 회수한 NFT는 프로젝트 금고에 보관한다고 밝혔다. 팀은 보유자에게 별도 조치를 요청하지 않았으며, 복구나 환불을 제안하는 연락을 경계하고 공식 계정에서 후속 공지를 확인하라고 안내했다. 서비스 운영자는 자기 서비스가 해당 전략 계약과 연동돼 있다면 재개 공지를 확인한 뒤 거래 기능을 다시 열 수 있다.\n\n[X 원문 및 Chimpers 사고 보고서](https://x.com/ChimpersHQ/status/2129169034016890990) · [The Defiant의 이더리움 거래 기록 검토](https://thedefiant.io/news/hacks/nftstrategy-exploit-drains-three-vaults-344-chimpers-frozen)"}]},{"date":"2026-12-04","entries":[{"id":"hydration-runtime-repair-20261204","title":"Hydration, 대출 시장 공격 뒤 런타임 수정과 복구 조치 공개","sourceUrl":"https://x.com/hydration_net/status/2128623752640352500","summary":"Hydration은 공격에 악용된 런타임 결함을 수정하고, 출금 제한 장치로 확보한 자금으로 공격 과정에서 발생한 차입금을 상환했다고 밝혔다.","memo":"폴카닷 기반 금융 프로토콜 Hydration(@hydration_net)은 12월 4일 07시 53분(한국시간) X에서 12월 3일 대출 시장 공격에 대한 복구 조치를 공개했다. 공격 대응 과정에서 중단한 기능을 다시 열기 위해 런타임을 수정했으며, 대출 시장의 유동성을 회복하는 조치도 적용했다고 밝혔다.\n\n## 런타임 수정과 대출 시장의 부분 복구\n\nHydration의 거버넌스 기록은 12월 3일 SPY 자산의 가격이 조작돼 대출 시장에서 자금이 빠져나갔다고 설명한다. 팀은 원인으로 지목한 Substrate의 이더리움 가상 머신(EVM) 호환 계층 Frontier를 수정했다. 보안 수정이 담긴 런타임 463 적용 안건과 압류 자산으로 공격 과정에서 발생한 차입금을 상환하는 안건은 모두 실행 상태로 기록됐다. Hydration은 상환 이후 대출 시장 유동성과 차입 금리가 정상화됐다고 설명했다. 외부로 이동한 자금의 전체 회수 여부는 이 발표 이후에도 확인이 필요했다.\n\n## 입출금과 대출 재개 조건 확인\n\nHydration은 발표 당시 EVM 작동, 입금과 외부 전송을 감시 기간에 낮아진 한도로 재개할 계획이라고 밝혔다. 이용자는 거래를 보내기 전에 이용하려는 기능과 자산별 한도를 공식 공지에서 확인하고, 대출 포지션이 있다면 담보 상태와 출금 가능 여부를 확인할 수 있다. 연동 운영자는 자동 전송이나 대출을 재개할 때 각 기능의 한도와 중단 상태를 따로 확인한다.\n\n[X 원문](https://x.com/hydration_net/status/2128623752640352500) · [런타임 463 적용 기록](https://hydration.subsquare.io/referenda/470) · [차입금 상환 기록](https://hydration.subsquare.io/referenda/471) · [Hydration 릴리스](https://github.com/galacticcouncil/hydration-node/releases/tag/v57.0.0)"}]},{"date":"2026-12-03","entries":[{"id":"apechain-exploit-pause-20261203","title":"에이프체인, 취약점 악용으로 네트워크 중단…1억 3,800만 APE 이동 확인","sourceUrl":"https://x.com/apecoin/status/2128238314461577236","summary":"에이프코인이 에이프체인 취약점 악용과 네트워크 중단을 공식 확인했다. 공개 거래 기록에는 이더리움으로 1억 3,800만 APE를 보내는 브리지 전송이 남아 있다.","memo":"에이프코인 공식 계정(@apecoin)이 12월 3일 06시 22분(한국시간) X에서 에이프체인(ApeChain)에서 취약점이 악용됐으며 대응을 위해 네트워크를 중단했다고 밝혔다.\n\n## 거래 기록에서 확인된 APE 이동\n\n에이프체인 탐색기 ApeScan에는 한국시간 12월 3일 03시 03분에 1억 3,800만 APE를 이더리움으로 보내는 브리지 거래가 기록돼 있다. 유가랩스(Yuga Labs)의 블록체인 담당자도 같은 날 X에서 에이프체인의 자체 수익 배분 기능에 생긴 결함이 악용됐다고 설명했다.\n\n1억 3,800만 APE는 거래 기록에서 확인한 전송 수량이다. 최종 금전 피해를 산정하려면 실제 매각과 회수 내역까지 확인해야 한다.\n\n## 네트워크와 거래소의 재개 여부를 각각 확인할 것\n\n빗썸은 12월 3일 오전 APE 입출금 중단을 공지했다. 네트워크가 거래 처리를 재개하는 시점과 각 거래소가 입출금을 다시 여는 시점은 다를 수 있다. 이용자는 송금 전에 이용 중인 거래소가 해당 네트워크의 입출금을 재개했는지 확인한다. 중단 전후에 보낸 거래가 있다면 거래 ID를 보관해 탐색기와 거래소 공식 지원 창구에서 처리 상태를 확인할 수 있다.\n\n[X 원문 — 에이프코인 공식 중단 공지](https://x.com/apecoin/status/2128238314461577236) · [ApeScan 브리지 전송 기록](https://apescan.io/tx/0xee4ab556e8073393ee779d7381fed7528e520bf47f3e4145d56f643ac6cde949) · [빗썸 입출금 중단 공지](https://feed.bithumb.com/notice/1656013)"}]},{"date":"2026-12-02","entries":[{"id":"fusionist-endurance-recovery-20261202","title":"퓨저니스트, 엔듀런스 복구 하드포크 진행…무단 발행 ACE는 교환 제외","sourceUrl":"https://x.com/fusionistio/status/2127993940771217673","summary":"퓨저니스트가 브리지 침해 이후 엔듀런스 메인넷 하드포크를 진행한다고 밝혔다. 사고 때 무단 발행된 ACE는 새 토큰으로 교환할 수 없다.","memo":"퓨저니스트(@fusionistio)가 12월 2일 14시 11분(한국시간) X에 엔듀런스 메인넷 하드포크를 진행 중이라고 공지했다. 한국시간 11월 23일 알려진 브리지 침해 이후 진행된 복구 작업이다.\n\n## 메인넷 복구와 토큰 교환 범위\n\n프로젝트는 12월 1일 BNB Smart Chain에서 새 ACE 계약으로의 이전을 마쳤다고 발표했다. 공격 직전의 잔액 기록을 기준으로 대상 보유분에 새 토큰을 1대1로 배정했다. 12월 2일 공지에서는 사고 중 무단 발행된 ACE가 이전 대상에서 제외됐고, 중앙화 거래소와 탈중앙화 거래소 중 어디에서 매수했더라도 새 토큰으로 교환할 수 없다고 설명했다.\n\n두 공지는 각각 BNB Smart Chain의 토큰 이전과 엔듀런스 메인넷 복구를 다룬다. 12월 2일 공지는 하드포크 진행을 알렸다. 메인넷 복구 완료 시각과 거래소별 입출금 재개 여부는 각각의 후속 공지에서 확인해야 한다.\n\n## 거래소별 입출금 상태와 이전 대상을 확인할 것\n\n빗썸은 사고 직후 ACE 입출금과 거래의 일시 중단을 공지했다. 네트워크 복구 공지와 거래소의 재개 공지는 발표 시점이 다를 수 있으므로, 송금하기 전에 이용하는 거래소가 현재 어느 네트워크의 입출금을 지원하는지 확인해야 한다. 이전 대상인지 불확실한 보유분이 있다면, 거래 기록을 보관하고 프로젝트나 거래소의 공식 지원 창구에서 확인할 필요가 있다.\n\n[X 원문 — 퓨저니스트 12월 2일 복구 공지](https://x.com/fusionistio/status/2127993940771217673) · [퓨저니스트 12월 1일 계약 이전 공지](https://x.com/fusionistio/status/2127657136851402795) · [빗썸 사고 대응 공지](https://feed.bithumb.com/notice/1655759)"}]},{"date":"2026-12-01","entries":[{"id":"canada-nexcol-breach-20261201","title":"캐나다 외교부, 수출 허가 시스템 NEXCOL 침해 공개","sourceUrl":"https://x.com/AnitaAnandMP/status/2127593927578714204","summary":"캐나다 외교부가 NEXCOL 침해를 확인하고 서비스 복구와 영향 이용자 통지 방침을 공개했다. 어떤 정보가 열람되거나 유출됐는지는 밝히지 않았다.","memo":"캐나다 외교부 장관 아니타 아난드(@AnitaAnandMP)가 12월 1일 11시 41분(한국시간) X에 온라인 수출 통제 시스템 NEXCOL 침해 성명을 올렸다. 같은 성명은 캐나다 정부 사이트에 오타와 현지 날짜인 11월 30일로 실렸다.\n\n## 침해가 확인된 범위와 서비스 복구\n\nNEXCOL은 수출 허가증과 관련 증명서를 신청하고 처리하는 시스템이다. 외교부는 성명에서 11월 25일 침해를 인지했고, 보호 조치를 적용하고 복구 전 검증을 마치는 동안 서비스를 일시 중단했다고 밝혔다. 모든 NEXCOL 서비스는 11월 28일 복구됐다고 설명했다.\n\n캐나다 정부 최고정보책임자실은 정부 네트워크의 비인가 활동에 AI 기반 도구가 쓰인 것으로 보인다고 밝혔다. 두 성명은 도구의 구체적인 역할과 NEXCOL에서 열람되거나 유출된 자료의 범위를 공개하지 않았다.\n\n## 이용자 통지는 공식 창구에서 확인할 것\n\n아난드 장관은 담당자에게 영향받은 이용자에게 연락하도록 지시했다. 수출 허가 업무를 맡은 담당자가 사고 관련 연락을 받으면, 메시지 속 링크 대신 공식 NEXCOL 포털을 직접 열어 도움말에 표시된 지원 창구로 진위를 확인하는 편이 안전하다. 안내를 받았다면 해당 신청 건과 조직 내부 기록을 대조해 후속 조치를 판단한다.\n\n[X 원문 — 아니타 아난드](https://x.com/AnitaAnandMP/status/2127593927578714204) · [캐나다 외교부 공식 성명](https://www.canada.ca/en/global-affairs/news/2026/11/statement-by-minister-of-foreign-affairs-on-cyber-security-breach.html) · [캐나다 정부 최고정보책임자실 성명](https://www.canada.ca/en/treasury-board-secretariat/news/2026/11/statement-from-the-office-of-the-chief-information-officer-of-the-government-of-canada-on-cyber-threat-activity.html) · [NEXCOL 공식 포털 및 지원 창구](https://www.nexcol-nceel.canada.ca/en/Home-Accueil)"}]}]}
title: "2026년 12월 보안 이슈 스크랩"
category: "documentation"
date: "2026-12-01"
summary: "2026년 12월 · 15일 기록 · 보안 이슈 15건"
tags: ["보안이슈","X스크랩"]
status: "published"
fontSize: 18
pinned: false
updated: "2026-12-18"
---

# 2026년 12월 보안 이슈 스크랩

X에서 찾은 보안 소식과 원문을 날짜별로 기록합니다.

## 2026-12-18

### 실제 악용된 Barracuda 메일 보안 장비 취약점, CISA KEV에 등재

미국 사이버보안·인프라보안국(CISA)이 실제 공격에 쓰인 Barracuda Email Security Gateway 취약점 CVE-2026-151754를 목록에 추가하면서 패치와 침해 점검을 권고했다.

[원문 보기](<https://x.com/CISACyber/status/2133662116192088131>)

메모:

CISA 공식 계정(@CISACyber)은 12월 18일 05시 34분(한국시간) X에서 Barracuda Email Security Gateway(ESG)의 CVE-2026-151754를 실제 악용 취약점 목록(KEV)에 추가했다고 밝혔다. 공식 카탈로그는 같은 날 05시 04분 공개됐으며, 미국 연방 민간 행정기관의 조치 기한은 12월 20일이다.

## 일부 메일 보안 장비에서 침해 확인

Barracuda는 공급사 공지 기준 12월 16일에 취약점을 공개하고 패치 BNSF-40690을 안내했다. 공식 CVE 기록은 12월 17일 04시 30분(한국시간)에 처음 공개됐다. 취약한 ESG 웹 인터페이스에 접근할 수 있으면 로그인 없이 장비에서 명령을 실행할 수 있다. Barracuda는 일부 장비에 대한 조사에서 최고 관리자(root) 권한 획득, 악성 파일 설치, 로그 삭제를 관측했다고 밝혔다. 피해 장비의 정확한 수와 데이터 유출 여부는 공개 자료에서 확인되지 않았다.

## 패치 적용 여부와 기존 침해 흔적 확인

ESG 운영자는 펌웨어 9.2.x·9.3.x·9.4.x 장비에 BNSF-40690이 적용됐는지 확인한다. 자동 업데이트를 사용하는 장비도 적용 여부를 확인하고, 9.1.x 이하 장비는 공급사가 지정한 9.4.0.033으로 업그레이드한다. 이전에 침해된 장비에는 공격자가 만든 파일이나 설정이 남아 있을 수 있다. 패치와 함께 낯선 파일이나 예약 작업, 설명되지 않는 로그 공백을 점검하고, 침해가 의심되면 관련 기록을 보존한 뒤 Barracuda 지원팀에 연락한다.

[X 원문](https://x.com/CISACyber/status/2133662116192088131) · [CISA 등재 공지](https://www.cisa.gov/news-events/alerts/2026/12/17/cisa-adds-three-known-exploited-vulnerabilities-catalog) · [Barracuda 패치 안내](https://trust.barracuda.com/security/cve-2026-151754) · [아일랜드 NCSC 권고](https://www.ncsc.gov.ie/pdfs/2612170301_CVE-2026-151754.pdf)

## 2026-12-17

### CISA, 실제 악용된 Cisco 방화벽 VPN 취약점을 KEV에 등재

미국 사이버보안·인프라보안국(CISA)이 실제 악용이 확인된 취약점 22건을 목록에 추가했으며, 이 중 Cisco Secure Firewall ASA·FTD의 원격 접속 VPN 취약점 CVE-2026-131524가 포함됐다.

[원문 보기](<https://x.com/CISACyber/status/2133311443428647192>)

메모:

CISA의 보안 공식 계정(@CISACyber)은 12월 17일 06시 20분(한국시간) X에서 실제 악용 취약점 목록(KEV)에 CVE 22건을 추가했다고 밝혔다. X 게시물이 연결한 CISA 카탈로그와 같은 갱신의 공식 공지에서 Cisco 방화벽 VPN 취약점 CVE-2026-131524의 등재를 확인했다. CISA는 미국 연방 민간 행정기관의 조치 기한을 12월 19일로 지정했다.

## 실제 악용 확인과 공개 시점

Cisco는 12월 17일 01시(한국시간) 최초 공개한 권고에서 보안 대응팀이 11월에 이 취약점의 실제 악용을 인지했다고 밝혔다. 영향 범위는 취약한 ASA 또는 FTD 버전을 사용하면서 SSL VPN 또는 클라이언트 서비스가 켜진 IKEv2 원격 접속 VPN을 운영하는 장비다. 악용에 성공하면 장비가 중단되거나 관리자 권한으로 코드가 실행될 수 있다. Cisco는 이번 공지에서 피해 장비 수나 데이터 유출 여부를 공개하지 않았다.

## VPN 설정과 수정 버전 확인

운영자는 장비의 ASA·FTD 버전과 원격 접속 VPN 설정을 대조하고, 외부에서 접속 가능한 영향 장비부터 Cisco Software Checker로 수정 버전을 확인해 적용할 수 있다. Cisco에 따르면 이 취약점의 수정은 9월 보안 강화 릴리스에 포함돼 있으며, 별도의 우회 조치는 안내되지 않았다. 이미 노출됐던 장비는 패치와 함께 장애·재부팅 기록과 설명되지 않는 설정 변경을 검토하고, 침해가 의심되면 관련 로그를 보존한 뒤 사고 대응 절차에 따라 조사한다.

[X 원문](https://x.com/CISACyber/status/2133311443428647192) · [CISA 등재 공지](https://www.cisa.gov/news-events/alerts/2026/12/16/cisa-adds-22-known-exploited-vulnerabilities-catalog) · [Cisco 보안 권고 및 수정 버전 확인](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV)

## 2026-12-15

### Dymension 허브에서 약 37만 9천 달러 규모의 브리지 자산 탈취

Dymension은 일부 허브 계정과 유동성 풀에서 USDC·USDT·WETH가 탈취됐다고 밝혔다. 팀은 추가 피해를 막기 위해 체인 간 전송 처리의 일부를 긴급 차단했다.

[원문 보기](<https://x.com/dymension/status/2132611392121278973>)

메모:

Dymension 공식 계정(@dymension)은 12월 15일 07시 59분(한국시간) X에서 같은 날 03시 13분경 허브에서 공격이 시작됐다고 밝혔다. 다른 체인에서 브리지를 통해 옮겨 온 USDC·USDT·WETH가 일부 허브 계정과 유동성 풀에서 빠져나갔다. 팀이 발표한 유출 규모는 약 37만 9천 달러다.

## 피해가 확인된 허브 계정과 유동성 풀

Anceta Research는 허브의 공개 거래 기록을 독립적으로 검토해 자산이 빠져나간 허브 계정이 786개이며, 이 중 3개가 유동성 풀이라고 집계했다. 이 수치는 블록체인 계정 수를 기준으로 한다. Anceta의 달러 환산액은 약 38만 1천 달러였다. Dymension은 DYM과 스테이킹 자산, 개별 RollApp에 보관된 자금은 이번 공격의 영향 범위에서 제외된다고 밝혔다.

## 긴급 차단 이후 전송 상태와 복구 공지 확인

Dymension은 공격 경로를 식별한 뒤 eIBC 긴급 차단을 실행했다고 밝혔다. 공개 거래 기록에는 12월 15일 06시 32분(한국시간) 허브의 전송 확정 처리 일부를 중단한 기록이 남아 있다. 이용자는 지연된 전송을 다시 요청하기 전에 기존 거래가 어느 단계에 있는지 확인할 수 있다. 연동 운영자는 전송이 최종 확정됐는지 대조하고 공식 재개 공지에 맞춰 자동 처리를 다시 켜는 편이 좋다. 팀은 후속 사고 분석과 복구 계획을 예고했다. 자산 반환과 보상 여부는 후속 공식 공지에서 확인해야 한다.

[X 원문](https://x.com/dymension/status/2132611392121278973) · [허브의 긴급 차단 거래 기록](https://www.mintscan.io/dymension/tx/931A1F1DC8DD9DCF450AD5D9AC13143FB762541CC053D6FA9A57817BC876D657) · [Anceta의 공개 거래 분석](https://anceta.com/research/dymension-hub-exploit-786-accounts-traced)

## 2026-12-13

### 체코 내무부, 사이버 공격으로 중단된 시민 포털·디지털 신분증 앱 복구

체코 내무부는 사이버 공격에 대응해 중단한 시민 포털과 디지털 신분증 앱 eDoklady의 운영을 재개했다고 밝혔다. 난민·이민 업무의 일부 제한은 이어진다.

[원문 보기](<https://x.com/vnitro/status/2131821258064957753>)

메모:

체코 내무부(@vnitro)는 12월 13일 03시 39분(한국시간) X에서 시민 포털(Portál občana)과 디지털 신분증 앱(eDoklady)이 정상 작동하며 이용 제한이 해제됐다고 밝혔다. 체코 현지시간으로는 12월 12일 저녁 발표다. 내무부는 현지시간 12월 10일 사이버 공격을 탐지한 뒤 예방 조치로 관련 시스템을 연결망에서 분리했다.

## 시민 포털과 디지털 신분증 앱의 복구 범위

체코 디지털정보청(DIA)은 내무부의 기반 시스템이 분리되면서 시민 포털, 공공행정 포털, eDoklady가 함께 중단됐다고 밝혔다. DIA는 12월 13일 02시 18분(한국시간) 세 서비스의 접근을 순차적으로 다시 열고 있다고 알렸다. 이후 내무부는 시민 포털과 eDoklady 두 서비스의 정상화까지 확인했다. 이 발표에서 확인한 범위는 두 서비스의 운영 상태다. 개인정보 유출 여부와 공격 경로는 공개 자료에서 확정되지 않았다.

## 온라인 민원과 이민 업무 이용 전 확인할 사항

이용자는 시민 포털이나 eDoklady 공식 페이지에서 필요한 기능을 확인할 수 있다. 중단 전에 민원을 제출했다면 다시 접수하기 전에 포털의 처리 상태를 확인하는 편이 좋다. 내무부는 난민·이민 담당 부서의 일부 업무는 다음 주에도 제한되며, 긴급 민원을 맡을 프라하 창구와 외국인 문의 전화 운영을 준비 중이라고 별도로 안내했다. 방문이 필요한 경우 운영 중인 창구와 접수 방법을 내무부 공지에서 먼저 확인한다.

[X 원문](https://x.com/vnitro/status/2131821258064957753) · [디지털정보청의 초기 중단 공지](https://x.com/agentura_dia/status/2131075178360905752) · [디지털정보청의 순차 재개 공지](https://x.com/agentura_dia/status/2131800926361194615) · [체코 총영사관 사고 안내](https://mzv.gov.cz/toronto/en/visa_and_consular_services/miscellaneous/cyberattack_on_the_information_systems.html?force_format=mobile) · [내무부의 이민 업무 안내](https://x.com/vnitro/status/2131766224866439523) · [시민 포털](https://obcan.portal.gov.cz/) · [eDoklady](https://edoklady.gov.cz/)

## 2026-12-12

### 미국 메릴랜드주, 실업보험 사이버 사고 대응에 비상사태 선포

실업보험 포털 BEACON의 중단이 이어지자 메릴랜드주가 사이버 사고 대응을 위한 비상사태를 선포했다. 주 노동부는 중단 기간에 접수하지 못한 신청을 소급 처리할 방안을 마련하고 있다.

[원문 보기](<https://x.com/GovWesMoore/status/2131465069795926390>)

메모:

미국 메릴랜드주 웨스 무어 주지사(@GovWesMoore)는 12월 12일 04시 04분(한국시간) X에서 사이버 사고 대응을 위해 비상사태 명령에 서명했다고 밝혔다. 행정명령에 적힌 서명일은 현지시간 12월 11일이다. 주 노동부 대변인에 따르면 실업보험 포털 BEACON을 내린 시점은 현지시간 12월 8일 저녁이었다.

## 포털 중단과 비상사태 명령의 범위

주 노동부와 정보기술부는 이용자 데이터와 시스템을 보호하기 위해 BEACON을 일시 중단했다. 행정명령 01.01.2026.23은 주 비상관리부에 대응 조정을, 정보기술부에 기술 대응을 맡겼으며 주방위군이 사이버 대응을 지원하도록 했다. 주정부는 여러 주를 겨냥한 사고에 AI가 쓰였다고 설명했다. 메릴랜드 포털에서 AI가 어떻게 쓰였는지와 이용자 정보가 실제로 유출됐는지는 공개 자료에서 확인되지 않았다.

## 실업급여 신청과 주간 자격 확인 안내

BEACON이 닫힌 동안 신규 신청과 주간 자격 확인서 제출이 중단됐다. 주 노동부는 다른 제출 방법과 신규·소급 신청 절차를 마련하고 있으며, 이의 제기와 자료 제출 요청의 기한도 연장하겠다고 안내했다. 포털 재개 시점과 신청 절차는 주 노동부 공식 안내에서 확인할 수 있다. 전화 상담은 일반 문의를 받는다. 주정부는 급여 신청이나 계정 확인을 요구하는 메시지를 받으면 메시지 속 링크 대신 주정부 공식 사이트와 연락처를 이용하라고 당부했다.

[X 원문](https://x.com/GovWesMoore/status/2131465069795926390) · [메릴랜드 주지사실 발표](https://governor.maryland.gov/news/press-releases/governor-moore-declares-state-emergency-protect-marylanders-against-recent-ai-driven-cyber-inc) · [비상사태 행정명령](https://governor.maryland.gov/media/1165) · [주 노동부 BEACON 안내](https://labor.maryland.gov/unemployment-insurance/beacon-cybersecurity-faqs.shtml) · [주 노동부 대변인 답변](https://www.thebanner.com/politics-power/state-government/maryland-unemployment-ai-hack-investigation-C3M7RA7DGNG2PN6GQ5RERS4PJU/)

## 2026-12-11

### 마이크로소프트, 실제 악용된 IIS 취약점 긴급 패치 배포

마이크로소프트가 실제 공격에 악용된 IIS 취약점(CVE-2026-105519)을 수정하는 긴급 Windows 업데이트를 배포했다. 인터넷에 공개된 IIS 서버부터 운영체제에 맞는 업데이트를 적용하고 재시작 후 설치 상태를 확인해야 한다.

[원문 보기](<https://x.com/msftsecresponse/status/2131106968961991013>)

메모:

마이크로소프트 보안 대응 센터(MSRC, @msftsecresponse)는 12월 11일 04시 21분(한국시간) X에서 인터넷 정보 서비스(IIS)의 CVE-2026-105519가 실제 공격에 악용됐으며 정기 배포 일정과 별도로 보안 업데이트를 내놓았다고 밝혔다. 공식 CVE 기록의 공개 시각은 같은 날 01시(한국시간)다. 공개된 공지에는 공격 시작 시점이나 피해 조직 수가 나와 있지 않다.

## 공격에 노출되는 IIS 애플리케이션

취약점을 악용하면 인증을 거치지 않은 공격자가 애플리케이션의 접근 제한을 우회할 수 있다. 마이크로소프트와 CISA는 ASP.NET Forms 인증과 구성 파일에 정의된 접근 제한을 사용하는 애플리케이션을 악용 조건으로 명시했다. 침해가 성공하면 애플리케이션 구성에 따라 보호된 데이터나 기능에 접근하거나 서버에서 코드를 실행할 수 있다. 마이크로소프트는 이 취약점을 CVSS 3.1 기준 8.1점으로 평가하고 실제 악용을 확인했다. CISA의 실제 악용 취약점 목록(KEV)에도 등재됐다.

## Windows 긴급 업데이트와 재시작 확인

운영자는 인터넷에서 접근할 수 있는 IIS 서버와 중요 업무 애플리케이션을 운영하는 서버부터 Windows 버전에 맞는 긴급 업데이트를 적용한다. Windows Server 2025의 경우 Microsoft가 안내한 패키지는 KB5143580이며 설치 후 OS 빌드는 26100.34034다. 재시작한 뒤 설치 여부를 확인하고, 별도 .NET Framework 보안 업데이트의 적용 상태도 점검한다. 패치 전에 침해가 의심되는 ASP.NET 서버는 로그를 보존하고 ASP.NET 머신 키 등 비밀정보의 노출 여부를 조사한다. 노출된 키는 공급사 지침에 따라 교체한다.

[X 원문](https://x.com/msftsecresponse/status/2131106968961991013) · [MSRC 대응 지침](https://www.microsoft.com/en-us/msrc/blog/2026/12/customer-guidance-for-the-out-of-band-iis-security-update-cve-2026-105519) · [Windows Server 2025 업데이트](https://support.microsoft.com/en-us/servicing/os/windows-server/2026/12/kb5143580-windows-server-2025-security-update) · [공식 CVE 기록](https://www.cve.org/CVERecord?id=CVE-2026-105519) · [CISA KEV 목록](https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-105519) · [캐나다 사이버보안센터 권고](https://www.cyber.gc.ca/en/alerts-advisories/microsoft-security-advisory-av26-1260)

## 2026-12-09

### 마이크로소프트, IIS에서 악용 시도가 관측된 .NET Framework 취약점 수정

OpenAI와 Searchlight Cyber가 Microsoft에 신고한 .NET Framework 취약점(CVE-2026-142748)의 보안 업데이트가 공개됐다. 같은 날 보안 연구진은 이 취약점을 겨냥한 악용 시도를 관측했다.

[원문 보기](<https://x.com/OpenAI/status/2130429982266843333>)

메모:

OpenAI(@OpenAI)는 12월 9일 07시 31분(한국시간) X에서 Searchlight Cyber가 발견한 Windows의 .NET Framework 취약점을 Microsoft가 수정했다고 밝혔다. 두 팀은 Exchange Server와 SharePoint Server에 미치는 영향을 시험 환경에서 확인하고 Microsoft에 알렸다. Microsoft는 미국 현지 날짜 12월 8일 정기 보안 업데이트에 수정 사항을 포함했다.

## 영향 범위와 실제 공격 시도 관측

CVE-2026-142748은 IIS에서 클래식 ASP.NET을 실행하는 .NET Framework의 원격 코드 실행 취약점이다. Microsoft 공지의 심각도는 CVSS 3.1 기준 9.8점이다. Exchange와 SharePoint 외에도 취약한 .NET Framework에서 클래식 ASP.NET을 사용하는 IIS 서비스가 영향을 받을 수 있다. GreyNoise는 한국시간 12월 9일 16시 08분 자체 관측망에서 첫 악용 시도를 확인했다고 밝혔다. 이 시각은 GreyNoise의 관측 기준이며, 그 기록만으로 개별 운영 서버의 침해 성공이나 정보 유출을 확인할 수는 없다.

## IIS 서버별 .NET 보안 업데이트와 침해 흔적 점검

운영자는 인터넷에 노출된 IIS 서버를 우선 파악하고 Windows와 .NET Framework 버전에 해당하는 12월 보안 업데이트를 적용한다. Exchange나 SharePoint가 설치된 서버도 .NET Framework 업데이트 여부를 확인하고 필요한 재시작을 마친 뒤 설치 결과를 점검한다. 패치 전 노출된 서버는 웹·보안 로그에 비정상적인 실행이나 접근이 있었는지 조사한다. 침해가 확인되면 사고 대응 절차에 따라 노출된 자격 증명과 키를 교체한다.

[X 원문](https://x.com/OpenAI/status/2130429982266843333) · [OpenAI 공동 대응 기록](https://openai.com/index/vulnerability-response-with-ai/) · [Microsoft 보안 업데이트](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748) · [Microsoft 배포 지침](https://techcommunity.microsoft.com/blog/azurenetworksecurityblog/addressing-nemesiis-cve-2026-142748-upgrade-guidance-and-azure-waf-mitigations/4580359) · [GreyNoise 관측 기록](https://www.greynoise.io/category/vulnerabilities)

## 2026-12-08

### CISA, 실제 악용된 Exchange 웹메일 취약점을 KEV에 등재

미국 CISA가 온프레미스 Exchange Server의 웹메일 취약점(CVE-2026-145693)을 실제 악용 목록에 추가했다. 운영자는 영구 패치가 나오기 전까지 Microsoft의 긴급 완화 조치가 서버별로 적용됐는지 확인해야 한다.

[원문 보기](<https://x.com/CISACyber/status/2130034871196152068>)

메모:

미국 사이버보안·인프라보안국(CISA)의 공식 계정(@CISACyber)이 12월 8일 05시 21분(한국시간) X에서 CVE-2026-145693을 실제 악용이 확인된 취약점 목록(KEV)에 추가했다고 발표했다. CISA의 목록 공개 기록은 한국시간 12월 8일 02시 52분이며, Microsoft가 취약점과 악용 확인 사실을 처음 공개한 시점은 한국시간 12월 7일 01시다.

## 실제 악용이 확인된 웹메일 취약점의 영향 범위

Microsoft가 심각도 9.3(CVSS 3.1)으로 평가한 이 취약점은 Exchange 웹메일(OWA)과 관련돼 있다. 공격에 성공하면 공격자가 로그인한 이용자의 웹메일 세션에서 메일을 읽거나 그 이용자 이름으로 보낼 수 있다. Microsoft는 온프레미스 Exchange Server Subscription Edition(SE)이 설치된 업데이트 수준과 관계없이 영향을 받고, 클라우드 서비스인 Exchange Online은 영향 범위에서 제외된다고 밝혔다. CISA는 실제 악용 근거를 바탕으로 등재했고, KEV에 미국 연방 민간 행정기관의 조치 기한을 12월 10일로 명시했다. 공개 자료에서 피해 조직 수와 유출 규모는 확인되지 않았다.

## 긴급 완화가 적용됐는지 서버별로 확인

12월 8일 21시(한국시간) 기준 Microsoft가 안내한 대응은 긴급 완화 조치다. 2026년 6월 이후 업데이트가 설치된 SE 서버에서 Exchange Emergency Mitigation Service를 사용할 수 있다. 운영자는 Exchange Health Checker로 OWA를 제공하는 각 서버의 적용 상태를 확인한다. 이전에 같은 완화 조치의 자동 적용을 차단한 서버는 차단 설정도 점검한다. 자동 적용이 어려운 환경은 Microsoft가 안내하는 최신 온프레미스 완화 도구(EOMT)를 사용하고, 영구 보안 업데이트가 공개되면 적용한다. Internet Explorer와 Edge의 IE 모드에서는 이 완화 조치가 웹메일 세션을 보호하지 않으므로 해당 접속 경로도 점검한다.

[X 원문](https://x.com/CISACyber/status/2130034871196152068) · [CISA KEV 목록](https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-145693) · [Microsoft 대응 지침](https://techcommunity.microsoft.com/blog/exchange/addressing-the-exchange-server-december-2026-vulnerability-cve-2026-145693/4579588) · [공식 CVE 기록](https://www.cve.org/CVERecord?id=CVE-2026-145693) · [CERT-EU 권고](https://cert.europa.eu/publications/security-advisories/2026-023/)

## 2026-12-07

### Bebop, 결제 계약 서명 검증 결함 악용 공개

Bebop은 결제 스마트 계약의 서명 검증 결함이 실제 악용돼 시장조성 업체 두 곳이 영향을 받았다고 밝혔다. 일반 이용자 지갑과 토큰 사용 권한은 이번 공격에 노출되지 않았다는 것이 회사의 설명이다.

[원문 보기](<https://x.com/bebop_dex/status/2129674584764891244>)

메모:

온체인 거래 서비스 Bebop의 공식 계정(@bebop_dex)이 12월 7일 05시 29분(한국시간) X에서 결제 스마트 계약 공격을 공개했다. Bebop이 밝힌 공격 발생일은 12월 5일이다. 회사는 첫 신고를 받은 뒤 20분 이내에 모든 서비스를 일시 중단하고, 영향받은 시장조성 업체와 보안 사고 대응 조직 SEAL 911에 연락했다고 밝혔다.

## 시장조성 업체 피해 규모와 자산 동결

Bebop의 결제 계약은 거래 조건에 붙은 서명을 확인한 뒤 토큰을 이전한다. 회사는 공격자가 이 검증 과정의 결함을 악용해 가격과 유동성을 공급하는 시장조성 업체 두 곳에 피해를 줬다고 밝혔다. Bebop이 발표하고 SlowMist가 인용한 피해 규모는 약 530만 달러이며, 이 가운데 524만 달러가 동결됐다고 한다. 동결 자산의 반환 여부와 최종 손실 규모는 추가 확인이 필요하다. Bebop은 일반 이용자의 지갑과 토큰 사용 권한, Bebop Options·RFQA·BopAMM의 자금이 공격에 노출되지 않았다고 설명했다.

## 거래 재개 전 서비스와 계약 확인

Bebop은 공개 당시 Options를 재개했다고 밝혔으며, RFQA와 BopAMM의 재개 시각은 제시하지 않았다. 12월 7일 18시 직전(한국시간) 공식 상태 기록에서는 거래 앱과 RFQ API의 6개 네트워크 모니터가 모두 중단 상태였고, 토큰 목록과 거래 내역 조회는 정상으로 표시됐다. 이용자와 연동 운영자는 거래를 다시 보내기 전에 이용하는 기능과 네트워크 상태를 확인할 수 있다. 시장조성 업체는 관련 거래와 서명 기록을 보존하고, Bebop의 공식 연락 창구에서 수정된 계약과 권한 설정을 확인한 뒤 연동을 재개하는 편이 좋다.

[X 원문](https://x.com/bebop_dex/status/2129674584764891244) · [Bebop 결제 계약 문서](https://docs.bebop.xyz/core-concepts/settlement-smart-contracts) · [Bebop 공식 서비스 상태](https://status.bebop.xyz/status/all) · [SlowMist 사고 기록](https://hacked.slowmist.io/?id=8e17eb70-9d20-46d6-8b3a-2e3c9b2f0c45)

## 2026-12-06

### OpenAI·Anthropic, 현행 암호 기술 일부의 수학적 약점 발견 공개

두 회사는 미공개 모델을 시험하는 과정에서 현행 암호 기술 일부의 약점을 각각 발견했다고 밝혔다. 양사는 자체 시스템의 양자내성암호 전환을 2027년 상반기로 앞당겼다.

[원문 보기](<https://x.com/OpenAI/status/2129265016436334731>)

메모:

OpenAI(@OpenAI)와 Anthropic(@AnthropicAI)이 12월 6일 02시 21분(한국시간) X에서 암호 기술에 관한 공동성명을 각각 공개했다. 양사 공식 웹사이트에는 12월 5일자로 올라왔다. 두 회사는 각각 미공개 모델을 시험하다 인터넷에서 쓰이는 일부 암호 기술의 수학적 약점을 발견해 미국 정부에 알렸다고 밝혔다.

## 발견 내용과 공개된 위험 평가

양사 성명은 기존 암호 기술의 바탕이 되는 수학에서 약점을 발견했다고 설명했다. 영향을 받는 알고리즘의 목록과 세부 연구 방법은 공개하지 않았다. 양사는 이번 발견이 NIST의 양자내성암호 표준에 영향을 주지 않으며 일반 대중에 대한 즉각적인 위협으로 평가하지 않는다고 밝혔다. 12월 2일 미국 국가사이버국장실(ONCD)·NSA·CISA 공동성명도 일부 현행 암호 기술에 영향을 미치는 연구 결과를 보고받았다고 확인했다. 구체적인 시스템의 영향은 후속 공개 자료를 확인해야 한다.

## 암호 기술을 쓰는 곳부터 파악할 것

OpenAI와 Anthropic은 자체 시스템의 양자내성암호 전환을 2027년 상반기로 앞당기고, 핵심 시스템은 그보다 먼저 마치겠다고 밝혔다. 시스템 운영자는 NIST 전환 지침에 따라 키 교환과 전자서명이 쓰이는 서비스, 인증서와 암호 라이브러리를 목록으로 정리할 수 있다. 장기간 보호해야 하는 데이터를 다루는 시스템을 우선 검토하고, 공급사가 지원하는 전환 옵션과 기존 클라이언트의 호환성을 함께 확인하는 편이 좋다.

[X 원문 — OpenAI](https://x.com/OpenAI/status/2129265016436334731) · [X 원문 — Anthropic](https://x.com/AnthropicAI/status/2129264898932899987) · [양사 공동성명](https://openai.com/index/joint-statement-recent-advances-cryptography/) · [미국 정부 공동성명](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/) · [NIST 양자내성암호 전환 지침](https://csrc.nist.gov/pubs/ir/8547/final)

## 2026-12-05

### Chimpers, CHMPSTR 계약 공격으로 탈취된 NFT 343개 회수 발표

Chimpers는 CHMPSTR 전략 계약에서 탈취된 NFT 362개 중 343개를 회수했다고 밝혔다. 대응 전에 19개가 판매됐으며 전략 계약의 매매는 중단 상태로 유지됐다.

[원문 보기](<https://x.com/ChimpersHQ/status/2129169034016890990>)

메모:

Chimpers 공식 계정(@ChimpersHQ)은 12월 5일 20시 00분(한국시간) X에 CHMPSTR 사고 보고서를 올렸다. 팀이 공개한 시간표에 따르면 같은 날 15시 27분 공격자가 전략 계약이 보유하던 Chimpers NFT를 가져갔고, 팀은 19시 13분 남아 있던 NFT의 회수를 마쳤다.

## CHMPSTR 계약에서 이동한 NFT와 회수 범위

사고는 이더리움에서 NFT를 보유하고 거래하는 CHMPSTR 전략 계약에서 발생했다. Chimpers는 계약 내 기존 보유분 362개가 탈취됐고, 이 중 19개가 대응 전에 판매됐다고 밝혔다. 나머지 343개는 추가 전송을 막은 뒤 Chimpers의 프로젝트 금고로 옮겼다고 보고했다. 거래 내역을 검토한 The Defiant도 기존 보유분에서 빠져나간 Chimpers가 362개라고 집계했다. 회수 수치는 Chimpers의 해당 계약에 관한 발표다.

## 전략 계약의 매매 중단과 보유자 안내

Chimpers는 CHMPSTR 전략 계약의 매수·매도를 중단한 상태로 유지하고, 회수한 NFT는 프로젝트 금고에 보관한다고 밝혔다. 팀은 보유자에게 별도 조치를 요청하지 않았으며, 복구나 환불을 제안하는 연락을 경계하고 공식 계정에서 후속 공지를 확인하라고 안내했다. 서비스 운영자는 자기 서비스가 해당 전략 계약과 연동돼 있다면 재개 공지를 확인한 뒤 거래 기능을 다시 열 수 있다.

[X 원문 및 Chimpers 사고 보고서](https://x.com/ChimpersHQ/status/2129169034016890990) · [The Defiant의 이더리움 거래 기록 검토](https://thedefiant.io/news/hacks/nftstrategy-exploit-drains-three-vaults-344-chimpers-frozen)

## 2026-12-04

### Hydration, 대출 시장 공격 뒤 런타임 수정과 복구 조치 공개

Hydration은 공격에 악용된 런타임 결함을 수정하고, 출금 제한 장치로 확보한 자금으로 공격 과정에서 발생한 차입금을 상환했다고 밝혔다.

[원문 보기](<https://x.com/hydration_net/status/2128623752640352500>)

메모:

폴카닷 기반 금융 프로토콜 Hydration(@hydration_net)은 12월 4일 07시 53분(한국시간) X에서 12월 3일 대출 시장 공격에 대한 복구 조치를 공개했다. 공격 대응 과정에서 중단한 기능을 다시 열기 위해 런타임을 수정했으며, 대출 시장의 유동성을 회복하는 조치도 적용했다고 밝혔다.

## 런타임 수정과 대출 시장의 부분 복구

Hydration의 거버넌스 기록은 12월 3일 SPY 자산의 가격이 조작돼 대출 시장에서 자금이 빠져나갔다고 설명한다. 팀은 원인으로 지목한 Substrate의 이더리움 가상 머신(EVM) 호환 계층 Frontier를 수정했다. 보안 수정이 담긴 런타임 463 적용 안건과 압류 자산으로 공격 과정에서 발생한 차입금을 상환하는 안건은 모두 실행 상태로 기록됐다. Hydration은 상환 이후 대출 시장 유동성과 차입 금리가 정상화됐다고 설명했다. 외부로 이동한 자금의 전체 회수 여부는 이 발표 이후에도 확인이 필요했다.

## 입출금과 대출 재개 조건 확인

Hydration은 발표 당시 EVM 작동, 입금과 외부 전송을 감시 기간에 낮아진 한도로 재개할 계획이라고 밝혔다. 이용자는 거래를 보내기 전에 이용하려는 기능과 자산별 한도를 공식 공지에서 확인하고, 대출 포지션이 있다면 담보 상태와 출금 가능 여부를 확인할 수 있다. 연동 운영자는 자동 전송이나 대출을 재개할 때 각 기능의 한도와 중단 상태를 따로 확인한다.

[X 원문](https://x.com/hydration_net/status/2128623752640352500) · [런타임 463 적용 기록](https://hydration.subsquare.io/referenda/470) · [차입금 상환 기록](https://hydration.subsquare.io/referenda/471) · [Hydration 릴리스](https://github.com/galacticcouncil/hydration-node/releases/tag/v57.0.0)

## 2026-12-03

### 에이프체인, 취약점 악용으로 네트워크 중단…1억 3,800만 APE 이동 확인

에이프코인이 에이프체인 취약점 악용과 네트워크 중단을 공식 확인했다. 공개 거래 기록에는 이더리움으로 1억 3,800만 APE를 보내는 브리지 전송이 남아 있다.

[원문 보기](<https://x.com/apecoin/status/2128238314461577236>)

메모:

에이프코인 공식 계정(@apecoin)이 12월 3일 06시 22분(한국시간) X에서 에이프체인(ApeChain)에서 취약점이 악용됐으며 대응을 위해 네트워크를 중단했다고 밝혔다.

## 거래 기록에서 확인된 APE 이동

에이프체인 탐색기 ApeScan에는 한국시간 12월 3일 03시 03분에 1억 3,800만 APE를 이더리움으로 보내는 브리지 거래가 기록돼 있다. 유가랩스(Yuga Labs)의 블록체인 담당자도 같은 날 X에서 에이프체인의 자체 수익 배분 기능에 생긴 결함이 악용됐다고 설명했다.

1억 3,800만 APE는 거래 기록에서 확인한 전송 수량이다. 최종 금전 피해를 산정하려면 실제 매각과 회수 내역까지 확인해야 한다.

## 네트워크와 거래소의 재개 여부를 각각 확인할 것

빗썸은 12월 3일 오전 APE 입출금 중단을 공지했다. 네트워크가 거래 처리를 재개하는 시점과 각 거래소가 입출금을 다시 여는 시점은 다를 수 있다. 이용자는 송금 전에 이용 중인 거래소가 해당 네트워크의 입출금을 재개했는지 확인한다. 중단 전후에 보낸 거래가 있다면 거래 ID를 보관해 탐색기와 거래소 공식 지원 창구에서 처리 상태를 확인할 수 있다.

[X 원문 — 에이프코인 공식 중단 공지](https://x.com/apecoin/status/2128238314461577236) · [ApeScan 브리지 전송 기록](https://apescan.io/tx/0xee4ab556e8073393ee779d7381fed7528e520bf47f3e4145d56f643ac6cde949) · [빗썸 입출금 중단 공지](https://feed.bithumb.com/notice/1656013)

## 2026-12-02

### 퓨저니스트, 엔듀런스 복구 하드포크 진행…무단 발행 ACE는 교환 제외

퓨저니스트가 브리지 침해 이후 엔듀런스 메인넷 하드포크를 진행한다고 밝혔다. 사고 때 무단 발행된 ACE는 새 토큰으로 교환할 수 없다.

[원문 보기](<https://x.com/fusionistio/status/2127993940771217673>)

메모:

퓨저니스트(@fusionistio)가 12월 2일 14시 11분(한국시간) X에 엔듀런스 메인넷 하드포크를 진행 중이라고 공지했다. 한국시간 11월 23일 알려진 브리지 침해 이후 진행된 복구 작업이다.

## 메인넷 복구와 토큰 교환 범위

프로젝트는 12월 1일 BNB Smart Chain에서 새 ACE 계약으로의 이전을 마쳤다고 발표했다. 공격 직전의 잔액 기록을 기준으로 대상 보유분에 새 토큰을 1대1로 배정했다. 12월 2일 공지에서는 사고 중 무단 발행된 ACE가 이전 대상에서 제외됐고, 중앙화 거래소와 탈중앙화 거래소 중 어디에서 매수했더라도 새 토큰으로 교환할 수 없다고 설명했다.

두 공지는 각각 BNB Smart Chain의 토큰 이전과 엔듀런스 메인넷 복구를 다룬다. 12월 2일 공지는 하드포크 진행을 알렸다. 메인넷 복구 완료 시각과 거래소별 입출금 재개 여부는 각각의 후속 공지에서 확인해야 한다.

## 거래소별 입출금 상태와 이전 대상을 확인할 것

빗썸은 사고 직후 ACE 입출금과 거래의 일시 중단을 공지했다. 네트워크 복구 공지와 거래소의 재개 공지는 발표 시점이 다를 수 있으므로, 송금하기 전에 이용하는 거래소가 현재 어느 네트워크의 입출금을 지원하는지 확인해야 한다. 이전 대상인지 불확실한 보유분이 있다면, 거래 기록을 보관하고 프로젝트나 거래소의 공식 지원 창구에서 확인할 필요가 있다.

[X 원문 — 퓨저니스트 12월 2일 복구 공지](https://x.com/fusionistio/status/2127993940771217673) · [퓨저니스트 12월 1일 계약 이전 공지](https://x.com/fusionistio/status/2127657136851402795) · [빗썸 사고 대응 공지](https://feed.bithumb.com/notice/1655759)

## 2026-12-01

### 캐나다 외교부, 수출 허가 시스템 NEXCOL 침해 공개

캐나다 외교부가 NEXCOL 침해를 확인하고 서비스 복구와 영향 이용자 통지 방침을 공개했다. 어떤 정보가 열람되거나 유출됐는지는 밝히지 않았다.

[원문 보기](<https://x.com/AnitaAnandMP/status/2127593927578714204>)

메모:

캐나다 외교부 장관 아니타 아난드(@AnitaAnandMP)가 12월 1일 11시 41분(한국시간) X에 온라인 수출 통제 시스템 NEXCOL 침해 성명을 올렸다. 같은 성명은 캐나다 정부 사이트에 오타와 현지 날짜인 11월 30일로 실렸다.

## 침해가 확인된 범위와 서비스 복구

NEXCOL은 수출 허가증과 관련 증명서를 신청하고 처리하는 시스템이다. 외교부는 성명에서 11월 25일 침해를 인지했고, 보호 조치를 적용하고 복구 전 검증을 마치는 동안 서비스를 일시 중단했다고 밝혔다. 모든 NEXCOL 서비스는 11월 28일 복구됐다고 설명했다.

캐나다 정부 최고정보책임자실은 정부 네트워크의 비인가 활동에 AI 기반 도구가 쓰인 것으로 보인다고 밝혔다. 두 성명은 도구의 구체적인 역할과 NEXCOL에서 열람되거나 유출된 자료의 범위를 공개하지 않았다.

## 이용자 통지는 공식 창구에서 확인할 것

아난드 장관은 담당자에게 영향받은 이용자에게 연락하도록 지시했다. 수출 허가 업무를 맡은 담당자가 사고 관련 연락을 받으면, 메시지 속 링크 대신 공식 NEXCOL 포털을 직접 열어 도움말에 표시된 지원 창구로 진위를 확인하는 편이 안전하다. 안내를 받았다면 해당 신청 건과 조직 내부 기록을 대조해 후속 조치를 판단한다.

[X 원문 — 아니타 아난드](https://x.com/AnitaAnandMP/status/2127593927578714204) · [캐나다 외교부 공식 성명](https://www.canada.ca/en/global-affairs/news/2026/11/statement-by-minister-of-foreign-affairs-on-cyber-security-breach.html) · [캐나다 정부 최고정보책임자실 성명](https://www.canada.ca/en/treasury-board-secretariat/news/2026/11/statement-from-the-office-of-the-chief-information-officer-of-the-government-of-canada-on-cyber-threat-activity.html) · [NEXCOL 공식 포털 및 지원 창구](https://www.nexcol-nceel.canada.ca/en/Home-Accueil)
