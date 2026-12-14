# 오영은 개인 포트폴리오 — GitHub Pages

별도 설치나 서버 없이 동작하는 HTML/CSS/JavaScript 웹사이트입니다.

## 1. 내 컴퓨터에서 열기
ZIP을 압축 해제한 뒤 index.html을 더블클릭하세요. Chrome 또는 Edge를 권장합니다. 프로젝트 카드를 클릭하면 상세 URL(project.html?id=...)로 이동합니다.

## 2. GitHub Pages 배포 (코딩 불필요)
1. https://github.com 에 로그인하고 우측 상단 + > New repository를 선택합니다.
2. 저장소 이름을 portfolio (혹은 본인의 정확한 GitHub 사용자명.github.io)로 설정하고 Public으로 만듭니다.
3. Add file > Upload files 또는 uploading an existing file을 클릭합니다.
4. 압축을 푼 폴더 자체가 아니라 **폴더 안 파일 전체**를 업로드합니다. index.html이 저장소 최상단에 있어야 합니다. assets 폴더는 실제 이미지를 추가할 때 함께 올립니다. .nojekyll은 선택적으로 추가할 수 있습니다.
5. Commit changes로 저장합니다.
6. Settings > Pages > Build and deployment > Source에서 Deploy from a branch를 선택하고 main 및 /(root)를 선택한 뒤 Save.
7. 배포 완료 후 Pages에서 사이트 주소를 확인합니다. portfolio 저장소라면 보통 https://사용자명.github.io/portfolio/ 입니다. 사용자명.github.io 저장소라면 https://사용자명.github.io/ 형태입니다.
공식 안내: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## 3. PDF 만들기
상단 PDF 저장 버튼을 눌러 원하는 프로젝트를 체크하고 “PDF 저장 / 인쇄”를 누릅니다. 인쇄 창에서 대상=PDF로 저장, 용지=A4, 머리글/바닥글 끄기, 배경 그래픽 켜기, 배율=기본값을 권장합니다. 전체 선택 시 표지 1장 + 프로젝트 8장입니다. 이미지/내용을 수정하면 페이지 수가 바뀔 수 있으므로 미리보기에서 확인하세요. 상세 페이지에서도 개별 프로젝트 인쇄가 가능합니다.

## 4. 수정하기
- data.js: PROFILE의 소개, 학력, 기술, 이메일, GitHub 링크; PROJECTS의 상세 내용, 수치, 링크, 이미지.
- style.css: 색상·폰트·레이아웃·인쇄 CSS.
- app.js: 화면 렌더링 및 필터, PDF 선택 기능.
- index.html / project.html / print.html: 메인, 상세, PDF 페이지.
- assets/: 공개 가능한 실제 사진 또는 그래프를 넣는 폴더.

예: Wix 공개 주소를 받은 후 data.js에서 Trashmap의 {label:"Wix 서비스",url:""} 안 url 값을 실제 https://... 주소로 변경합니다.
이미지를 추가할 때 assets/trashmap.png에 파일을 넣고 해당 프로젝트의 image:""을 image:"assets/trashmap.png"로 수정합니다. image가 비어 있으면 확인된 수치 또는 명시된 개념도를 보여줍니다.

## 5. 공개 전 확인
- Wix 공개 URL, GitHub 계정 및 공개 연락처는 아직 미입력입니다. Base44 및 Wix 캡처와 일부 프로젝트 발표자료 발췌 이미지를 추가했습니다.
- Base44 URL은 사용자가 2026.12.14 공유한 https://clean-seoul-map.base44.app 이며 작품의 현재 접속 가능 여부는 별도로 확인하세요.
- 인턴 종료일·프로젝트 본인 역할·수상 증명·AI 모델 성능 등 추가 확인 자료를 확인하고 '추가할 자료' 항목을 업데이트하세요.
- 탄소배출 회피량은 1:1 대체 가정과 참고 계수 기반 추정치이며 공식 인증 실적이 아닙니다.
- 설문 통계는 집계 원본의 문항별 분모를 사용했습니다.
- 주민 및 참여자의 개인정보, 원본 내부 장부, 비공개 기업·학교 보고서는 업로드하지 마세요. 집계 내용도 기관의 공개 가능 여부를 확인한 뒤 배포하세요.
- 본 사이트는 아직 GitHub 계정에 게시되지 않은 배포용 소스입니다.
