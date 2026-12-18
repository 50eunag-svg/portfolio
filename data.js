// 프로필과 프로젝트 정보
const PROFILE = {
  "name": "오영은",
  "headline": "데이터 분석 · 서비스 기획 · 운영",
  "intro": "은평구 환경교육센터에서 주민 교육을 기획하고 만족도와 자원순환 실적을 분석. 공공데이터를 활용한 Trashmap 제작과 소재 실험 및 데이터 분석 프로젝트 수행.",
  "education": "국민대학교 신소재공학부 · 2027년 2월 졸업 예정",
  "skills": [
    {
      "label": "데이터 분석",
      "value": "Excel · Minitab · Python 기초"
    },
    {
      "label": "OA 도구",
      "value": "한글 · Word · Excel · PowerPoint (상)"
    },
    {
      "label": "서비스 기획·구현",
      "value": "Wix CMS · Base44 · CSV"
    },
    {
      "label": "콘텐츠 제작",
      "value": "미리캔버스 · 동영상 및 포스터 제작"
    },
    {
      "label": "실험·분석 도구",
      "value": "TCAD · ImageJ"
    },
    {
      "label": "웹 기술 이해",
      "value": "JavaScript · React · JSX · CSS · JSONC (Base44 생성 코드 확인 경험)"
    }
  ],
  "certificates": [
    "산업안전기사",
    "Six Sigma Black Belt",
    "Microsoft Azure AI-900",
    "ADsP (데이터분석 준전문가)"
  ],
  "email": "50eunag@gmail.com",
  "github": "https://github.com/50eunag-svg/portfolio",
  "languages": [
    "TOEIC Speaking IH (150점)"
  ]
};
const PROJECTS = [
  {
    "id": "trashmap",
    "category": "서비스 기획",
    "title": "Trashmap",
    "subtitle": "길거리 쓰레기통 위치 안내 서비스",
    "desc": "종로구 공공데이터를 지도에 연결한 쓰레기통 위치 안내 서비스.",
    "tools": [
      "Wix CMS",
      "Base44",
      "CSV",
      "지오코딩",
      "JavaScript · React (AI 생성 코드)",
      "CSS · Tailwind CSS",
      "JSONC"
    ],
    "metric": "290개",
    "metricLabel": "Base44 화면에 표시된 목록 항목",
    "visual": "map",
    "problem": "길에서 쓰레기통을 찾기 어려운 상황에 착안해 주변 배출 장소를 지도에서 확인할 수 있는 서비스 기획.",
    "role": "공공데이터 수집과 주소 정리, 지도 표시 방식 기획, Wix CMS 데이터 구조 설계, Base44 프로토타입 제작.",
    "steps": [
      "종로구 쓰레기통 위치 공공데이터 확보 및 CSV 구조 정리",
      "주소 정보를 지도에 적용하기 위한 좌표 변환·검증",
      "Wix CMS 기반 데이터 관리 및 지도 연결 시도",
      "Base44를 이용해 지도·마커·유형 필터 기능 구현",
      "Base44 생성 프로젝트의 파일 구조 및 package.json을 확인해 JavaScript·React·JSX·CSS 기반 구성과 데이터 엔티티 정의를 파악."
    ],
    "result": "Wix CMS에 364개 데이터 등록. Base44에서는 290개 목록 항목과 지도 클러스터, 주소 검색, 유형 필터, 거리순 정렬 메뉴 구현(각 화면의 집계 기준).",
    "links": [
      {
        "label": "Base44 서비스 열기",
        "url": "https://clean-seoul-map.base44.app"
      }
    ],
    "image": "assets/base44.jpg",
    "gallery": [
      {
        "image": "assets/wixmap.jpg",
        "caption": "Wix 지도 마커: 경복궁역 4번 출구"
      },
      {
        "image": "assets/wixcms.jpg",
        "caption": "Wix CMS trashbins 컬렉션: 364개 아이템 (캡처 기준)"
      }
    ],
    "techStack": [
      {
        "title": "직접 활용",
        "body": "Wix Editor, Wix CMS, Base44, CSV, 지오코딩 — 화면 구성, 데이터 등록 및 지도 연동, 기능 검증."
      },
      {
        "title": "Base44 생성 코드 및 개발 환경",
        "body": "JavaScript, JSX, React 19, CSS, Tailwind CSS 3, Vite, JSON·JSONC. 직접 코딩 숙련도가 아닌 AI 기반 구현 프로젝트의 기술 구성."
      },
      {
        "title": "데이터 및 지도 관련 의존성",
        "body": "Base44 SDK, TanStack Query·Router·Start, React Leaflet, MapLibre GL. package.json 등록 확인 기준이며 실제 기능별 호출 여부는 미검증."
      },
      {
        "title": "데이터 구조",
        "body": "TrashBin, BinReport, User 엔티티 정의 파일 확인. TrashBin의 관리번호 및 자치구 입력 항목과 enum 제약 확인."
      }
    ]
  },
  {
    "id": "intern",
    "category": "실무 경험",
    "title": "은평구청 기후환경과 · 환경교육센터 행정인턴",
    "subtitle": "환경교육센터 · 2026.05–2026.10",
    "desc": "환경교육 기획·운영, 만족도 분석, 자원순환 사업 성과 관리 및 홍보 콘텐츠 제작.",
    "tools": [
      "Excel",
      "프로그램 기획",
      "미리캔버스",
      "PowerPoint",
      "일정 조율"
    ],
    "metric": "7개 동아리",
    "metricLabel": "에코배움터 운영 관리",
    "visual": "intern",
    "problem": "은평구청 기후환경과 소속 환경교육센터 행정인턴으로 주민 대상 환경교육과 자원순환 사업의 기획·운영 및 성과 관리 수행.",
    "role": "프로그램 기획안 작성, 강사 섭외·일정 조율, 환경교육 보조강사 활동, 홍보 콘텐츠 제작, 참여자 설문 분석, 사업 실적 관리 및 친환경마을지도 운영·콘텐츠 QA.",
    "steps": [],
    "result": "감탄시네마 영화 5편·7회 상영 운영 참여, 에코배움터 7개 동아리 운영 관리, 센터 전체 교육 만족 이상 91.5%, 자원순환 생산 배출 회피량 61.263kg CO₂e 추정.",
    "image": "",
    "stationArtwork": {
      "poster": "assets/station-poster.webp",
      "logo": "assets/station-logo.webp",
      "relayLogo": "assets/shopping-bag-relay-logo.webp"
    },
    "sections": [
      {
        "id": "education",
        "title": "환경교육 프로그램 기획 및 운영",
        "items": [
          {
            "title": "감탄시네마",
            "body": "환경·생태·소비 관련 영화 선정, 상영 방식과 비용 검토, 기획안·홍보 포스터·영화 소개 PPT·설문 제작 및 현장 운영. 2026.08.07~08.14 영화 5편을 7회 상영."
          },
          {
            "title": "주민주도형 에코배움터",
            "body": "7개 동아리별 관심 주제에 맞는 교육 활동 조사·제안, 강사 섭외와 일정 조율, 모집 포스터 및 네이버폼 제작, 재료 준비·참여 명단 관리, 월별 운영계획과 결과보고 작성."
          },
          {
            "title": "환경교육 보조강사 및 홍보",
            "body": "초등학교, 유치원, 장애인·노인복지관 대상 교육 준비와 체험활동 진행 보조(이끼 테라리움, 태양광 발전 키트, 모기 퇴치 가랜드 등). 환경의 날·환경페스타 체험 부스 운영, 미리캔버스로 포스터·현수막·배너 및 홍보 영상 제작."
          }
        ],
        "image": "assets/eunpyeong-environment-day-hd.webp",
        "imageCaption": "직접 제작한 2026 은평 환경한마당 행사 포스터",
        "links": []
      },
      {
        "id": "survey",
        "title": "환경교육 만족도 분석 및 후속 기획",
        "items": [
          {
            "title": "주요 역할",
            "body": "직접 기획한 교육을 포함한 센터 전체 설문 422건을 Excel로 통합. 만족도·재참여 의향·연령대별 응답·희망 교육 및 서술형 의견 분석."
          },
          {
            "title": "성과",
            "body": "만족 이상 91.5%(386건), 재참여 긍정 91.2%(385건). 참여자 의견을 정리해 후속 교육 주제 및 운영계획에 반영."
          }
        ]
      },
      {
        "id": "carbon",
        "title": "가치더하기 스테이션 운영 및 성과 분석",
        "items": [
          {
            "title": "주요 역할",
            "body": "쇼핑백·우산 수거와 나눔을 위한 로고·미리캔버스 홍보 포스터 제작, 센터별 기부·나눔·반납 장부 관리 및 실적 집계. 품목별 나눔 수량과 배출계수를 활용해 Excel로 탄소배출 회피량 산정."
          },
          {
            "title": "성과",
            "body": "3개월 동안 쇼핑백 366개로 22.143kg CO₂e, 우산 24개로 39.120kg CO₂e 산출. 신제품 1:1 대체 가정 시 총 61.263kg CO₂e 생산 배출 회피량 추정."
          }
        ]
      },
      {
        "id": "eco-map",
        "title": "은평 친환경마을지도 운영 및 관리",
        "items": [
          {
            "title": "프로젝트 개요",
            "body": "에코동아리 참여자들이 지역 내 친환경 장소를 직접 발굴·등록하고, 주민들이 관련 정보를 편리하게 이용할 수 있도록 기존 지도 서비스의 콘텐츠 관리 및 기능 개선 진행."
          }
        ],
        "bullets": [
          "친환경 장소 정보 등록 및 콘텐츠 관리",
          "등록된 장소명, 주소, 연락처 등 정보 검수 및 오류 수정",
          "친환경 장소 유형별 카테고리 분류 및 관리",
          "검색·필터 기능을 통한 정보 접근성 개선",
          "외부 지도 서비스 연동을 통한 사용자 편의성 개선"
        ],
        "tool": "Base44",
        "skills": "플랫폼 운영 · 콘텐츠 관리 · 콘텐츠 QA · 사용자 편의성 개선",
        "image": "assets/eunpyeong-eco-map.webp"
      }
    ]
  },
  {
    "id": "semiconductor",
    "category": "문제 해결",
    "title": "반도체 소자 불량 원인 분석 및 개선안 제시",
    "subtitle": "50nm NMOSFET · 서울과학기술대학교 반도체 이슈 해결 프로젝트",
    "desc": "5가지 소자 특성 이상 사례의 측정치를 분석하고 공정 변수별 원인과 개선안을 제시한 팀 프로젝트.",
    "tools": [
      "TCAD",
      "반도체 공정",
      "원인 분석"
    ],
    "metric": "우수상",
    "metricLabel": "반도체 이슈 해결 프로젝트 팀 수상",
    "visual": "semi",
    "problem": "50nm Fab 공정 이후 여러 웨이퍼와 위치에서 측정한 NMOSFET 특성에 이상이 발생한 교육 과제. 기준은 Vth(문턱전압) 0.30±0.05 V, Idsat(포화전류) 1000±150 μA/μm. 평균 상승·산포 확대·동시 감소의 다섯 사례에 대해 관련 공정, 공정 데이터 변화 및 원인 변수를 분석.",
    "role": "5개 사례 중 2번 Vth 산포 확대(0.31±0.09 V)를 담당. 규격 허용 편차 ±0.05 V 대비 측정 산포가 1.8배임을 확인하고, 산화막 두께·채널 도핑 불균일 등 원인 후보를 검토. 개별 공정 변수를 따로 분석하는 데 그치지 않고 변수 간 연관성을 종합적으로 검토할 것을 제안.",
    "steps": [
      "과제의 5개 이상 유형 파악: Vth 평균 상승(0.38±0.03 V), Vth 산포 확대(0.31±0.09 V), Idsat 평균 상승(1300±110 μA/μm), Idsat 산포 확대(1050±250 μA/μm), Vth·Idsat 동시 감소(0.22±0.02 V, 820±90 μA/μm).",
      "기준과 측정치 비교로 담당 사례의 이상 산포 정량화.",
      "이온주입·산화막·포토·식각 등 공정 조건과 전기적 특성의 연관성 분석.",
      "팀 TCAD 시뮬레이션에서 산화막 두께(1.0→1.1 nm) 변화의 영향 검토.",
      "공정 조건 균일화, 모니터링 강화, 설비 예방정비 등 개선 방안 제시."
    ],
    "result": "규격 대비 Vth 산포가 1.8배 확대된 사례의 원인 후보를 도출하고 공정 관리 개선안을 제시. 5개 이상 사례의 팀 종합 분석 결과를 발표해 우수상 수상.",
    "image": "assets/semi.jpg"
  },
  {
    "id": "alloy",
    "category": "데이터 분석",
    "title": "AI 기반 차량용 알루미늄 합금 설계",
    "subtitle": "신소재공정개론 · 머신러닝 물성 예측",
    "desc": "1,627개 합금 데이터로 차량 충돌 부재에 적합한 물성 예측 모델 비교.",
    "tools": [
      "Random Forest",
      "Python",
      "재료 데이터"
    ],
    "metric": "R² ≈ 0.89",
    "metricLabel": "Random Forest 인장강도 예측 성능 (근삿값)",
    "visual": "alloy",
    "problem": "강도와 연신율을 모두 고려한 차량용 Front Crash Member 합금 조성 및 공정 조건 탐색.",
    "role": "합금 조성·가공·열처리 조건이 포함된 1,627개 데이터를 바탕으로 Random Forest와 SVR의 물성 예측 성능 평가.",
    "steps": [
      "합금 조성·공정·물성 데이터 확인",
      "목표 UTS > 450MPa 및 El > 10.04% 설정",
      "Random Forest와 SVR 학습 및 성능 비교",
      "R²·MAE·RMSE를 통한 모델 평가"
    ],
    "result": "Random Forest의 인장강도(UTS) 예측 R² 약 0.89 확인. 합금 조성과 공정 변수를 활용한 물성 예측 모델 비교·평가.",
    "image": "assets/alloy.jpg"
  },
  {
    "id": "oil",
    "category": "문제 해결",
    "title": "해양을 지키는 친환경 오일 흡착제 개발",
    "subtitle": "캡스톤 디자인",
    "desc": "코팅 조건별 흡유율과 재사용 특성을 비교하고 경제성 검토.",
    "tools": [
      "ImageJ",
      "접촉각",
      "열압착",
      "실험 설계"
    ],
    "metric": "728%",
    "metricLabel": "최적 코팅 조건 초기 흡유율",
    "visual": "oil",
    "problem": "기존 PP 기반 흡착제의 폐기 부담을 줄이기 위해 기름을 선택적으로 흡착하고 반복 사용할 수 있는 셀룰로오스 기반 소재 설계.",
    "role": "스테아르산·밀랍 딥코팅 조건별 시편 제작, 열압착, ImageJ 접촉각 측정 및 반복 흡유 성능 비교에 참여.",
    "steps": [
      "밀랍·스테아르산 1:1, 5/10wt% 및 60/70℃의 네 코팅 조건 비교",
      "75℃·0.25MPa·양면 각 20초 열압착 후 성능 평가",
      "ImageJ로 접촉각 측정, 해수 모사 환경에서 5분 침지·30초 배액 후 흡유율 산출",
      "에탄올 세척 여부에 따른 반복 재사용 성능 비교"
    ],
    "result": "팀 최적 조건(5wt%, 70℃)에서 흡유율 728%, 평균 접촉각 108.11°. 초기부터 3차까지 흡유율 728 → 517 → 436 → 405%, 3차 재사용 시 초기 성능 대비 55.6% 유지. 2·3차는 직전 성능 대비 80% 이상 유지. 9일간 시편 질량 약 6% 감소.",
    "image": "assets/oil-adsorbent-sample.webp",
    "gallery": [
      {
        "image": "assets/oilproc.jpg",
        "caption": "팀 제작 공정: 딥코팅·용매교환·건조"
      }
    ],
    "economics": "1,000톤 기름 유출 사고를 가정할 때, PP 흡착제 구입·폐기 비용 12억 6,455만원 대비 친환경 흡착제 3억 2,880만원으로 약 74% 절감 추정. PP 1회·친환경 4회 사용 및 회수유 재활용 가정(제조·재사용 공정비 제외)."
  },
  {
    "id": "bandage",
    "category": "문제 해결",
    "title": "Degradable Seaweed Band (생분해성 반창고 설계)",
    "subtitle": "공학설계 · 소재 및 생산공정 설계",
    "desc": "생분해성 소재와 이형지 공유 구조를 설계하고 원가 검토.",
    "tools": [
      "소재 선정",
      "원가 검토",
      "공정 설계",
      "협업"
    ],
    "metric": "10.09원/개",
    "metricLabel": "포장·조립·전기료 포함 개당 비용 추정",
    "visual": "bandage",
    "problem": "일회용 반창고의 소재 및 포장 폐기물을 줄일 수 있는 제품 구조와 생산공정 설계.",
    "role": "칼슘 알지네이트·카사바 전분·PVA·면 소재의 물성 및 비용 비교. PVA 이형지 한 장에 반창고 두 개를 붙이는 구조 제안. 의사결정 매트릭스로 설계안 선정 및 생산공정 검토.",
    "steps": [
      "칼슘 알지네이트·카사바 전분 접착제·PVA 필름 등 후보 비교",
      "생분해성, 기계적 특성, 접착력 및 원가 고려",
      "공유 release liner 구조 제안",
      "알지네이트 섬유 및 접착제 제조·제품 공정 설계"
    ],
    "result": "반창고당 이형지 사용량 50% 절감 구조 설계. 팀 소재비 추정 3.11원/개(본체 0.55원, 흡수패드 1.22원, 접착제 0.67원, 이형지 0.67원). 포장지·접착제 5.79원 및 조립·전기료 1.19원을 포함한 산정 비용 10.09원/개.",
    "image": "assets/bandage-dimensions.webp",
    "gallery": [
      {
        "image": "assets/bandage2.jpg",
        "caption": "팀 발표자료: 반창고 구성 소재 및 제품 구조"
      }
    ]
  }
];
