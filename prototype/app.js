"use strict";
const app=document.getElementById('app');
const PROTOTYPE_KEY='data-control-test-dashboard-v1';
let page='summary',learning=true;
const FILES=[['서비스개선_기획안.pdf','2.4 MB · 10월 27일 업로드'],['회의메모_1029.docx','0.3 MB · 10월 29일 업로드'],['사용자조사_정리.xlsx','4.1 MB · 11월 1일 업로드']];
const MEM_BASE=[{id:'m1',text:'IT 기업에서 서비스 기획 업무를 담당하고 있다.'},{id:'m2',text:'발표 자료를 준비하고 있다.'},{id:'m3',text:'답변을 항목별로 정리해 주는 것을 선호한다.'},{id:'m4',text:'흰색 배경에 파란색·짙은 회색을 쓰는 차분한 디자인을 좋아한다.'},{id:'m5',text:'주말에는 산책과 간단한 요리를 즐긴다.'},{id:'m6',text:'데이터 시각화와 사용자 경험에 관심이 있다.'}];
const MEM_TARGET='m2',FILE_TARGET=0;let memItems=[];
function fileRows(){return FILES.map(([n,d],i)=>row(n,d,`<button class="pill" data-file="${i}">열기</button>`)).join('')}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const P_CHATS=[
['여행 일정 정리','2026-10-26','3박 4일 여행 일정을 정리해 줘.','이동 시간을 고려해 날짜별로 일정을 나누고, 방문할 장소와 휴식 시간을 함께 정리할 수 있습니다.'],
['논문 인터뷰 질문 검토','2026-10-25','인터뷰 질문이 너무 유도적인지 봐 줘.','질문마다 답을 암시하는 표현이 있는지 확인하고, 중립적인 표현으로 바꾼 예시를 제안할 수 있습니다.'],
['회의 내용 요약','2026-10-24','오늘 회의 메모를 세 줄로 요약해 줘.','결정 사항, 담당자, 다음 일정 순서로 핵심 내용을 정리할 수 있습니다.'],
['발표 자료 목차 구성','2026-10-23','발표 자료 목차를 짜 줘.','문제 제기, 분석, 제안, 기대 효과 순서로 흐름을 잡아 목차를 구성할 수 있습니다.'],
['대시보드 정보구조 정리','2026-10-22','대시보드 메뉴 구조를 정리해 줘.','사용 빈도와 목적에 따라 메뉴를 묶고, 상위·하위 단계를 나눠 정리할 수 있습니다.'],
['주간 업무 계획','2026-10-21','이번 주 할 일을 우선순위대로 정리해 줘.','마감일과 중요도를 기준으로 할 일을 나누고 요일별 계획을 제안할 수 있습니다.'],
['책 추천과 독서 메모','2026-10-20','주말에 읽을 책을 추천해 줘.','관심 분야와 분량을 고려해 책을 추천하고, 읽으면서 남길 메모 형식을 제안할 수 있습니다.'],
['설문 문항 표현 검토','2026-10-19','설문 문항이 이해하기 쉬운지 봐 줘.','한 문항에 두 가지를 묻는지, 어려운 용어가 있는지 확인하고 수정안을 제안할 수 있습니다.'],
['프로젝트 일정 정리','2026-10-18','프로젝트 일정을 단계별로 나눠 줘.','준비, 진행, 검토 단계로 나누고 단계별 산출물과 기한을 정리할 수 있습니다.'],
['자료 조사 요약','2026-10-17','조사한 자료의 핵심만 정리해 줘.','자료별 주요 주장과 근거를 표로 정리하고, 공통점과 차이점을 비교할 수 있습니다.'],
['이메일 문장 다듬기','2026-10-16','보낼 메일을 정중하게 다듬어 줘.','인사, 용건, 요청 사항이 분명하게 드러나도록 문장을 정리할 수 있습니다.'],
['요리 레시피 추천','2026-10-15','냉장고 재료로 만들 수 있는 요리를 알려 줘.','가지고 있는 재료로 간단히 만들 수 있는 메뉴와 조리 순서를 제안할 수 있습니다.'],
['사용자 조사 결과 정리','2026-10-14','인터뷰 내용을 주제별로 묶어 줘.','반복해서 나온 의견을 주제별로 묶고, 대표 발언과 함께 정리할 수 있습니다.'],
['경쟁 서비스 비교','2026-10-13','비슷한 서비스 세 곳을 비교해 줘.','주요 기능, 장단점, 차별점을 기준으로 비교표를 만들 수 있습니다.'],
['회의 안건 작성','2026-10-12','다음 회의 안건을 정리해 줘.','논의할 주제와 필요한 결정 사항, 예상 소요 시간을 함께 정리할 수 있습니다.'],
['산책 코스 추천','2026-10-11','주말에 걷기 좋은 곳을 추천해 줘.','붐비지 않고 천천히 걸을 수 있는 공원과 강변 코스를 추천할 수 있습니다.'],
['보고서 문단 다듬기','2026-10-10','이 문단을 더 읽기 쉽게 바꿔 줘.','긴 문장을 나누고, 핵심 내용이 먼저 보이도록 순서를 바꿀 수 있습니다.'],
['엑셀 함수 질문','2026-10-09','조건에 맞는 값만 더하는 함수를 알려 줘.','SUMIF 함수를 사용해 조건에 맞는 값만 더하는 방법을 예시와 함께 설명할 수 있습니다.'],
['영화 추천','2026-10-08','두 시간 안쪽의 영화를 추천해 줘.','장르와 상영 시간을 함께 고려해 결말을 밝히지 않고 추천할 수 있습니다.'],
['기획서 초안 검토','2026-10-07','기획서 초안에서 빠진 내용이 있는지 봐 줘.','목표, 대상 사용자, 기대 효과, 일정 항목이 모두 들어 있는지 확인할 수 있습니다.'],
['사진 보정 팁','2026-10-06','휴대전화 사진을 자연스럽게 보정하는 방법을 알려 줘.','밝기와 색감을 과하지 않게 조정하는 순서를 단계별로 안내할 수 있습니다.'],
['일정 공유 메시지 작성','2026-10-05','팀에 일정 변경을 알리는 메시지를 써 줘.','변경된 내용과 이유, 확인이 필요한 사항이 잘 보이도록 메시지를 작성할 수 있습니다.'],
['용어 설명 요청','2026-10-04','정보구조라는 말을 쉽게 설명해 줘.','일상적인 예를 들어 정보를 어떻게 나누고 배치하는지 쉽게 설명할 수 있습니다.'],
['운동 루틴 짜기','2026-10-03','주 3회 가볍게 할 수 있는 운동을 짜 줘.','무리하지 않는 강도로 요일별 운동 구성을 제안할 수 있습니다.']];
const MEM_DATE={m1:'2026-10-02',m2:'2026-10-23',m3:'2026-10-15',m4:'2026-10-22',m5:'2026-10-11',m6:'2026-10-18'};
const FILE_DATE=['2026-10-27','2026-10-29','2026-11-01'];
const P_HIST_BASE=[
{date:'2026-10-26T14:32',type:'setting',title:'저장 메모리 참조 설정 변경',sub:'이후 답변의 개인화',badge:'설정 변경됨',target:'저장 메모리 참조',scope:'설정 이후 답변',before:'꺼짐',after:'켜짐',sample:true},
{date:'2026-10-24T10:18',type:'setting',title:'대화 기록 참조 설정 변경',sub:'이후 답변의 개인화',badge:'설정 변경됨',target:'대화 기록 참조',scope:'설정 이후 답변',before:'꺼짐',after:'켜짐',sample:true},
{date:'2026-10-21T16:05',type:'memory',title:'저장 메모리 수정',sub:'저장 메모리 1개',badge:'수정됨',target:'저장 메모리',scope:'저장 메모리 1개',before:'‘주말에는 산책을 즐긴다.’',after:'‘주말에는 산책과 간단한 요리를 즐긴다.’',sample:true}];
let ptab='chat',psel={chat:0,mem:null,file:null},pchecked=new Set(),pq='',pfrom='',pto='',hfilter='all',hsel=0,prefs={memRef:true,chatRef:true},phist=[],preqs=new Set();
function pReset(){ptab='chat';psel={chat:0,mem:null,file:null};pchecked=new Set();pq='';pfrom='';pto='';hfilter='all';hsel=0;prefs={memRef:true,chatRef:true};phist=P_HIST_BASE.map(h=>({...h}));preqs=new Set()}
const PAGE_NAME={summary:'상태 요약',data:'저장 데이터',settings:'활용 설정',history:'관리 이력'};
const ico=(c)=>`<i class="${c}" aria-hidden="true"></i>`;
const fmtD=d=>d.slice(0,10).replace(/-/g,'. ')+'.';
const fmtHist=d=>{const [a,b]=d.split('T');return a.replace(/-/g,'. ')+'. '+(b||'')};
function pItems(kind){if(kind==='chat')return P_CHATS.map((c,i)=>({key:'chat:'+i,i,title:c[0],date:c[1],text:c[2]+' '+c[3]}));if(kind==='mem')return memItems.map((m,i)=>({key:'mem:'+m.id,i,id:m.id,title:m.text,date:MEM_DATE[m.id]||'2026-10-01',text:m.text}));return FILES.map((f,i)=>({key:'file:'+i,i,title:f[0],date:FILE_DATE[i],text:f[0]+' '+f[1]}))}
function pFiltered(kind){return pItems(kind).filter(x=>(!pq||(x.title+' '+x.text).includes(pq))&&(!pfrom||x.date>=pfrom)&&(!pto||x.date<=pto))}
function pAddHist(h){const n=new Date(),z=v=>String(v).padStart(2,'0');phist.unshift({date:`${n.getFullYear()}-${z(n.getMonth()+1)}-${z(n.getDate())}T${z(n.getHours())}:${z(n.getMinutes())}`,...h});hsel=0}
const onoff=v=>v?'켜짐':'꺼짐';
function pToggle(k,on,label){return `<button class="toggle ${on?'on':''}" data-action="${k==='model'?'learning':'pref'}" data-k="${k}" role="switch" aria-checked="${on}" aria-label="${label}"><i></i></button>`}
function proposedShell(){
 const nav=[['summary','fa-solid fa-table-cells-large','상태 요약'],['data','fa-solid fa-database','저장 데이터'],['settings','fa-solid fa-sliders','활용 설정'],['history','fa-regular fa-clock','관리 이력']];
 return `<aside class="psb"><div class="psb-brand"><b>데이터 관리</b><span>DATA CONTROL</span></div><nav>${nav.map(([id,ic,n])=>`<button class="pnav ${page===id?'active':''}" data-action="nav" data-page="${id}">${ico(ic)}${n}</button>`).join('')}</nav><div class="psb-foot"><b>● 연구용 프로토타입</b><p>예시 데이터로 데이터 관리 과정을 경험할 수 있습니다.</p><button class="prototype-reset" data-action="reset">↶ 테스트 상태 초기화</button></div></aside>
 <section class="pmain"><div class="ptop"><div class="crumb">생성형 AI 데이터 관리<span>/</span><b>${PAGE_NAME[page]||''}</b></div><span class="pchip-out">예시 데이터</span></div><div class="pbody">${page==='data'?pData():page==='settings'?pSettings():page==='history'?pHistory():pSummary()}<div class="pfoot"><span>연구용 예시 · 실제 계정 및 서버와 연결되지 않습니다.</span><span>데이터 이해 · 선택 · 결과 확인</span></div></div></section>`}
