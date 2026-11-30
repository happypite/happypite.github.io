import {isScrapbook} from './scrap-model.js';
import {escapeHTML as esc} from './markdown.js';

export {cleanTag as cleanPortfolioTag} from './tag-utils.js';
import {cleanTag as cleanPortfolioTag,collectTags} from './tag-utils.js';
export function portfolioPosts(posts,topics){return (Array.isArray(posts)?posts:[]).filter(p=>!isScrapbook(p)&&p?.status==='published'&&!p.deletedAt&&!p.draft&&typeof p.id==='string'&&typeof p.title==='string'&&topics.some(t=>t.id===p.category));}
export const portfolioTags=collectTags;
export function selectPortfolioPosts(posts,{tag='',category='',order='newest'}={}){return posts.filter(p=>(!category||p.category===category)&&(!tag||(p.tags||[]).map(cleanPortfolioTag).includes(tag))).sort((a,b)=>order==='title'?a.title.localeCompare(b.title,'ko'):order==='oldest'?(a.date||'').localeCompare(b.date||''):(b.date||'').localeCompare(a.date||''));}
export function portfolioReadingSection(sections,line,atEnd=false){if(!sections.length)return null;if(atEnd)return sections.at(-1).id;return sections.filter(section=>section.top<=line).at(-1)?.id||sections[0].id;}
const prompt=(label,text)=>`<div><dt>${label}</dt><dd>[${text}]</dd></div>`;
const head=(number,title,extra='')=>`<header class="pf-heading"><div><span>${number}</span><h2>${title}</h2></div>${extra}</header>`;
const reflectionsURL='/about/?portfolio=reflection';

