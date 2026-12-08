/* EDU005: deterministic teaching engine, no DOM dependencies. */
(function(root){
'use strict';
const W=720,H=360,FLOOR=326,STEP=1/120;
const defaults={speed:220,gravity:1100,jump:420,damage:25,bulletSpeed:520,cooldown:.35};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const overlap=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
function config(input={}){const c={};for(const k in defaults){const v=input[k];c[k]=typeof v==='number'&&Number.isFinite(v)?clamp(v,...({speed:[0,400],gravity:[300,2000],jump:[150,650],damage:[1,100],bulletSpeed:[100,700],cooldown:[.15,1.5]}[k])):defaults[k]}return c}
function create(){return {player:{x:64,y:FLOOR-48,w:30,h:48,vy:0,grounded:true,face:1,hp:100},target:{x:540,y:FLOOR-48,w:38,h:48,hp:100},bullets:[],cooldown:0,time:0,shots:0,hits:0,jumps:0,won:false}}
function step(s,input,dt,c=defaults){
 if(s.won)return;
 const p=s.player,t=s.target;
 const axis=Number(!!input.right)-Number(!!input.left);
 if(axis)p.face=axis;
 p.x=clamp(p.x+axis*c.speed*dt,0,W-p.w);
 if(input.jump&&p.grounded){p.vy=-c.jump;p.grounded=false;s.jumps++}
 p.vy+=c.gravity*dt;p.y+=p.vy*dt;
 if(p.y+p.h>=FLOOR){p.y=FLOOR-p.h;p.vy=0;p.grounded=true}
 s.cooldown=Math.max(0,s.cooldown-dt);
 if(input.fire&&s.cooldown<=1e-9){s.bullets.push({x:p.face===1?p.x+p.w:p.x-12,y:p.y+19,w:12,h:5,vx:p.face*c.bulletSpeed});s.cooldown=c.cooldown;s.shots++}
 for(let i=s.bullets.length-1;i>=0;i--){const b=s.bullets[i],old=b.x;b.x+=b.vx*dt;
 const swept={x:Math.min(old,b.x),y:b.y,w:b.w+Math.abs(b.x-old),h:b.h};
 if(overlap(swept,t)){t.hp=Math.max(0,t.hp-c.damage);s.hits++;s.bullets.splice(i,1)}
 else if(b.x>W||b.x+b.w<0)s.bullets.splice(i,1)}
 s.time+=dt;s.won=t.hp===0;
}
function advance(s,input,seconds,c=defaults){for(let i=0;i<Math.round(seconds/STEP);i++)step(s,input,STEP,c);return s}
function tests(){const out=[];function check(name,fn){try{out.push({name,ok:!!fn()})}catch(e){out.push({name,ok:false,error:String(e)})}}
check('1초 이동 = 220px',()=>Math.abs(advance(create(),{right:true},1).player.x-284)<1e-6);
check('좌우 동시 입력 상쇄',()=>advance(create(),{left:true,right:true},1).player.x===64);
check('월드 경계 제한',()=>advance(create(),{left:true},2).player.x===0);
check('점프 상승',()=>advance(create(),{jump:true},.2).player.y<FLOOR-48);
check('공중 재점프 방지',()=>advance(create(),{jump:true},.3).jumps===1);
check('착지와 속도 초기화',()=>{const s=advance(create(),{jump:true},.1);advance(s,{},1);return s.player.grounded&&s.player.y===FLOOR-48&&s.player.vy===0});
check('AABB 겹침',()=>overlap({x:0,y:0,w:10,h:10},{x:9,y:9,w:2,h:2}));
check('AABB 경계 접촉 제외',()=>!overlap({x:0,y:0,w:10,h:10},{x:10,y:0,w:2,h:2}));
check('쿨다운 연사 제한',()=>advance(create(),{fire:true},.2).shots===1);
check('투사체 피해 적용',()=>{const s=advance(create(),{fire:true},.01);advance(s,{},1);return s.target.hp===75&&s.hits===1});
check('반대 방향 탄환은 빗나감',()=>{const s=create();s.player.face=-1;advance(s,{fire:true},.01);advance(s,{},1);return s.target.hp===100&&s.bullets.length===0});
check('체력 0 제한 및 승리',()=>{const s=advance(create(),{fire:true},4,config({damage:60}));return s.target.hp===0&&s.won});
check('잘못된 설정값 복구',()=>config({speed:NaN,damage:-1}).speed===220&&config({damage:-1}).damage===1);
check('동일 입력 재현성',()=>JSON.stringify(advance(create(),{right:true,fire:true},1))===JSON.stringify(advance(create(),{right:true,fire:true},1)));
return out}
root.AcademyEngine={W,H,FLOOR,STEP,defaults,config,create,step,advance,overlap,tests};
})(typeof globalThis==='object'?globalThis:this);