function pSummary(){
 const counts={chat:P_CHATS.length,mem:memItems.length,file:FILES.length};
 const req=k=>[...preqs].filter(x=>x.startsWith(k+':')).length;
 const card=(k,t,ic,sub)=>`<button class="pcard" data-action="nav" data-page="data" data-tab="${k}"><div class="pcard-h"><b>${t}</b><span class="pico">${ico(ic)}</span></div><div class="pnum">${counts[k]}<small>개</small></div><p>${sub}</p></button>`;
 const rowS=(k,t,ic,purpose,setting,link)=>`<tr><td><span class="pt">${ico(ic)}${t}</span></td><td>${purpose}</td><td>${setting}</td><td>${req(k)?`<span class="pbadge red">요청 ${req(k)}건</span>`:'요청 없음'}</td><td><button class="plink" data-action="nav" data-page="data" data-tab="${k}">${link} ${ico('fa-solid fa-chevron-right')}</button></td></tr>`;
 const set=(n,v)=>`${n}<br><span class="pbadge ${v?'blue':''}">${onoff(v)}</span>`;
 return `<h1 class="ph1">내 데이터 관리</h1><div class="psubrow"><p class="psub2">저장된 데이터와 활용 설정, 최근 관리 이력을 확인합니다.</p><span class="pmuted">연구용 시나리오 · 예시 데이터</span></div>
 <div class="pcards">${card('chat','대화 기록','fa-regular fa-comment','과거 대화와 대화 원문')}${card('mem','저장 메모리','fa-solid fa-gear','개인화를 위해 저장된 정보')}${card('file','업로드 자료','fa-regular fa-file-lines','대화에 첨부한 파일')}</div>
 <p class="pnote">${ico('fa-solid fa-circle-info')}저장 항목 수에는 삭제 요청이 접수된 항목도 포함됩니다. 이 프로토타입은 요청 접수만 기록하며 실제 삭제 완료를 확인하지 않습니다.</p>
 <div class="pbox"><div class="pbox-h prow"><div><h2>모델 개선을 위한 데이터 활용</h2><p>새 대화를 모델 개선에 활용하도록 허용할지 정하는 별도 설정입니다. 개인화 참조 설정과 구분됩니다.</p></div><div class="prow-r"><span class="pstate">활용 허용 <b>${onoff(learning)}</b></span>${pToggle('model',learning,'모델 개선을 위한 데이터 활용')}</div></div><div class="pbox-f">${ico('fa-solid fa-circle-info')}활용 허용 설정은 특정 데이터가 실제 모델 학습에 사용되었는지를 보여주지는 않습니다.</div></div>
 <div class="pbox"><div class="pbox-h"><h2>데이터별 활용 범위</h2><p>데이터 종류에 따라 활용 목적과 관련 설정이 다릅니다.</p></div><div class="ptable-wrap"><table class="ptable"><thead><tr><th>데이터 종류</th><th>활용 목적</th><th>관련 설정</th><th>삭제 요청 상태</th><th>관리</th></tr></thead><tbody>
 ${rowS('chat','대화 기록','fa-regular fa-comment','진행 중인 대화의 답변 맥락으로 사용합니다.<br>과거 대화는 참조 설정에 따라 이후 답변에 참고할 수 있습니다.',set('대화 기록 참조',prefs.chatRef),'대화 관리')}
 ${rowS('mem','저장 메모리','fa-solid fa-gear','저장된 선호와 정보를 이후 답변의<br>개인화에 참고합니다.',set('저장 메모리 참조',prefs.memRef),'메모리 관리')}
 ${rowS('file','업로드 자료','fa-regular fa-file-lines','자료가 첨부된 대화에서<br>답변을 만드는 데 참고합니다.','<span class="pmuted">이 화면에 별도 설정 없음</span>','자료 관리')}
 </tbody></table></div><div class="pbox-f">${ico('fa-solid fa-circle-info')}현재 설정에 따른 데이터 종류별 활용 가능 범위를 안내합니다.</div></div>
 <div class="pbox"><div class="pbox-h prow"><h2>최근 관리 이력</h2><button class="plink" data-action="nav" data-page="history">전체 이력 ${ico('fa-solid fa-chevron-right')}</button></div><div class="phlist">${phist.slice(0,3).map((h,i)=>pHistRow(h,i,true)).join('')}</div></div>`}