const introduction = [
  "아직 보안의 어느 분야를 진로로 삼을지 정하지 않았다. 지금은 **보안 컨설팅**에 관심이 있다. 한 조직의 보안 문제를 이해하려면 웹, 네트워크, 시스템처럼 서로 연결된 기술과 함께 사람들이 실제로 어떻게 일하고 시스템을 관리하는지도 살펴봐야 한다는 점이 흥미롭다.",
  "나이츠프론티어에서 여러 분야를 두루 경험하고, 배운 내용을 낯선 문제에도 적용할 수 있을 만큼 내 것으로 만들고 싶다. 그 과정에서 내가 어떤 문제를 다룰 때 가장 흥미를 느끼는지도 알아가고 싶다."
];
const criteria = [
  {
    "title": "막힌 이유를 찾아 부족한 기초부터 채우기",
    "paragraphs": [
      "무엇을 더 공부할지 정할 때는 최근에 내가 어디에서 막혔는지를 먼저 떠올린다. CTF와 워게임을 하다 보면 풀이를 읽고 결과는 이해했는데, 비슷한 문제를 다시 만났을 때 어디부터 살펴봐야 할지 막막한 경우가 있었다. 그럴 때는 풀이 순서를 다시 외우기보다, 내가 문제를 이해하는 데 어떤 개념이 부족했는지 돌아보는 편이 도움이 됐다. 다음에 조건이 조금 다른 문제를 만나도 첫 단계부터 스스로 생각해 볼 수 있도록, 내가 막힌 부분부터 공부하고 싶다."
    ]
  },
  {
    "title": "내 흥미를 끄는가?",
    "paragraphs": [
      "프로젝트 주제를 정하거나 다음에 무엇을 공부할지 고민할 때는 먼저 지금 꼭 해야 하는 일이 무엇인지 살펴본다. 부족한 기초를 채우거나 맡은 일을 마무리해야 한다면 그 일을 우선한다. 그다음에 선택할 여지가 있다면, 여러 주제 중에서 **내가 더 알아보고 싶은 질문이 생기는 쪽**을 고르는 편이다.",
      "흥미가 있는 주제는 공부하다 막혀도 왜 그런지 한 번 더 찾아보게 된다. 프로젝트에서도 자연스럽게 의견을 내거나 내가 더 해볼 수 있는 일을 찾게 된다. 그래서 꼭 공부해야 하는 내용이 있더라도, 가능하면 내가 궁금해하는 문제와 연결해 보고 싶다. 그렇게 시작했을 때 시간을 더 들여 알아보고, 진행 과정에도 적극적으로 참여할 수 있기 때문이다."
    ]
  },
  {
    "title": "다른 사람에게 설명할 수 있도록 배우기",
    "paragraphs": [
      "새로운 내용을 배울 때는 처음 듣는 사람에게 어떻게 설명할지 생각해 본다. 용어의 뜻을 알고 있어도 그 기술이 왜 필요한지, 어디에 쓰이는지 예를 들어 설명하려 하면 내가 빠뜨린 부분이 드러난다. 동아리에서 학습 내용을 공유하면서도 듣는 사람이 어떤 배경부터 알아야 내용을 이해할 수 있을지 고민했다. 그래서 설명하다 막히는 부분이 생기면 다시 공부하고, 내가 이해한 내용을 내 말과 예시로 풀어낼 수 있는지 확인한다."
    ]
  }
];
const motivation = [
  "외부 활동에서 프로젝트를 진행하면서 **기초가 부족하다는 걸 정말 뼈저리게 느꼈다.** 진행 중에 기본 개념부터 다시 찾아봐야 할 때가 있었다. 기초가 조금이라도 더 탄탄했다면 진행이 더 수월했을 것 같고, 내가 맡아서 해볼 수 있는 일도 더 많았을 텐데 하는 아쉬움이 남았다.",
  "나이츠프론티어에서 다양한 보안 주제를 접하면서 내가 어느 부분을 알고 어디에서 막히는지 점검하고, 부족한 기초부터 다질 수 있을 것 같아 지원했다. 활동 중에 새로 배운 내용이나 이해가 부족했던 부분은 따로 복습하고, 작은 예제로 직접 확인해 보고 싶다."
];
const goal = [
  "**7개월 동안 이루고 싶은 목표는 낯선 보안 문제를 만났을 때 어떤 배경 지식이 필요하고 무엇부터 확인해야 할지 스스로 판단할 수 있게 되는 것이다.** 여러 분야의 기본기를 쌓고, 그 과정에서 특히 더 깊게 공부하고 싶은 분야도 찾고 싶다."
];
const plans = [
  {
    "title": "관심이 생긴 보안 문제를 여러 분야의 관점에서 살펴보기",
    "paragraphs": [
      "나이츠프론티어에서 접한 주제 중 더 알아보고 싶은 질문을 하나 골라 깊게 공부해 보고 싶다. 예를 들어 직원 계정이 유출되면 어떤 업무까지 영향을 받는지 궁금하다면, 인증과 권한의 기본 개념부터 짚고 접속 기록으로 어떤 사실을 확인할 수 있는지 살펴보는 것이다. 중간에 막히는 부분은 기초로 돌아가 다시 확인하고, 마지막에는 처음 듣는 동료도 이해할 수 있도록 구체적인 예를 들어 설명해 보고 싶다. 이렇게 여러 분야를 연결해서 공부하면서 내가 어떤 주제에 더 흥미를 느끼는지도 알아가고 싶다."
    ]
  },
  {
    "title": "가상의 조직을 대상으로 보안 컨설팅의 흐름 경험하기",
    "paragraphs": [
      "예를 들어 고객 정보를 다루는 소규모 서비스를 가정하고, 동료에게 운영 담당자 역할을 부탁해 어떤 정보를 보관하는지, 누가 그 정보에 접근하는지, 보안 관리에 쓸 수 있는 시간과 인력은 어느 정도인지 물어보고 싶다. 답변을 바탕으로 점검할 항목을 정하고, 발견한 문제 중 무엇을 먼저 개선할지 이유와 함께 짧은 제안서로 정리하고 싶다. 제안서를 보여 준 뒤에는 담당자 입장에서 **무엇부터 해야 하는지, 왜 그 조치가 필요한지** 이해됐는지 피드백을 받아 보고 싶다. 그 과정에서 배운 보안 지식을 실제 판단에 써 보고, 컨설팅의 어떤 부분이 나와 잘 맞는지도 알아보고 싶다."
    ]
  }
];

