# 3ksoft.kr — 3K소프트 AutoXML Security 보안 랜딩페이지

3K소프트(주)의 문서·데이터 보안 솔루션 **AutoXML Security** 도입 상담을 접수하는 랜딩페이지입니다. (주)에이비비가 운영합니다.

- 도메인: https://3ksoft.kr
- 저장소: https://github.com/ecoceo32-coder/3ksoft (GitHub Pages, `main` 브랜치 루트)
- 제작일: 2026-12-18

## 구성

| 경로 | 내용 |
|---|---|
| `index.html` | 랜딩페이지 (히어로·보안 이슈·작동 방식·5단계 보안·Add-on 도입 방식·적용 분야·레퍼런스·FAQ·도입 상담 폼) |
| `privacy/index.html` | 개인정보처리방침 |
| `assets/css/style.css` | 디자인 시스템. 팔레트는 ahnlab.com 실제 CSS에서 확인한 #2970ff · #102d68 · #1e54bf · #2ca8fc · #f4f5f6 계열 |
| `assets/js/intake.js` | 홈페이지 통합 접수 헬퍼(공용 Google Apps Script 웹앱, 10개 사이트 공용) |
| `assets/js/main.js` | 헤더·모바일 메뉴·스크롤 등장·도입 상담 폼 전송·FAQ |
| `assets/img/` | 3K소프트 공식 로고(헤더 `logo-3ksoft.png` · 다크 푸터 `logo-3ksoft-light.png`), 생성 비주얼 16종 WebP(`hero-security`·`issue-01~04`·`band-encrypt`·`tech-tag`·`five-layers`·`deploy-addon`·`ind-manufacturing/hospital/education/public/legal`·`ref-trust`·`contact-consult`), 파비콘, OG 대표 이미지(1200x630) |
| `robots.txt` · `sitemap.xml` · `llms.txt` | SEO·GEO 파일 (`https://3ksoft.kr` 기준) |

## 문의 폼

- 항목: 이름, 회사명, 전번, 이메일 (4개 필수) + 개인정보 수집·이용 동의 체크
- 전송: 공용 Google Apps Script 웹앱
  `https://script.google.com/macros/s/AKfycbzUdCHz-QzJ_j--yq1klr6GLsvODcN6lSFvLZ2AtEyr4Tjj36pgZISmFRJFI0fgggoC/exec`
- payload: `{"site": "3ksoft", "form": "도입 상담 신청", "page": <url>, "fields": {"이름", "이메일", "연락처", "문의 내용", ...}}`
- 통합 시트 `홈페이지_통합_접수_DB`에 누적되며, 관리자·신청자 한글 확인 메일이 발송됩니다.
- Apps Script(`홈페이지 통합 접수 웹앱`, 프로젝트 ID `1RSwXgGFWoUVRazE0QnTEyFBiO2foYRWwkYog7Ilc2O_RVq71asHDT6dn`)의 `SITES` 표에 2026-12-18 `3ksoft` 항목을 추가했습니다: `{ name: '3K소프트 AutoXML Security', mail: ADMIN, site: '3ksoft.kr', confirm: true, reply: '...' }`. 배포 버전 5로 게시(같은 `/exec` URL).
- `intake.js`의 `PHONE_RE`에 `전번`을 추가해 폼 라벨 `전번`이 시트의 `연락처` 열로 매핑되도록 했습니다. (다른 사이트와 같은 엔드포인트·형식)
- `회사명`은 문의내용 요약에 섞이지 않도록 별도 필드(`fields.회사명` → 시트 `기타 항목`)로 보냅니다.

## 규칙

- 이모지 금지 (모든 콘텐츠·버튼·메타데이터)
- 공개 전화번호·카카오톡 문의 노출 금지. 이메일(info@3ksoft.kr)과 문의 폼만 둔다.
- 확인되지 않은 인증·고객사·성능 수치를 지어내지 않는다. 레퍼런스는 3K소프트 공개 구축사례(3ksoftware.com) 기준.

## 배포 메모

- GitHub Pages `gh-pages` 브랜치 루트에서 빌드 (legacy build). `main`과 `gh-pages`를 같은 커밋으로 함께 푸시합니다. (Pages API는 GitHub App 권한 403이지만 `gh-pages` 푸시로 자동 게시됩니다.)
- 라이브: https://3ksoft.kr/ (GitHub Pages 커스텀 도메인 연결·HTTPS 인증서 발급 완료, 2026-12-18). 임시 주소: https://ecoceo32-coder.github.io/3ksoft/
- 검색 등록(2026-12-18): 구글 서치콘솔(`https://3ksoft.kr/` 속성·HTML 파일 `google71d4176460fa91ba.html` 소유확인·`sitemap.xml` 성공·색인 요청), Bing 웹마스터(`BingSiteAuth.xml`·`sitemap.xml` 제출). 네이버 서치어드바이저는 로그인 보안확인으로 보류.
- 2026-12-18 v2: 안랩 스타일 3D 보안 비주얼 16종 보강 + 공식 3K소프트 로고(헤더·푸터) 적용, 노트북(1280~1440) 히어로 1화면 최적화·모바일(390) 반응형 검증. 적용 분야 5종을 조사 순서(제조·협력사 / 중소·전문병원 / 대학·교육기관 / 공공·산하기관 / 법무·세무·프랜차이즈)로 정리.
- `3ksoft.kr` DNS: 가비아 DNS에 A 4개(`@` 185.199.108~111.153) + CNAME `www` → `ecoceo32-coder.github.io.` 설정(19:18:45). 저장소 루트 `CNAME` 파일(`3ksoft.kr`)로 Pages 사용자 지정 도메인 연결, HTTPS 인증서 만료 2027-03-18. `Enforce HTTPS`는 GitHub Pages 설정 페이지에서 체크 필요.
- 이메일(2026-12-18): `info@3ksoft.kr` → `ecoceo32@gmail.com` Forward Email 무료 플랜 포워딩. 가비아 DNS에 MX `@` 0 `mx1.forwardemail.net.` / `mx2.forwardemail.net.`, TXT `@` `forward-email=ecoceo32@gmail.com` 추가(레코드 8개). 사이트·개인정보처리방침·llms.txt의 문의 이메일은 `info@3ksoft.kr`.