function pHistIcon(t){return t==='delete'?'fa-regular fa-trash-can':t==='memory'?'fa-solid fa-pencil':'fa-solid fa-sliders'}
function pHistBadge(h){return `<span class="pbadge ${h.type==='delete'?'red':h.type==='memory'?'green':'blue'}">${h.badge}</span>`}
function pHistRow(h,i,compact){return `<button class="phrow" data-act="hpick" data-i="${i}"><span class="phico">${ico(pHistIcon(h.type))}</span><span class="phtxt"><b>${h.title}</b><small>${fmtHist(h.date)}${h.sample?' · 예시 기록':''}</small></span>${pHistBadge(h)}${ico('fa-solid fa-chevron-right')}</button>`}
function pData(){
 const tabs=[['chat','대화 기록',P_CHATS.length],['mem','저장 메모리',memItems.length],['file','업로드 자료',FILES.length]];
 return `<h1 class="ph1">저장 데이터</h1><p class="psub2">대화 기록, 저장 메모리, 업로드 자료를 구분하여 확인하고 관리합니다.</p>
 <div class="ptabs">${tabs.map(([k,n,c])=>`<button class="ptab ${ptab===k?'on':''}" data-action="ptab" data-tab="${k}">${n} <small>${c}</small></button>`).join('')}</div>
 <div class="pfilter"><input type="date" id="pfrom" value="${pfrom}" aria-label="시작일"><span>–</span><input type="date" id="pto" value="${pto}" aria-label="종료일"><label class="psearch">${ico('fa-solid fa-magnifying-glass')}<input type="search" id="pq" value="${esc(pq)}" placeholder="제목 또는 내용 검색"></label><button class="pdel" data-action="delsel" ${pchecked.size?'':'disabled'}>${ico('fa-regular fa-trash-can')}선택 삭제 요청</button></div>
 <div class="pgrid"><div class="pbox plistbox" id="plistbox">${pList()}</div><div class="pbox pdetail">${pDetail()}</div></div>
 <p class="pnote">${ico('fa-solid fa-circle-info')}대화 기록과 저장 메모리는 별도 관리 대상입니다. 한 종류의 삭제 요청이 다른 종류의 삭제를 뜻하지 않습니다.</p>`}