function prose(paragraphs, {className = '', bold = true} = {}) {
  return paragraphs.map(paragraph => `<p${className ? ` class="${className}"` : ''}>${esc(paragraph).replace(/\*\*(.+?)\*\*/g, bold ? '<strong>$1</strong>' : '$1')}</p>`).join('');
}

function profile() {
  return `<header class="pf-profile"><p class="pf-overline">ABOUT / PORTFOLIO</p><h1>이성민</h1><p class="pf-role">관심 분야 · 컨설팅</p>${prose(introduction, {className:'pf-intro'})}</header>`;
}

function values() {
  const cards = criteria.map(({title, paragraphs}, index) => `
    <article><span>0${index + 1}</span><h3>${esc(title)}</h3><div>${prose(paragraphs)}</div></article>
  `).join('');
  return `<section id="portfolio-values" class="pf-section" tabindex="-1">${head('01', '선택의 기준')}<div class="pf-values">${cards}</div></section>`;
}

function experiences(){return `<section id="portfolio-experiences" class="pf-section" tabindex="-1">${head('02','경험으로 보여주는 나','<span class="pf-heading-note">배경에서 기여와 결과까지</span>')}<div class="pf-experiences">${[1,2,3].map(i=>`<details class="pf-experience"><summary><span>0${i}</span><div><h3>${i===1?'[나를 가장 잘 보여주는 활동]':'[활동 제목]'}</h3><p>[활동 기간 · 분야 · 담당 역할]</p></div><b aria-hidden="true">＋</b></summary><div class="pf-experience-body"><p>[활동을 시작한 이유와 나에게 남은 경험을 소개하는 문장]</p><dl>${prompt('배경과 목적','다룬 문제와 이 경험을 선택한 이유')}${prompt('나의 역할과 기여','직접 맡은 일과 중요한 판단')}${prompt('진행 과정','접근 방법, 시도와 검증 과정')}${prompt('결과와 근거','확인된 결과와 코드·문서·이미지·관련 글 링크')}${prompt('배움과 다음 단계','얻은 관점과 아쉬운 점, 이어갈 행동')}</dl></div></details>`).join('')}</div></section>`;}
export const portfolioDirectionPath = '/about/direction/';

export function portfolioDirectionArticleMarkup() {
  const bodyText = paragraphs => prose(paragraphs, {bold:false});
  const criteriaMarkup = criteria.map(({title, paragraphs}) => `
    <h3>${esc(title)}</h3>${bodyText(paragraphs)}
  `).join('');
  const plansMarkup = plans.map(({title, paragraphs}) => `
    <h3>${esc(title)}</h3>${bodyText(paragraphs)}
  `).join('');

  return `
    <article class="pf-direction-article" aria-labelledby="direction-article-title">
      <h1 id="direction-article-title">내가 중요하게 생각하는 것과 나이츠프론티어에서 해보고 싶은 일</h1>
      <p class="pf-direction-article-author">이성민</p>
      ${bodyText(introduction)}
      <section aria-labelledby="direction-article-values">
        <h2 id="direction-article-values">내가 중요하게 생각하는 세 가지 기준</h2>
        ${criteriaMarkup}
      </section>
      <section aria-labelledby="direction-article-goals">
        <h2 id="direction-article-goals">나이츠프론티어에 지원한 이유와 목표</h2>
        ${bodyText(motivation)}${bodyText(goal)}
      </section>
      <section aria-labelledby="direction-article-experiences">
        <h2 id="direction-article-experiences">7개월 동안 해보고 싶은 경험</h2>
        ${plansMarkup}
      </section>
    </article>`;
}

