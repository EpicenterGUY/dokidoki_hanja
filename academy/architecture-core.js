/* EDU008: conceptual module graph and structural data checks, not Vite or tsc. */
(function(root){
'use strict';
const files=[
{id:'main.js',kb:12,deps:['input.js','combat.js','render.js']},
{id:'input.js',kb:8,deps:['config.js']},
{id:'combat.js',kb:24,deps:['config.js','damage.js']},
{id:'render.js',kb:32,deps:['config.js','effects.js']},
{id:'config.js',kb:4,deps:[]},
{id:'damage.js',kb:6,deps:[]},
{id:'effects.js',kb:18,deps:[]},
{id:'old-demo.js',kb:40,deps:[]}];
function graph(modules,entry='main.js'){const by=new Map(),errors=[],order=[],active=new Set(),done=new Set();for(const m of modules){if(!m||typeof m.id!=='string'||!m.id||!Number.isFinite(m.kb)||m.kb<0||!Array.isArray(m.deps)||m.deps.some(d=>typeof d!=='string')){errors.push('잘못된 모듈 데이터');continue}if(by.has(m.id))errors.push('중복: '+m.id);else by.set(m.id,m)}function visit(id){if(active.has(id)){errors.push('순환: '+id);return}if(done.has(id))return;const m=by.get(id);if(!m){errors.push('누락: '+id);return}active.add(id);for(const d of m.deps)visit(d);active.delete(id);done.add(id);order.push(id)}visit(entry);return{ok:!errors.length,errors,order,kb:order.reduce((sum,k)=>sum+by.get(k).kb,0),unused:[...by.keys()].filter(k=>!done.has(k))}}
function modelBuild(modules,entry='main.js'){const g=graph(modules,entry);return {...g,outputs:g.ok?['dist/index.html','dist/assets/app-[hash].js']:[]}}
function heroCheck(x){const errors=[];if(!x||typeof x!=='object'||Array.isArray(x))return ['객체 필요'];for(const k of ['name','role'])if(typeof x[k]!=='string'||!x[k].trim())errors.push(k+': string 필요');for(const k of ['hp','damage'])if(typeof x[k]!=='number'||!Number.isFinite(x[k]))errors.push(k+': number 필요');if(typeof x.hp==='number'&&x.hp<=0)errors.push('hp는 양수');if(typeof x.damage==='number'&&x.damage<0)errors.push('damage는 0 이상');if(!['attack','tank','support','control'].includes(x.role))errors.push('role: 지정된 문자열 필요');return errors}
function dispatch(painters,cue){const trace=[];for(const p of painters){trace.push(p.id);if(p.handles.includes(cue))return{handled:p.id,trace}}return{handled:null,trace}}
function context(total,selected,handoff){if([total,selected,handoff].some(x=>!Number.isFinite(x)||x<0)||total===0)throw Error('유효한 양수 전체량과 음수 아닌 입력 필요');return{total,requested:selected+handoff,reduction:100*(1-(selected+handoff)/total)}}
function copy(){return JSON.parse(JSON.stringify(files))}
function tests(){const out=[];function t(name,f){try{out.push({name,ok:!!f()})}catch(e){out.push({name,ok:false,error:String(e)})}}
t('정상 그래프',()=>graph(files).ok);t('공유 모듈 한 번',()=>graph(files).order.filter(x=>x==='config.js').length===1);t('의존성이 먼저',()=>graph(files).order.indexOf('damage.js')<graph(files).order.indexOf('combat.js'));t('미사용 파일 제외',()=>graph(files).unused.includes('old-demo.js'));t('합계 104KB',()=>graph(files).kb===104);t('누락 검출',()=>!graph(files.filter(x=>x.id!=='damage.js')).ok);t('순환 검출',()=>{const a=copy();a.find(x=>x.id==='damage.js').deps=['combat.js'];return graph(a).errors.some(e=>e.startsWith('순환'))});t('중복 검출',()=>!graph([...files,files[0]]).ok);t('진입점 오류',()=>!graph(files,'missing.js').ok);t('빌드 결과 모형',()=>modelBuild(files).outputs.length===2);t('오류 빌드 차단',()=>modelBuild(files.filter(x=>x.id!=='config.js')).outputs.length===0);
const h={name:'Hero',role:'tank',hp:150,damage:25};t('유효 구조',()=>heroCheck(h).length===0);t('문자열 숫자 오류',()=>heroCheck({...h,hp:'150'}).length>0);t('런타임 범위 검사',()=>heroCheck({...h,hp:0}).length>0);t('역할 리터럴 오류',()=>heroCheck({...h,role:'other'}).length>0);
const p=[{id:'new',handles:['beam']},{id:'old',handles:['beam','ring']}];t('최초 일치 우선',()=>dispatch(p,'beam').handled==='new'&&dispatch(p,'beam').trace.length===1);t('후속 호출',()=>dispatch(p,'ring').handled==='old'&&dispatch(p,'ring').trace.length===2);t('미일치 폴백',()=>dispatch(p,'none').handled===null);t('컨텍스트 계산',()=>context(100,20,5).reduction===75);t('추가 문서 비용 포함',()=>context(100,90,20).reduction<0);return out}
root.AcademyArchitecture={files,copy,graph,modelBuild,heroCheck,dispatch,context,tests};
})(globalThis);