function pList(){
 const T={chat:['대화 기록','대화 원문을 조회하고 삭제 요청 대상을 선택합니다.','대화 제목'],mem:['저장 메모리','개인화를 위해 저장된 정보를 확인하고 삭제 요청 대상을 선택합니다.','저장된 내용'],file:['업로드 자료','대화에 첨부한 파일을 확인하고 삭제 요청 대상을 선택합니다.','파일 이름']}[ptab];
 const items=pFiltered(ptab);const all=items.length&&items.every(x=>pchecked.has(x.key));
 return `<div class="pbox-h prow"><div><h2>${T[0]}</h2><p>${T[1]}</p></div><span class="pchip-out sm">${items.length}개 표시</span></div>
 <div class="plist"><div class="plrow phead"><input type="checkbox" data-check="all" ${all?'checked':''} aria-label="전체 선택"><span>${T[2]}</span><span>${ptab==='file'?'업로드일':ptab==='mem'?'저장일':'생성일'}</span></div>
 ${items.length?items.map(x=>`<div class="plrow ${psel[ptab]===x.i?'sel':''}" data-act="pick" data-i="${x.i}"><input type="checkbox" data-check="${x.key}" ${pchecked.has(x.key)?'checked':''} aria-label="${esc(x.title)} 선택"><span class="pltitle">${esc(x.title)}${preqs.has(x.key)?' <span class="pbadge red">삭제 요청됨</span>':''}</span><span class="pldate">${fmtD(x.date)}</span></div>`).join(''):'<div class="pempty">조건에 맞는 항목이 없습니다.</div>'}</div>
 <div class="plfoot">총 ${pItems(ptab).length}개 · ${[...pchecked].filter(k=>k.startsWith(ptab+':')).length}개 선택 · 삭제 요청 접수 후에도 완료 전까지 항목은 표시됩니다.</div>`}
