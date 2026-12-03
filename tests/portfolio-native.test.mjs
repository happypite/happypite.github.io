import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {cleanPortfolioTag,portfolioPosts,portfolioTags,selectPortfolioPosts,portfolioMarkup,portfolioReadingSection,reflectionHTML,NativePortfolio} from '../web/assets/portfolio-native.js';

const topics=[{id:'development',name:'개발'},{id:'research',name:'논문/컨퍼런스'}];
const first={id:'first',status:'published',category:'development',date:'2026-11-10',title:'가나다',tags:[' #2026 ','2026','실습']};
const second={...first,id:'second',category:'research',date:'2026-11-11',title:'나다라',tags:['#2026','논문']};
test('native portfolio shows only real published records and collects arbitrary tags once',()=>{
 const rows=portfolioPosts([first,second,{...first,status:'draft'},{...first,deletedAt:'removed'},{...first,draft:true},{...first,category:'private'}],topics);
 assert.deepEqual(rows,[first,second]);
 assert.deepEqual(portfolioTags(rows),['2026','실습','논문']);
 assert.equal(cleanPortfolioTag(' ＃2027 '),'2027');
 assert.deepEqual(portfolioTags([{...first,tags:[]}]),[]);
 assert.deepEqual(portfolioTags([{...first,tags:['new tag']}]),['new tag']);
});
test('native tags, category and chronological order combine without changing source records',()=>{
 const rows=[first,second];
 assert.deepEqual(selectPortfolioPosts(rows,{tag:'2026',category:'research'}),[second]);
 assert.deepEqual(selectPortfolioPosts(rows,{tag:'2026',order:'newest'}),[second,first]);
 assert.deepEqual(selectPortfolioPosts(rows,{order:'oldest'}),[first,second]);
 assert.deepEqual(selectPortfolioPosts(rows,{order:'title'}),[first,second]);
 assert.deepEqual(selectPortfolioPosts(rows,{tag:'없는 태그'}),[]);
 assert.deepEqual(rows,[first,second]);
});
test('native profile and its separate reflection show the published introduction and retain the remaining writing structure',()=>{
 const html=portfolioMarkup();
 assert.ok(html.includes('<h1>이성민</h1>'));
 assert.ok(html.includes('관심 분야 · 컨설팅'));
 for(const title of ['막힌 이유를 찾아 부족한 기초부터 채우기','내 흥미를 끄는가?','다른 사람에게 설명할 수 있도록 배우기'])assert.ok(html.includes(`<h3>${title}</h3>`));
 assert.equal((html.match(/class="pf-experience"/g)||[]).length,3);
 assert.ok(html.includes('7개월'));
 assert.ok(html.includes('지원하게 된 이유'));
 assert.match(html,/지금은 보안 컨설팅에 관심이 있다/);
 assert.doesNotMatch(html,/<strong>내가 더 알아보고 싶은 질문이 생기는 쪽<\/strong>/);
 assert.ok(html.includes('관심이 생긴 보안 문제를 여러 분야의 관점에서 살펴보기'));
 assert.ok(html.includes('가상의 조직을 대상으로 보안 컨설팅의 흐름 경험하기'));
 assert.ok(!html.includes('[가치관 / 선택 기준]'));
 assert.ok(html.includes('href="/about/direction/"'));
 assert.ok(html.includes('/about/?portfolio=reflection'));
 const reflection=portfolioMarkup(true);
 assert.ok(reflection.includes('<h1>회고</h1>'));
 assert.ok(reflection.includes('class="pf-reflection-body markdown-body"'));
 assert.ok(!reflection.includes('[지금까지의 경험에서'));
 const body=reflectionHTML(fs.readFileSync(new URL('../web/about/reflection.md',import.meta.url),'utf8'));
 for(const heading of ['Dreamhack 웹 워게임','HyperSonic CTF','피싱 메일 모의훈련 환경','MCPol','한눈에 보기'])assert.ok(body.includes(heading));
 assert.ok(body.includes('지키지 못한 무료 배포'));
 assert.doesNotMatch(body,/<strong>/);
 for(const word of ['미션','산출물','수행 과정'])assert.ok(!html.includes(word)&&!reflection.includes(word));
});
test('reading position follows section boundaries, upward scrolling, resized content and the end of a short last section',()=>{
 const sections=[{id:'values',top:80},{id:'experiences',top:400},{id:'archive',top:700},{id:'direction',top:1000}];
 assert.equal(portfolioReadingSection(sections,0),'values');
 assert.equal(portfolioReadingSection(sections,400),'experiences');
 assert.equal(portfolioReadingSection(sections,850),'archive');
 assert.equal(portfolioReadingSection(sections,450),'experiences');
 assert.equal(portfolioReadingSection(sections,850,true),'direction');
 const expanded=sections.map(section=>({...section,top:section.top+(section.id==='archive'||section.id==='direction'?500:0)}));
 assert.equal(portfolioReadingSection(expanded,850),'experiences');
 assert.equal(portfolioReadingSection([],100),null);
});


test('portfolio jumps clear the full mobile rail when fonts wrap it onto another row',t=>{
 const previous=globalThis.getComputedStyle;let direction='row',height=67;
 globalThis.getComputedStyle=()=>({flexDirection:direction});t.after(()=>globalThis.getComputedStyle=previous);
 const nav={},rail={querySelector:()=>nav,getBoundingClientRect:()=>({height})},writes=[];
 const instance={root:{querySelector:()=>rail,style:{setProperty:(name,value)=>writes.push([name,value])}}};
 const update=()=>NativePortfolio.prototype.updateScrollOffset.call(instance);
 assert.equal(update(),92);assert.deepEqual(writes.at(-1),['--portfolio-scroll-offset','92px']);
 height=111;assert.equal(update(),136);assert.equal(writes.length,2);
 update();assert.equal(writes.length,2);
 direction='column';assert.equal(update(),25);assert.equal(writes.at(-1)[1],'25px');
});
