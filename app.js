const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const safeUrl=s=>/^(https?:\/\/|assets\/)/.test(s||"")?esc(s):"";
const tags=p=>p.tools.map(t=>`<span class="tag">${esc(t)}</span>`).join("");
const detailURL=p=>"project.html?id="+encodeURIComponent(p.id);
const topbar=()=>`<header class="topbar"><nav class="wrap nav"><a class="brand" href="index.html"><span>오영은<span class="brand-sub"> / Portfolio</span></span></a><div class="navlinks"><a href="index.html#projects">프로젝트</a><a href="index.html#experience">경력</a><a href="index.html#about">소개</a><a class="button dark small" href="print.html">PDF 저장 ↗</a></div></nav></header>`;
const footer=()=>`<footer class="wrap footer"><span>© ${esc(PROFILE.name)} · Portfolio</span><a href="index.html">처음으로 ↑</a></footer>`;
const bars=(items,max)=>`<div class="bars">${items.map(([label,val,display])=>`<div class="barrow"><span>${esc(label)}</span><div class="bartrack"><div style="width:${val/max*100}%"></div></div><b>${esc(display)}</b></div>`).join("")}</div>`;
function visual(p){
 if(p.artwork)return `<div class="visual station-preview"><img src="${safeUrl(p.artwork.poster)}" alt="환경을 다시 쓰다 수거 안내 포스터"><img src="${safeUrl(p.artwork.logo)}" alt="가치더하기 스테이션 로고"></div>`;
 if(p.id==="bandage")return `<div class="visual photo bandage-image"><figure><img src="${safeUrl(p.image)}" alt="반창고 설계 치수" loading="eager"><figcaption>제품 치수</figcaption></figure><figure><img src="assets/bandage-pva.webp" alt="PVA 이형지와 반창고 결합 구조" loading="eager"><figcaption>PVA 이형지 구조</figcaption></figure><figure><img src="assets/bandage-liner.webp" alt="한 장의 PVA 이형지에 반창고 두 개를 붙인 단면 구조" loading="eager"><figcaption>이형지 공유 단면</figcaption></figure></div>`;
 if(safeUrl(p.image))return `<div class="visual photo"><img src="${safeUrl(p.image)}" alt="${esc(p.title)} 결과물" loading="eager"></div>`;
 const v={
 map:`<div class="mapflow"><div class="mapnode"><b>CSV</b><small>공공데이터</small></div><span>→</span><div class="mapnode"><b>CMS</b><small>주소·좌표</small></div><span>→</span><div class="mapnode"><b>MAP</b><small>지도 서비스</small></div></div><div class="visualnote">서비스 구현 흐름</div>`,
 carbon:`<div class="charthead"><span>추정 배출 회피량</span><b>61.263 <small>kg CO₂e</small></b></div>${bars([["쇼핑백",22.143,"22.143"],["우산",39.12,"39.120"]],40)}<div class="visualnote">품목별 추정치 · 3개월 동안</div>`,
 survey:`<div class="charthead"><span>전반적 만족도</span><b>91.5<small>%</small></b></div><div class="stack" aria-label="매우 만족 265건, 만족 121건, 기타 36건"><i style="width:62.8%"></i><i style="width:28.7%"></i><i style="width:8.5%"></i></div><div class="legend"><span>● 매우 만족 265</span><span>● 만족 121</span><span>● 기타 36</span></div><div class="visualnote">응답 422건 기준</div>`,
 intern:`<div class="charthead"><span>운영 경험</span><b>7<small>개 동아리</small></b></div><div class="mapflow"><div class="mapnode">일정 조율</div><span>→</span><div class="mapnode">현장 운영</div><span>→</span><div class="mapnode">성과 분석</div></div>`,
 semi:`<div class="charthead"><span>Vth 편차 폭</span><b>1.8<small>배</small></b></div>${bars([["허용 기준",0.05,"±0.05V"],["이상 사례",0.09,"±0.09V"]],0.1)}<div class="visualnote">교육 과제 측정 사례 · 편차 폭 비교</div>`,
 alloy:`<div class="charthead"><span>동시 목표 물성</span><b>RF</b></div><div class="targetpair"><div><b>>450</b><small>UTS · MPa</small></div><div><b>>10.04</b><small>El · %</small></div></div><div class="visualnote">설계 목표</div>`,
 oil:`<div class="charthead"><span>평균 접촉각</span><b>108.11<small>°</small></b></div><div class="mapflow"><div class="mapnode">딥코팅</div><span>→</span><div class="mapnode">열압착</div><span>→</span><div class="mapnode">성능 평가</div></div><div class="visualnote">팀 최종 보고서 · 시험 결과</div>`,
 bandage:`<div class="charthead"><span>포장 구조 제안</span><b>1 : 2</b></div><div class="liner"><div class="strip"><span></span></div><div class="strip"><span></span></div></div><div class="visualnote">PVA liner 구조 개념도</div>`
 };
 return `<div class="visual">${v[p.visual]||""}</div>`;
}
const links=p=>p.links?.length?`<div class="links">${p.links.map(l=>safeUrl(l.url)?`<a class="button primary" href="${safeUrl(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} ↗</a>`:`<span class="missing-link">${esc(l.label)} · URL 추가 예정</span>`).join("")}</div>`:"";
const card=p=>`<article class="project-card" data-category="${esc(p.category)}"><a class="cardlink" href="${detailURL(p)}">${visual(p)}<div class="cardbody"><span class="category">${esc(p.category)}</span><h3>${esc(p.title)}</h3><p class="subtitle">${esc(p.subtitle)}</p><p>${esc(p.desc)}</p>${p.id==="trashmap"?"":`<div class="metric-inline"><strong>${esc(p.metric)}</strong><small>${esc(p.metricLabel)}</small></div>`}<div class="tags">${tags(p)}</div><div class="cardbottom">프로젝트 자세히 보기 <span>↗</span></div></div></a></article>`;
const bio=()=>`<div class="bio profile-bio"><h2>소개 및 보유 역량</h2><div class="profile-meta"><p><b>학력</b> ${esc(PROFILE.education)}</p>${PROFILE.email?`<p><b>이메일</b> <a href="mailto:${esc(PROFILE.email)}">${esc(PROFILE.email)}</a></p>`:""}${safeUrl(PROFILE.github)?`<p><a href="${safeUrl(PROFILE.github)}">GitHub ↗</a></p>`:""}</div><div class="profile-columns"><section class="profile-skills"><h3>보유 기술 및 활용 역량</h3><dl>${PROFILE.skills.map(t=>`<div><dt>${esc(t.label)}</dt><dd>${esc(t.value)}</dd></div>`).join("")}</dl></section><div class="profile-credentials"><section><h3>자격증</h3><ul>${PROFILE.certificates.map(t=>`<li>${esc(t)}</li>`).join("")}</ul></section><section><h3>어학</h3><ul>${PROFILE.languages.map(t=>`<li>${esc(t)}</li>`).join("")}</ul></section></div></div></div>`;
function home(){
 const homeProjects=PROJECTS.filter(p=>p.id!=="intern");
 $("#app").innerHTML=topbar()+`<main class="wrap"><section class="hero"><div><h1 class="portfolio-title">오영은 <span>PORTFOLIO</span></h1><h2 class="portfolio-keywords">${esc(PROFILE.headline)}</h2><p>${esc(PROFILE.intro)}</p><div class="actions"><a class="button primary" href="#projects">프로젝트 보기 ↓</a><a class="button outline" href="print.html">제출용 PDF 만들기</a><a class="button outline" href="assets/portfolio.pdf" download>완성 PDF 다운로드</a></div></div><aside class="heropanel"><div class="paneltitle">주요 성과</div><div class="highlight"><strong>Trashmap 제작</strong><span>Wix CMS · Base44 기반 길거리 쓰레기통 위치 안내 서비스</span></div><div class="highlight"><strong>91.5<small>%</small></strong><span>환경교육 전반 만족 이상 응답 비율</span></div><div class="highlight"><strong>우수상</strong><span>반도체 소자 불량 원인 분석 및 개선안 제시</span></div></aside></section><section class="section" id="about">${bio()}</section><section class="section experience" id="experience"><div><span class="category">WORK EXPERIENCE · 실무 경험</span><h2>은평구청 행정인턴</h2><p>기후환경과 환경교육센터 · 2026.05–2026.10</p></div><div><p>감탄시네마 및 동아리별 교육 기획, 강사 섭외·일정 조율, 미리캔버스 콘텐츠 제작, 만족도 분석 및 가치더하기 스테이션 성과 관리.</p><a class="textlink" href="project.html?id=intern">실무 경험 자세히 보기 ↗</a></div></section><section id="projects" class="section"><div class="sectionheading"><div><h2>프로젝트</h2><p>데이터 분석 · 서비스 기획 · 데이터 기반 문제 해결</p></div><span id="count" class="muted">${homeProjects.length}개 프로젝트</span></div><div class="filters" aria-label="프로젝트 분류">${["전체",...new Set(homeProjects.map(p=>p.category))].map((c,i)=>`<button class="filter ${i===0?"active":""}" aria-pressed="${i===0}" data-filter="${esc(c)}">${esc(c)}</button>`).join("")}</div><div class="project-grid">${homeProjects.map(card).join("")}</div></section></main>`+footer();
 document.querySelectorAll(".filter").forEach(b=>b.onclick=()=>{
  document.querySelectorAll(".filter").forEach(x=>{x.classList.toggle("active",x===b);x.setAttribute("aria-pressed",x===b)});
  let n=0; document.querySelectorAll(".project-card").forEach(c=>{c.hidden=b.dataset.filter!=="전체"&&c.dataset.category!==b.dataset.filter;if(!c.hidden)n++});$("#count").textContent=n+"개 프로젝트";
 });
}
const list=items=>`<ol class="steps">${items.map(s=>`<li>${esc(s)}</li>`).join("")}</ol>`;
const block=(title,body)=>`<section class="detailblock"><h3>${title}</h3><p>${esc(body)}</p></section>`;
function gallery(p){return p.gallery?.length?`<section class="gallery"><h3>프로젝트 자료</h3>${p.gallery.map(g=>`<figure><img src="${safeUrl(g.image)}" alt="${esc(g.caption)}"><figcaption>${esc(g.caption)}</figcaption></figure>`).join("")}</section>`:""};
function stationEvidence(p){return `<section class="station-evidence"><figure class="station-poster"><img src="${safeUrl(p.artwork.poster)}" alt="환경을 다시 쓰다 — 우산과 쇼핑백 수거 포스터"><figcaption>미리캔버스로 제작한 주민 참여 안내 포스터</figcaption></figure><aside class="station-side"><figure><img src="${safeUrl(p.artwork.logo)}" alt="가치더하기 스테이션 로고"><figcaption>로고</figcaption></figure><div class="station-results"><strong>61.263 <small>kg CO₂e</small></strong><p>제품 생산 배출 회피량 추정</p>${bars([["쇼핑백",22.143,"22.143"],["우산",39.12,"39.120"]],40)}<span>3개월 동안 · 신제품 1:1 대체 가정</span></div></aside></section>`;}
function internContents(p){
 const overview=`<div class="detailtitle"><span class="category">${esc(p.category)}</span><h1>${esc(p.title)}</h1><p class="subtitle">${esc(p.subtitle)}</p><div class="tags">${tags(p)}</div></div><div class="intern-stats"><div><strong>7개</strong><span>에코배움터 동아리</span></div><div><strong>5편 · 7회</strong><span>감탄시네마 운영</span></div><div><strong>91.5%</strong><span>센터 전체 만족 이상</span></div><div><strong>61.263</strong><span>kg CO₂e 배출 회피량 추정</span></div></div><div class="intern-overview">${block("실무 경험 개요",p.problem)}${block("나의 주요 역할",p.role)}</div>`;
 return overview+p.sections.map((s,i)=>`<section class="intern-section" id="${esc(s.id)}"><header class="intern-heading"><h2>${esc(s.title)}</h2></header><div class="intern-body">${s.items.map(item=>`<div class="intern-item"><h3>${esc(item.title)}</h3><p>${esc(item.body)}</p></div>`).join("")}${links(s)}${s.id==="survey"?`<div class="intern-survey">${visual({visual:"survey"})}<div class="intern-repeat"><strong>91.2%</strong><span>재참여 의향 긍정 · 385/422건</span></div></div>`:s.id==="carbon"?stationEvidence({artwork:p.stationArtwork}):""}</div></section>`).join("");
}
function contents(p,printing=false){
 if(p.id==='intern')return internContents(p);
 return `<div class="detailtitle"><span class="category">${esc(p.category)}</span><h1>${esc(p.title)}</h1><p class="subtitle">${esc(p.subtitle)}</p><div class="tags">${tags(p)}</div></div>${p.artwork?stationEvidence(p):`<div class="detail-summary${p.id==="bandage"?" bandage-summary":""}"${p.id==="trashmap"?' style="display:block"':""}>${p.id==="trashmap"?"":`<div class="metric-inline"><strong>${esc(p.metric)}</strong><small>${esc(p.metricLabel)}</small></div>`}<div class="detailvisual">${p.id==="trashmap"?`<img src="${safeUrl(p.image)}" alt="${esc(p.title)} 서비스 화면" style="width:100%;height:auto;max-height:${printing?"180px":"600px"};display:block;object-fit:contain">`:visual(p)}</div></div>`}${links(p)}<div class="project-story">${block("프로젝트 개요",p.problem)}${block("나의 주요 역할",p.role)}<section class="detailblock"><h3>수행 과정</h3>${list(p.steps)}</section><section class="detailblock result"><h3>성과</h3><p>${esc(p.result)}</p></section>${p.economics?block("경제적 가치",p.economics):""}</div>${printing?"":gallery(p)}`;
}
function detail(){
 const requested=new URLSearchParams(location.search).get("id");
 const p=PROJECTS.find(x=>x.id===(["survey","carbon"].includes(requested)?"intern":requested));
 if(!p){$("#app").innerHTML=topbar()+'<main class="wrap section"><h1>프로젝트를 찾을 수 없음</h1><a href="index.html">프로젝트 목록으로</a></main>';return}
 document.title=p.title+" | "+PROFILE.name;
 const i=PROJECTS.indexOf(p);
 $("#app").innerHTML=topbar()+`<main class="wrap detail"><div class="detailnav"><a href="index.html#projects">← 프로젝트 목록</a><button class="button outline small" id="print-one">이 프로젝트 인쇄</button></div><article class="case">${contents(p)}</article><div class="detailnav"><a href="${detailURL(PROJECTS[(i+PROJECTS.length-1)%PROJECTS.length])}">← 이전 프로젝트</a><a href="${detailURL(PROJECTS[(i+1)%PROJECTS.length])}">다음 프로젝트 →</a></div></main>`+footer();
 $("#print-one").onclick=()=>print();
 if(["survey","carbon"].includes(requested))document.getElementById(requested)?.scrollIntoView();
}
function printable(){
 $("#app").innerHTML=topbar()+`<main class="wrap printmain"><div class="printcontrols"><a href="index.html">← 홈으로</a><h2>제출용 PDF 구성</h2><p>프로젝트 선택 후 PDF 저장 / 인쇄. 인쇄 설정: A4 · 머리글 및 바닥글 해제.</p><div id="checks">${PROJECTS.map(p=>`<label><input type="checkbox" value="${p.id}" checked> ${esc(p.title)}</label>`).join("")}</div><div class="actions"><button class="button outline" id="all">전체 선택</button><button class="button outline" id="data-only">데이터·서비스 위주</button><button class="button outline" id="eng-only">문제 해결 위주</button><button class="button primary" id="save">PDF 저장 / 인쇄</button></div></div><div id="sheets"></div></main>`;
 const checks=()=>[...document.querySelectorAll("#checks input")];
 function update(){
 const selected=PROJECTS.filter(p=>checks().some(c=>c.checked&&c.value===p.id));
 $("#sheets").innerHTML=`<section class="sheet cover"><h1 class="portfolio-title">${esc(PROFILE.name)} <span>PORTFOLIO</span></h1><h2 class="portfolio-keywords">${esc(PROFILE.headline)}</h2><p>${esc(PROFILE.intro)}</p>${bio()}<div class="coverlist"><h3>프로젝트 목록</h3>${selected.map(p=>`<div><span>${esc(p.category)}</span><b>${esc(p.title)}</b></div>`).join("")||"<p>선택된 프로젝트 없음</p>"}</div></section>`+selected.map(p=>`<article class="sheet case">${contents(p,true)}</article>`).join("");
 }
 checks().forEach(c=>c.onchange=update);
 $("#all").onclick=()=>{checks().forEach(c=>c.checked=true);update()};
 $("#data-only").onclick=()=>{checks().forEach(c=>c.checked=PROJECTS.find(p=>p.id===c.value).category!=="문제 해결");update()};
 $("#eng-only").onclick=()=>{checks().forEach(c=>c.checked=["semiconductor","alloy","oil","bandage"].includes(c.value));update()};
 $("#save").onclick=()=>print();update();
}
({home,detail,print:printable}[document.body.dataset.page]||home)();