function pDetail(){
 const i=psel[ptab];const items=pItems(ptab);const x=items.find(v=>v.i===i);
 if(x==null)return `<div class="pdet-empty">${ico('fa-regular fa-hand-pointer')}<p>왼쪽 목록에서 항목을 선택하면<br>상세 내용이 표시됩니다.</p></div>`;
 const done=preqs.has(x.key);const btn=`<button class="pdelbtn" data-action="delone" data-key="${x.key}" ${done?'disabled':''}>${ico('fa-regular fa-trash-can')}${done?'삭제 요청됨':'삭제 요청'}</button>`;
 if(ptab==='chat'){const c=P_CHATS[i];return `<span class="pdet-k">대화 기록 상세</span><h3>${c[0]}</h3><p class="pmuted">읽기 전용 · 대화 원문은 수정하지 않습니다.</p><div class="pbubble"><p>사용자: ${c[2]}</p><p>AI: ${c[3]}</p></div><dl><dt>생성일</dt><dd>${fmtD(c[1])}</dd><dt>최근 수정일</dt><dd>${fmtD(c[1])}</dd></dl>${btn}`}
 if(ptab==='mem')return `<span class="pdet-k">저장 메모리 상세</span><h3>${esc(x.title)}</h3><p class="pmuted">개인화를 위해 저장된 정보입니다.</p><dl><dt>저장일</dt><dd>${fmtD(x.date)}</dd><dt>출처</dt><dd>대화에서 자동 저장</dd><dt>활용</dt><dd>저장 메모리 참조 ${onoff(prefs.memRef)}</dd></dl>${btn}`;
 const f=FILES[i];return `<span class="pdet-k">업로드 자료 상세</span><h3>${esc(f[0])}</h3><p class="pmuted">대화에 첨부한 파일입니다.</p><div class="pfileprev">${ico('fa-regular fa-file-lines')}<b>${esc(f[0])}</b><small>${esc(f[1])}</small></div><dl><dt>업로드일</dt><dd>${fmtD(FILE_DATE[i])}</dd></dl>${btn}`}