function direction() {
  const experienceDetails = plans.map(({title, paragraphs}) => `
    <details><summary>${esc(title)}<span aria-hidden="true">＋</span></summary>
      <div class="pf-plan-copy">${prose(paragraphs)}</div>
    </details>
  `).join('');

  return `
    <section id="portfolio-direction" class="pf-section" tabindex="-1">
      ${head('04', '다음으로 이어갈 것')}
      <div class="pf-direction">
        <div class="pf-direction-title"><span>KNIGHTS FRONTIER</span><h3>나이츠프론티어와<br>함께할 7개월</h3><a class="pf-direction-read" href="${portfolioDirectionPath}">가치관과 나이츠프론티어 7개월 계획 읽기 <span aria-hidden="true">↗</span></a></div>
        <div>
          <dl class="pf-direction-fields">
            <div><dt>지원하게 된 이유</dt><dd>${prose(motivation)}</dd></div>
            <div><dt>이루고 싶은 것</dt><dd>${prose(goal)}</dd></div>
          </dl>
          <div class="pf-plans">${experienceDetails}</div>
        </div>
      </div>
      <a class="pf-reflection-link" href="${reflectionsURL}"><div><span>REFLECTION</span><h3>경험을 다음 행동으로</h3><p>부족한 점과 그 이유, 앞으로 채워갈 방법을 정리합니다.</p></div><b aria-hidden="true">↗</b></a>
    </section>
  `;
}

function reflection(){return `<article class="pf-reflection"><a class="pf-back" href="/about/">← 포트폴리오로</a><header class="pf-profile"><p class="pf-overline">REFLECTION</p><h1>회고와 보완 계획</h1><p class="pf-intro">[지금까지의 경험에서 발견한 배움과 다음 방향을 담은 소개]</p></header><section class="pf-section">${head('01','활동을 돌아보며')}<dl class="pf-detail-fields">${prompt('돌아볼 기간 / 범위','어느 시점까지 어떤 활동을 돌아보는지')}${prompt('쌓은 경험과 변화','활동을 통해 달라진 생각과 방식')}${prompt('근거가 되는 기록','관련 활동 글의 제목과 링크')}</dl></section><section class="pf-section">${head('02','부족한 점과 그 이유')}<div class="pf-gap-list">${[1,2,3].map(i=>`<details ${i===1?'open':''}><summary>보완할 부분 0${i}<span aria-hidden="true">＋</span></summary><dl>${prompt('부족하다고 느낀 점','더 필요한 역량이나 경험')}${prompt('근거가 된 활동과 상황','어떤 글의 어떤 장면에서 부족함을 느꼈는지')}${prompt('그 원인','무엇이 부족했고 왜 어려웠는지')}</dl></details>`).join('')}</div></section><section class="pf-section">${head('03','보완 계획')}<div class="pf-improvements">${[1,2,3].map(i=>`<article><h3>보완할 부분 0${i}</h3><dl>${prompt('실행할 방법','구체적인 학습·실습·참여 방법')}${prompt('시기 / 빈도','언제 얼마나 자주 실행할지')}${prompt('확인할 변화','보완 여부를 판단할 결과')}</dl></article>`).join('')}</div></section><section class="pf-section">${head('04','다음 행동')}<dl class="pf-detail-fields">${prompt('계속 유지할 점','좋은 습관이나 접근 방식')}${prompt('가장 먼저 시작할 일','보완 계획의 첫 행동')}${prompt('다시 돌아볼 시점','실행 결과를 점검할 때')}</dl></section><a class="pf-back" href="/about/">← 포트폴리오로 돌아가기</a></article>`;}

export function portfolioMarkup(isReflection=false){return `<div class="pf-sheet"><aside class="pf-rail"><a class="pf-rail-home" href="/about/">나를 알아가는 기록<span>PORTFOLIO</span></a>${isReflection?'<p>경험에서 발견한 배움과<br>다음 행동을 연결합니다.</p>':`<nav aria-label="포트폴리오 목차">${[['portfolio-values','01','선택의 기준'],['portfolio-experiences','02','대표 경험'],['portfolio-archive','03','시간의 기록'],['portfolio-direction','04','다음 방향']].map(([id,n,title])=>`<button data-portfolio-jump="${id}"><span>${n}</span>${title}</button>`).join('')}</nav>`}<a class="pf-rail-reflection" href="${reflectionsURL}">회고와 보완 계획 ↗</a></aside><div class="pf-content">${isReflection?reflection():profile()+values()+experiences()+`<section id="portfolio-archive" class="pf-section" tabindex="-1">${head('03','시간을 따라 쌓은 기록','<span class="pf-heading-note" id="pf-total"></span>')}<div id="pf-archive"></div><div class="pf-category-directory"><p>분야별로 둘러보기</p><div id="about-topics" class="about-topics"></div></div></section>`+direction()}</div></div>`;}

