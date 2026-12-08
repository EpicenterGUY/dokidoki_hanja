/* EDU007: educational snapshot model, not the Git CLI. */
(function(root){
'use strict';
const initial={'hero.json':'{"hp":100,"damage":25}','README.md':'MetaMorph training repository'};
const clone=o=>JSON.parse(JSON.stringify(o)), own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const equal=(a,b)=>JSON.stringify(Object.keys(a).sort().map(k=>[k,a[k]]))===JSON.stringify(Object.keys(b).sort().map(k=>[k,b[k]]));
function create(){return{commits:{c0:{id:'c0',parents:[],message:'Initial commit',files:clone(initial)}},branches:{main:'c0'},branch:'main',work:clone(initial),stage:null,next:1,pending:null,pr:null,deploy:null,events:[]}}
const head=s=>s.commits[s.branches[s.branch]];
const clean=s=>!s.pending&&s.stage===null&&equal(s.work,head(s).files);
function requireClean(s){if(!clean(s))throw Error('작업 및 스테이징을 먼저 커밋하거나 초기화하세요.')}
function pathOK(p){return typeof p==='string'&&/^[a-zA-Z0-9_-][a-zA-Z0-9_./-]{0,79}$/.test(p)&&!p.split('/').some(x=>x==='..'||x==='.'||x===''||x==='__proto__'||x==='constructor'||x==='prototype')}
function edit(s,p,text){if(s.pending)throw Error('충돌 해결 기능을 사용하세요.');if(!pathOK(p)||typeof text!=='string'||text.length>5000)throw Error('잘못된 파일 경로 또는 내용');s.work[p]=text}
function remove(s,p){if(s.pending||!pathOK(p))throw Error('삭제할 수 없습니다.');delete s.work[p]}
function add(s){if(s.pending)throw Error('충돌을 해결하세요.');s.stage=clone(s.work)}
function record(s,files,message,parents){if(typeof message!=='string'||!message.trim()||message.length>120)throw Error('커밋 메시지를 입력하세요.');const id='c'+s.next++;s.commits[id]={id,parents,message:message.trim(),files:clone(files)};s.branches[s.branch]=id;s.events.push({type:'commit',id});return id}
function commit(s,message){if(s.pending||s.stage===null)throw Error('먼저 변경을 스테이징하세요.');if(equal(s.stage,head(s).files))throw Error('스테이징된 변경이 없습니다.');const id=record(s,s.stage,message,[head(s).id]);s.stage=null;return id}
function discard(s){if(s.pending)throw Error('병합을 먼저 취소하세요.');s.work=clone(head(s).files);s.stage=null}
function branch(s,name){requireClean(s);if(!/^[a-z][a-z0-9-]{0,30}$/.test(name)||own(s.branches,name)||['constructor','prototype'].includes(name))throw Error('새 브랜치 이름이 필요합니다.');s.branches[name]=head(s).id;s.events.push({type:'branch',name})}
function checkout(s,name){requireClean(s);if(!own(s.branches,name))throw Error('브랜치가 없습니다.');s.branch=name;s.work=clone(head(s).files);s.events.push({type:'checkout',name})}
function diff(a,b){return [...new Set([...Object.keys(a),...Object.keys(b)])].sort().filter(k=>a[k]!==b[k]).map(path=>({path,before:own(a,path)?a[path]:null,after:own(b,path)?b[path]:null}))}
function ancestors(s,id){const d=new Map(),q=[[id,0]];for(let i=0;i<q.length;i++){const [x,n]=q[i];if(d.has(x))continue;d.set(x,n);for(const p of s.commits[x].parents)q.push([p,n+1])}return d}
function base(s,a,b){const aa=ancestors(s,a),bb=ancestors(s,b);return [...aa.keys()].filter(k=>bb.has(k)).sort((x,y)=>aa.get(x)+bb.get(x)-aa.get(y)-bb.get(y)||Number(y.slice(1))-Number(x.slice(1)))[0]}
function merge(s,source){requireClean(s);if(!own(s.branches,source)||source===s.branch)throw Error('다른 브랜치를 선택하세요.');const a=head(s).id,b=s.branches[source],c=base(s,a,b);if(c===b)return 'up-to-date';if(c===a){s.branches[s.branch]=b;s.work=clone(s.commits[b].files);s.events.push({type:'fast-forward',source});return 'fast-forward'}const af=s.commits[a].files,bf=s.commits[b].files,cf=s.commits[c].files,files={},conflicts={};for(const p of new Set([...Object.keys(af),...Object.keys(bf),...Object.keys(cf)])){const x=af[p],y=bf[p],z=cf[p];let v;if(x===y||y===z)v=x;else if(x===z)v=y;else{conflicts[p]={ours:x??null,theirs:y??null,base:z??null};continue}if(v!==undefined)files[p]=v}
if(Object.keys(conflicts).length){s.pending={source,parents:[a,b],files,conflicts};s.events.push({type:'conflict'});return 'conflict'}record(s,files,'Merge '+source,[a,b]);s.work=clone(files);return 'merged'}
function resolve(s,p,choice,text){const m=s.pending;if(!m||!own(m.conflicts,p))throw Error('충돌 파일을 선택하세요.');const c=m.conflicts[p];let v;if(choice==='ours'||choice==='theirs')v=c[choice];else if(choice==='custom'&&typeof text==='string'&&text.length<=5000)v=text;else throw Error('해결 방법이 잘못되었습니다.');if(v!==null)m.files[p]=v;else delete m.files[p];delete m.conflicts[p]}
function finishMerge(s){const m=s.pending;if(!m||Object.keys(m.conflicts).length)throw Error('남은 충돌을 해결하세요.');const id=record(s,m.files,'Merge '+m.source,m.parents);s.work=clone(m.files);s.pending=null;s.events.push({type:'resolved',id});return id}
function abortMerge(s){if(!s.pending)throw Error('진행 중인 병합이 없습니다.');s.pending=null;s.work=clone(head(s).files)}
function openPR(s,source,target){requireClean(s);if(!own(s.branches,source)||!own(s.branches,target)||source===target||ancestors(s,s.branches[target]).has(s.branches[source]))throw Error('병합할 변경이 있는 두 브랜치가 필요합니다.');s.pr={source,target,sourceHead:s.branches[source],targetHead:s.branches[target],reviewed:false,status:'open'};s.events.push({type:'pr'})}
function review(s){if(s.pr?.status!=='open')throw Error('열린 PR이 없습니다.');s.pr.sourceHead=s.branches[s.pr.source];s.pr.targetHead=s.branches[s.pr.target];s.pr.reviewed=true}
function mergePR(s){const p=s.pr;if(p?.status!=='open'||!p.reviewed||p.sourceHead!==s.branches[p.source]||p.targetHead!==s.branches[p.target])throw Error('최신 PR 변경을 먼저 검토하세요.');if(s.branch!==p.target)throw Error('대상 브랜치로 이동하세요.');const result=merge(s,p.source);if(result==='conflict'){p.reviewed=false;return result}p.status='merged';s.events.push({type:'pr-merged'});return result}
function revert(s){requireClean(s);const h=head(s);if(h.parents.length!==1)throw Error('이 모형은 일반 커밋 되돌리기만 지원합니다.');const files=s.commits[h.parents[0]].files,id=record(s,files,'Revert '+h.id,[h.id]);s.work=clone(files);s.events.push({type:'revert',id});return id}
function quality(files){try{const h=JSON.parse(files['hero.json']);return Number.isFinite(h.hp)&&h.hp>0&&Number.isFinite(h.damage)&&h.damage>0}catch(e){return false}}
function deploy(s){if(s.branch!=='main'||!clean(s)||!quality(head(s).files)){s.events.push({type:'deploy-failed',id:head(s).id});throw Error('깨끗한 main과 데이터 검사 통과가 필요합니다.');}s.deploy=head(s).id;s.events.push({type:'deploy',id:s.deploy});return s.deploy}
function change(s,p,v,msg='Update'){edit(s,p,v);add(s);return commit(s,msg)}
function tests(){const r=[];function t(name,f){try{r.push({name,ok:!!f()})}catch(e){r.push({name,ok:false,error:String(e)})}}const throws=f=>{try{f();return false}catch(e){return true}};
t('초기 HEAD',()=>head(create()).id==='c0');t('작업 변경과 HEAD 분리',()=>{let s=create();edit(s,'README.md','new');return head(s).files['README.md']!==s.work['README.md']});
t('stage 스냅샷',()=>{let s=create();edit(s,'README.md','a');add(s);edit(s,'README.md','b');commit(s,'a');return head(s).files['README.md']==='a'&&s.work['README.md']==='b'});
t('빈 커밋 방지',()=>{let s=create();add(s);return throws(()=>commit(s,'empty'))});
t('브랜치 독립',()=>{let s=create();branch(s,'fix');checkout(s,'fix');change(s,'README.md','fix');return s.branches.main==='c0'});
t('미커밋 checkout 차단',()=>{let s=create();branch(s,'fix');edit(s,'README.md','x');return throws(()=>checkout(s,'fix'))});
t('diff 추가·수정·삭제',()=>diff({a:'1',b:'2'},{a:'3',c:'4'}).length===3);
t('fast-forward',()=>{let s=create();branch(s,'fix');checkout(s,'fix');change(s,'README.md','fix');checkout(s,'main');return merge(s,'fix')==='fast-forward'&&head(s).files['README.md']==='fix'});
function diverge(conflict){let s=create();branch(s,'fix');checkout(s,'fix');change(s,'README.md','fix');checkout(s,'main');change(s,conflict?'README.md':'hero.json',conflict?'main':'{"hp":200,"damage":25}');return s}
t('서로 다른 파일 자동 병합',()=>{let s=diverge(false);return merge(s,'fix')==='merged'&&head(s).parents.length===2&&head(s).files['README.md']==='fix'});
t('같은 파일 충돌 검출',()=>{let s=diverge(true);return merge(s,'fix')==='conflict'&&s.pending.conflicts['README.md'].ours==='main'});
t('미해결 병합 차단',()=>{let s=diverge(true);merge(s,'fix');return throws(()=>finishMerge(s))});
t('직접 해결 병합',()=>{let s=diverge(true);merge(s,'fix');resolve(s,'README.md','custom','both');finishMerge(s);return head(s).files['README.md']==='both'&&head(s).parents.length===2});
t('병합 취소',()=>{let s=diverge(true);merge(s,'fix');abortMerge(s);return clean(s)&&head(s).files['README.md']==='main'});
t('PR 검토 필요',()=>{let s=diverge(false);openPR(s,'fix','main');return throws(()=>mergePR(s))});
t('PR 검토 후 병합',()=>{let s=diverge(false);openPR(s,'fix','main');review(s);mergePR(s);return s.pr.status==='merged'});
t('PR 최신 변경 재검토',()=>{let s=diverge(false);openPR(s,'fix','main');review(s);change(s,'notes.md','new');return throws(()=>mergePR(s))});
t('revert 이력 보존',()=>{let s=create(),id=change(s,'README.md','new');revert(s);return head(s).parents[0]===id&&head(s).files['README.md']===initial['README.md']});
t('잘못된 데이터 배포 차단',()=>{let s=create();change(s,'hero.json','{}');return throws(()=>deploy(s))});
t('main 배포 기록',()=>{let s=create();return deploy(s)==='c0'&&s.deploy==='c0'});
t('위험 경로 차단',()=>throws(()=>edit(create(),'../x','a'))&&throws(()=>edit(create(),'__proto__','a')));
return r}
root.AcademyGit={create,head,clean,edit,remove,add,commit,discard,branch,checkout,diff,merge,resolve,finishMerge,abortMerge,openPR,review,mergePR,revert,quality,deploy,change,tests,ancestors,base};
})(globalThis);