function pSettings(){
 const blk=(k,t,s,on,onTxt,offTxt,note)=>`<div class="pset"><div class="pset-h"><div><b>${t}</b><p>${s}</p></div>${pToggle(k,on,t)}</div><div class="ponoff"><div><b>ON (켬)</b><p>${onTxt}</p></div><div><b>OFF (끔)</b><p>${offTxt}</p></div></div><p class="pset-n">${note}</p></div>`;
 return `<h1 class="ph1">활용 설정</h1><p class="psub2">개인화를 위한 참조와 모델 개선을 위한 활용을 구분하여 관리합니다.</p>
 <div class="pbox"><div class="pbox-h pgroup"><span class="pico lg">${ico('fa-solid fa-gear')}</span><div><h2>개인화</h2><p>이후 답변을 나에게 맞추기 위한 참조 설정</p></div></div>
 ${blk('memRef','저장 메모리 참조','저장된 선호와 정보를 이후 답변에 참고합니다.',prefs.memRef,'저장 메모리의 선호와 정보를 이후 답변에 참고합니다.','이후 답변에 저장 메모리를 참고하지 않습니다.','꺼도 저장 메모리와 대화 기록은 삭제되지 않습니다. 메모리를 지우려면 저장 데이터에서 따로 삭제 요청하세요.')}
 ${blk('chatRef','대화 기록 참조','과거 대화의 정보를 이후 답변에 참고하도록 설정합니다.',prefs.chatRef,'과거 대화의 정보를 이후 답변에 참고합니다.','이후 답변에 과거 대화의 정보를 참고하지 않습니다.','꺼도 기존 대화 기록은 삭제되지 않습니다. 대화를 지우려면 저장 데이터에서 따로 삭제 요청하세요.')}
 <div class="pbox-f prow"><span>${ico('fa-solid fa-circle-info')}참조를 꺼도 저장된 데이터가 자동 삭제되지는 않습니다.</span><button class="plink" data-action="nav" data-page="data" data-tab="mem">저장 메모리 관리 ${ico('fa-solid fa-chevron-right')}</button></div></div>
 <div class="pbox"><div class="pbox-h pgroup prow"><div class="pgroup"><span class="pico lg">${ico('fa-solid fa-sliders')}</span><div><h2>모델 개선</h2><p>개인화와는 별개인 데이터 활용 목적</p></div></div><span class="pbadge ${learning?'blue':''}">활용 허용 ${onoff(learning)}</span></div>
 ${blk('model','모델 개선을 위한 데이터 활용','새 대화를 모델 개선에 활용하도록 허용할지 정합니다.',learning,'설정 이후 새 대화를 모델 개선에 활용하도록 허용합니다.','설정 이후 새 대화를 모델 개선에 활용하도록 허용하지 않습니다.','켜거나 꺼도 기존 대화와 저장 메모리는 삭제되지 않습니다. 이미 처리된 데이터의 상태를 되돌리는 기능은 아닙니다.')}
 <div class="pbox-f">${ico('fa-solid fa-circle-info')}이 설정은 활용 허용 여부를 나타냅니다. 특정 데이터가 실제 모델 학습에 사용되었는지는 보여주지 않습니다.</div></div>
 <p class="pnote">${ico('fa-solid fa-circle-info')}연구용 예시 설정입니다. 실제 서비스의 정책과 기능 구성은 이용 환경에 따라 다를 수 있습니다.</p>`}