export class NativePortfolio{
 constructor(root,{store,topics,onOpenPost}){this.root=root;this.store=store;this.topics=topics;this.onOpenPost=onOpenPost;this.isReflection=null;this.state={};this.readingFrame=0;this.scheduleReadingPosition=()=>{if(this.readingFrame)return;this.readingFrame=requestAnimationFrame(()=>{this.readingFrame=0;this.updateReadingPosition();});};this.readingObserver=typeof ResizeObserver==='undefined'?null:new ResizeObserver(this.scheduleReadingPosition);root.setAttribute('tabindex','0');this.syncURL();store.listeners.push(()=>this.renderArchive());window.addEventListener('popstate',()=>this.syncURL());root.addEventListener('scroll',this.scheduleReadingPosition,{passive:true});window.addEventListener('resize',this.scheduleReadingPosition);
  root.addEventListener('click',event=>{const jump=event.target.closest('[data-portfolio-jump]');if(jump){this.updateScrollOffset();const target=root.querySelector('#'+jump.dataset.portfolioJump);target?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});target?.focus({preventScroll:true});return;}const mode=event.target.closest('[data-pf-view]');if(mode){this.state.view=mode.dataset.pfView;this.saveState();this.renderArchive();root.querySelector('[data-pf-view="'+this.state.view+'"]')?.focus({preventScroll:true});return;}const note=event.target.closest('[data-portfolio-note]');if(note&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey){event.preventDefault();this.onOpenPost(note.dataset.portfolioNote,note);}});
  root.addEventListener('change',event=>{const key=event.target.dataset.pfSelect;if(key){this.state[key]=event.target.value;this.saveState();this.renderArchive();root.querySelector('[data-pf-select="'+key+'"]')?.focus({preventScroll:true});}});
 }
 syncURL(){const url=new URL(location.href),isReflection=url.pathname.replace(/\/index\.html$/,'').replace(/\/$/,'')==='/about'&&url.searchParams.get('portfolio')==='reflection';this.state={category:url.searchParams.get('pfCategory')||'',order:['oldest','title'].includes(url.searchParams.get('pfOrder'))?url.searchParams.get('pfOrder'):'newest',view:url.searchParams.get('pfView')==='list'?'list':'timeline'};if(this.isReflection!==isReflection){this.isReflection=isReflection;this.root.innerHTML=portfolioMarkup(isReflection);this.root.scrollTop=0;this.readingObserver?.disconnect();for(const element of this.root.querySelectorAll('.pf-content,.pf-rail'))this.readingObserver?.observe(element);}this.renderArchive();this.scheduleReadingPosition();}
 updateScrollOffset(){const rail=this.root.querySelector('.pf-rail'),nav=rail?.querySelector('nav');const offset=nav&&getComputedStyle(nav).flexDirection==='row'?Math.ceil(rail.getBoundingClientRect().height)+(parseFloat(getComputedStyle(rail).top)||0)+25:25;if(this.scrollOffset!==offset){this.scrollOffset=offset;this.root.style.setProperty('--portfolio-scroll-offset',offset+'px');}return offset;}
 updateReadingPosition(){if(!this.root.getClientRects().length)return;this.updateScrollOffset();const buttons=[...this.root.querySelectorAll('[data-portfolio-jump]')];if(!buttons.length)return;const rootTop=this.root.getBoundingClientRect().top,nav=this.root.querySelector('.pf-rail nav'),horizontal=getComputedStyle(nav).flexDirection==='row';const line=horizontal?Math.max(rootTop,this.root.querySelector('.pf-rail').getBoundingClientRect().bottom)+25:rootTop+60;const sections=buttons.map(button=>this.root.querySelector('#'+button.dataset.portfolioJump)).filter(Boolean).map(section=>({id:section.id,top:section.getBoundingClientRect().top}));const atEnd=this.root.scrollTop>0&&this.root.scrollTop+this.root.clientHeight>=this.root.scrollHeight-2;const active=portfolioReadingSection(sections,line,atEnd);for(const button of buttons){if(button.dataset.portfolioJump===active)button.setAttribute('aria-current','location');else button.removeAttribute('aria-current');}}
 saveState(){const url=new URL(location.href);url.searchParams.delete('pfTag');for(const [key,param,defaultValue] of [['category','pfCategory',''],['order','pfOrder','newest'],['view','pfView','timeline']]){if(this.state[key]&&this.state[key]!==defaultValue)url.searchParams.set(param,this.state[key]);else url.searchParams.delete(param);}history.pushState({},'',url.pathname+url.search+url.hash);}
 renderArchive(){const mount=this.root.querySelector('#pf-archive');if(!mount)return;const posts=portfolioPosts(this.store.posts,this.topics),rows=selectPortfolioPosts(posts,this.state),s=this.state,legacyTag=cleanPortfolioTag(new URL(location.href).searchParams.get('pfTag')),studyLink=legacyTag?'/projects/?tag='+encodeURIComponent(legacyTag):'/projects/';this.root.querySelector('#pf-total').textContent=posts.length+'개의 기록';
  mount.innerHTML=`<div class="pf-record-controls"><div class="pf-view-tabs" role="group" aria-label="기록 보기 방식"><button data-pf-view="timeline" aria-pressed="${s.view==='timeline'}">Timeline</button><button data-pf-view="list" aria-pressed="${s.view==='list'}">글 목록</button></div><div class="pf-selects"><label>분야<select data-pf-select="category" aria-label="활동 분야"><option value="">전체 분야</option>${this.topics.map(t=>`<option value="${t.id}" ${s.category===t.id?'selected':''}>${t.name}</option>`).join('')}</select></label><label>정렬<select data-pf-select="order" aria-label="활동 정렬">${[['newest','최신순'],['oldest','오래된순'],['title','제목순']].map(([value,name])=>`<option value="${value}" ${s.order===value?'selected':''}>${name}</option>`).join('')}</select></label></div></div><a class="pf-study-tags" href="${esc(studyLink)}">공부 기록에서 태그로 찾기 ↗</a><p class="pf-result-count" role="status">${rows.length}개의 기록${s.category?'<button data-pf-reset>필터 초기화 ↺</button>':''}</p>${rows.length?this.recordMarkup(rows):'<div class="pf-empty"><p>조건에 맞는 기록이 없습니다.</p><span>다른 분야를 선택해 주세요.</span></div>'}`;
  mount.querySelector('[data-pf-reset]')?.addEventListener('click',()=>{this.state.category='';this.saveState();this.renderArchive();});
  const category=this.root.querySelector('#about-topics');category.innerHTML=this.topics.map(t=>`<button data-open="${t.id}"><span>${t.name}</span><small>${posts.filter(p=>p.category===t.id).length}</small><b aria-hidden="true">↗</b></button>`).join('');
  this.scheduleReadingPosition();
 }
 rowMarkup(post){return `<article class="pf-record"><div class="pf-record-meta"><time datetime="${esc(post.date)}">${esc(post.date)}</time><span>${esc(this.topics.find(t=>t.id===post.category)?.name||'')}</span></div><h3><a href="/projects/?note=${encodeURIComponent(post.id)}" data-portfolio-note="${esc(post.id)}">${esc(post.title)}<span aria-hidden="true">↗</span></a></h3>${post.summary?`<p>${esc(post.summary)}</p>`:''}</article>`;}
 recordMarkup(rows){if(this.state.view==='list')return `<div class="pf-record-list">${rows.map(p=>this.rowMarkup(p)).join('')}</div>`;const groups=new Map();for(const p of rows){const year=/^\d{4}/.exec(p.date||'')?.[0]||'날짜 미정';if(!groups.has(year))groups.set(year,[]);groups.get(year).push(p);}const years=[...groups.keys()].sort((a,b)=>this.state.order==='oldest'?a.localeCompare(b):b.localeCompare(a));return `<div class="pf-timeline">${years.map(year=>`<section class="pf-year"><h3>${year}</h3><div>${groups.get(year).map(p=>this.rowMarkup(p)).join('')}</div></section>`).join('')}</div>`;}
}