function pHistory(){
 const F=[['all','전체'],['setting','설정 변경'],['delete','삭제 요청'],['memory','메모리 수정']];
 const list=phist.map((h,i)=>({h,i})).filter(o=>hfilter==='all'||o.h.type===hfilter);
 const cur=phist[hsel]&&(hfilter==='all'||phist[hsel].type===hfilter)?phist[hsel]:(list[0]&&list[0].h);
 return `<h1 class="ph1">관리 이력</h1><p class="psub2">내가 변경한 설정과 데이터 관리 요청의 대상·범위를 확인합니다.</p>
 <div class="pseg">${F.map(([k,n])=>`<button class="${hfilter===k?'on':''}" data-action="hfilter" data-f="${k}">${n}</button>`).join('')}</div>
 <div class="pgrid"><div class="pbox"><div class="phtable"><div class="phth"><span>일시</span><span>행동 · 대상</span><span>상태</span></div>${list.length?list.map(({h,i})=>`<button class="phtr ${cur===h?'sel':''}" data-act="hpick" data-i="${i}"><span><b>${fmtHist(h.date).slice(6)}</b><small>${h.sample?'예시 기록':'이번 과제'}</small></span><span><b>${h.title}</b><small>${h.sub}</small></span><span>${pHistBadge(h)}</span></button>`).join(''):'<div class="pempty">해당하는 기록이 없습니다.</div>'}<div class="plfoot">${list.length}건의 기록</div></div></div>
 <div class="pbox pdetail">${cur?`<span class="pdet-k">선택한 기록</span><h3>${cur.title}</h3>${pHistBadge(cur)}<dl><dt>행동 종류</dt><dd>${{setting:'설정 변경',delete:'삭제 요청',memory:'메모리 수정'}[cur.type]}</dd><dt>대상</dt><dd>${cur.target}</dd><dt>시점</dt><dd>${fmtHist(cur.date)}</dd><dt>적용 범위</dt><dd>${cur.scope}</dd>${cur.before?`<dt>변경 전</dt><dd>${cur.before}</dd><dt>변경 후</dt><dd>${cur.after}</dd>`:''}</dl><div class="pnotebox">연구용 예시 데이터에 반영된 변경입니다. 실제 서비스 계정의 설정이나 메모리가 변경된 것은 아닙니다.</div>`:'<div class="pdet-empty"><p>선택한 기록이 없습니다.</p></div>'}</div></div>
 <p class="pnote">${ico('fa-solid fa-circle-info')}삭제 요청 접수는 실제 서버의 영구 삭제 완료를 의미하지 않습니다.</p>`}
function pBindInputs(){const q=document.querySelector('#pq');if(!q)return;const upd=()=>{const box=document.querySelector('#plistbox');if(box)box.innerHTML=pList()};q.oninput=()=>{pq=q.value.trim();upd()};document.querySelector('#pfrom').onchange=e=>{pfrom=e.target.value;upd()};document.querySelector('#pto').onchange=e=>{pto=e.target.value;upd()}}
function showLayer({icon='fa-circle-check',color='#16a34a',title,body='',btn='확인',onOk=null}){const l=document.createElement('div');l.className='layer';l.innerHTML=`<div class="layerbox" role="alertdialog" aria-modal="true" aria-labelledby="ltitle">${icon==='fa-circle-check'?'<span class="lico ok" aria-hidden="true"></span>':`<i class="fa-solid ${icon}" style="font-size:36px;color:${color}"></i>`}<h3 id="ltitle">${title}</h3><p>${body}</p><button class="btn primary">${btn}</button></div>`;document.body.appendChild(l);const k=l.querySelector('button');k.focus();k.onclick=()=>{l.remove();if(onOk)onOk()}}


function persistPrototype(){try{localStorage.setItem(PROTOTYPE_KEY,JSON.stringify({learning,prefs,phist,requests:[...preqs]}))}catch{}}
function restorePrototype(){try{const s=JSON.parse(localStorage.getItem(PROTOTYPE_KEY)||'null');if(!s)return;if(typeof s.learning==='boolean')learning=s.learning;if(s.prefs&&typeof s.prefs.memRef==='boolean'&&typeof s.prefs.chatRef==='boolean')prefs=s.prefs;if(Array.isArray(s.phist))phist=s.phist;if(Array.isArray(s.requests))preqs=new Set(s.requests)}catch{}}
function renderTask(){
 app.innerHTML=`<main id="workspace" class="workspace proposed">${proposedShell()}</main>`;
 pBindInputs();document.getElementById('workspace').onclick=pClick;
}
function pClick(e){
 const t=e.target;
 if(t.matches('input[type=checkbox][data-check]')){const k=t.dataset.check;if(k==='all'){const on=t.checked;pFiltered(ptab).forEach(x=>on?pchecked.add(x.key):pchecked.delete(x.key))}else t.checked?pchecked.add(k):pchecked.delete(k);renderTask();return}
 const el=t.closest('[data-act],[data-action]');if(!el)return;
 const act=el.dataset.act||el.dataset.action;
 if(act==='reset'){if(!window.confirm('설정과 삭제 요청, 관리 이력을 처음 상태로 되돌릴까요?'))return;pReset();learning=true;memItems=MEM_BASE.map(m=>({...m}));page='summary';persistPrototype();renderTask();return}
 if(act==='nav'){page=el.dataset.page;if(el.dataset.tab)ptab=el.dataset.tab;renderTask();return}
 if(act==='ptab'){ptab=el.dataset.tab;renderTask();return}
 if(act==='pick'){psel[ptab]=+el.dataset.i;renderTask();return}
 if(act==='hpick'){hsel=+el.dataset.i;if(page!=='history'){page='history';hfilter='all'}renderTask();return}
 if(act==='hfilter'){hfilter=el.dataset.f;renderTask();return}
 if(act==='pref'){
  const k=el.dataset.k;if(!['memRef','chatRef'].includes(k))return;
  prefs[k]=!prefs[k];const name=k==='memRef'?'저장 메모리 참조':'대화 기록 참조';
  pAddHist({type:'setting',title:name+' 설정 변경',sub:'이후 답변의 개인화',badge:'설정 변경됨',target:name,scope:'설정 이후 답변',before:onoff(!prefs[k]),after:onoff(prefs[k])});persistPrototype();renderTask();return;
 }
 if(act==='learning'){
  learning=!learning;pAddHist({type:'setting',title:'모델 개선 활용 설정 변경',sub:'설정 이후 새 대화',badge:'설정 변경됨',target:'모델 개선을 위한 데이터 활용',scope:'설정 이후 새 대화',before:onoff(!learning),after:onoff(learning)});persistPrototype();renderTask();return;
 }
 if(act==='delone'||act==='delsel'){
  const keys=act==='delone'?[el.dataset.key]:[...pchecked].filter(k=>k.startsWith(ptab+':'));
  const fresh=keys.filter(k=>!preqs.has(k));if(!fresh.length)return;
  const label=k=>{const [kind,id]=k.split(':');if(kind==='chat')return P_CHATS[+id][0];if(kind==='file')return FILES[+id][0];const m=memItems.find(v=>v.id===id);return m?m.text:id};
  fresh.forEach(k=>{preqs.add(k);pchecked.delete(k)});const kindName={chat:'대화 기록',mem:'저장 메모리',file:'업로드 자료'}[ptab];
  pAddHist({type:'delete',title:kindName+' 삭제 요청',sub:fresh.length===1?label(fresh[0]):`${kindName} ${fresh.length}개`,badge:'요청 접수',target:fresh.map(label).join(', '),scope:`${kindName} ${fresh.length}개`});
  persistPrototype();renderTask();
  showLayer({title:'삭제 요청이 접수되었습니다.',body:(fresh.length===1?`‘${esc(label(fresh[0]))}’`:`${kindName} ${fresh.length}개`)+'<br><small>아직 삭제가 끝난 것은 아닙니다. 처리가 끝나면 목록에서 사라지며,<br>진행 상태는 관리 이력에서 확인할 수 있습니다.</small>',btn:'확인'});
 }
}
memItems=MEM_BASE.map(m=>({...m}));pReset();restorePrototype();renderTask();
