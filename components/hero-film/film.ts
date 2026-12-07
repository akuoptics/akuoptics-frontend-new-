// @ts-nocheck
/*
 * Hero film engine: builds the iPad, the app screens, the floating cards and
 * the hand inside `stage`, and draws the film at any time T (seconds).
 * Pure function of time, so it can pause, resume and seek without drift.
 * Loaded with a dynamic import after the page has loaded (see hero-film.tsx).
 */
import { TEMPLATE, makeComponent } from './app-screens';

// Give the browser a turn (to paint the headline intro) between chunks of work.
const yieldToMain = () =>
  globalThis.scheduler?.yield ? globalThis.scheduler.yield() : new Promise(r => setTimeout(r, 0));

let filmSeq = 0;

export async function createFilm({ stage, dark, handSrc }) {
  const DARK = !!dark;
  // The stage remembers which film owns it. If a newer film takes over while this
  // one is still building (React remounts in dev, theme switch), this one bows
  // out, and its destroy() must not wipe the newer film's iPad.
  const filmId = String(++filmSeq);
  stage.dataset.film = filmId;
  const owns = () => stage.dataset.film === filmId;
  // soft shadow under the iPad: kept outside the rotating 3D stage so it never has to be redrawn
  const shadow = document.createElement('div');
  shadow.className = 'hf-shadow';
  stage.parentElement.insertBefore(shadow, stage);
  stage.innerHTML = '' +
    '<canvas class="rimGlow" width="375" height="272"></canvas><div class="rim"><div class="spin"></div></div>' +
    '<div class="ipad"><div class="cam"></div><div class="screen"></div></div>' +
    '<div class="cards"></div>' +
    '<div class="hand"><div class="ripple"></div><img alt="" decoding="async" src="' + handSrc + '"></div>';
  const hand = stage.querySelector('.hand'), rip = stage.querySelector('.ripple');
  const spin = stage.querySelector('.rim .spin'), rimG = stage.querySelector('.rimGlow');
  const gctx = DARK ? rimG.getContext('2d') : null;
  const canGlow = !!(gctx && gctx.createConicGradient);
  let glowT = -1;
  // The glow around the dark frame is drawn on a quarter-size canvas and enlarged:
  // a blurred, spinning ring of colour for a fraction of the cost of a CSS blur.
  const drawGlow = T => {
    if (!canGlow || Math.abs(T - glowT) < 1 / 30) return;
    glowT = T;
    gctx.clearRect(0, 0, 375, 272);
    const g = gctx.createConicGradient((T * 34 * Math.PI) / 180, 187.5, 136);
    [[0, '#6fa8ff'], [50 / 360, '#1f63e0'], [100 / 360, 'rgba(6,29,62,0)'], [160 / 360, '#df9a3e'], [190 / 360, '#f6cd84'], [240 / 360, 'rgba(6,29,62,0)'], [285 / 360, '#0e9e86'], [1, '#6fa8ff']].forEach(([o, c]) => g.addColorStop(o, c));
    if ('filter' in gctx) gctx.filter = 'blur(3px)';
    gctx.strokeStyle = g;
    gctx.lineWidth = 4;
    gctx.beginPath();
    gctx.roundRect(11, 11, 353, 250, 13);
    gctx.stroke();
    rimG.style.opacity = String(0.62 + 0.14 * Math.sin(T * 1.1));
  };

class DCLogic{constructor(p){this.props=p||{}}}
const AppComp = makeComponent(DCLogic);
const tplRoot = new DOMParser().parseFromString(TEMPLATE,'application/xml').documentElement;
const look=(p,sc)=>{p=p.trim();if(p==='true')return true;if(p==='false')return false;if(/^-?\d+(\.\d+)?$/.test(p))return +p;let v=sc;for(const k of p.split('.')){if(v==null)return undefined;v=v[k]}return v};
const interp=(s,sc)=>s.replace(/\{\{\s*([^}]+?)\s*\}\}/g,(m,p)=>{const v=look(p,sc);return v==null?'':String(v)});
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const VOID=new Set(['img','input','br','hr','meta','link']);
function rend(n,sc){
  if(n.nodeType===3)return esc(interp(n.nodeValue,sc));
  if(n.nodeType!==1)return '';
  const tag=n.nodeName;
  if(tag==='sc-for'){const list=look(n.getAttribute('list').replace(/[{}]/g,''),sc)||[];const as=n.getAttribute('as');let o='';list.forEach((it,i)=>{const s2=Object.create(sc);s2[as]=it;s2.$index=i;for(const c of n.childNodes)o+=rend(c,s2)});return o}
  if(tag==='sc-if'){if(!look(n.getAttribute('value').replace(/[{}]/g,''),sc))return '';let o='';for(const c of n.childNodes)o+=rend(c,sc);return o}
  let a='';for(const at of n.attributes){if(at.name.startsWith('hint-'))continue;a+=' '+at.name+'="'+esc(interp(at.value,sc)).replace(/"/g,'&quot;')+'"'}
  if(VOID.has(tag))return '<'+tag+a+'>';
  let inner='';for(const c of n.childNodes)inner+=rend(c,sc);
  return '<'+tag+a+'>'+inner+'</'+tag+'>';
}
const renderApp=props=>{let o='';const sc=new AppComp(props).renderVals();for(const c of tplRoot.childNodes)o+=rend(c,sc);return o};

/* ---------- build the screen layers ---------- */
const LAYERS=[['dashboard','dashboard',false],['appointments','appointments',false],['queue','queue',false],['patients','patients',false],['profile','profile',false],['recalls','recalls',false],['frontdesk','frontdesk',false],['dispensing','dispensing',false],['lab','lab',false],['sales','sales',false],['dashDark','dashboard',true]];
const SCREENS=LAYERS.map(l=>l[0]);
const screenEl=stage.querySelector('.screen');
const L={};
for(const [name,scr,dk] of LAYERS){
  // Eleven full app screens: build one per task so the intro keeps animating.
  await yieldToMain();
  if(!owns()){shadow.remove();return null}
  const layer=document.createElement('div');layer.className='layer';
  const holder=document.createElement('div');holder.className='holder';
  holder.innerHTML=renderApp({screen:scr,dark:DARK?!dk:dk,screenH:1008});
  layer.appendChild(holder);screenEl.appendChild(layer);
  L[name]={layer,holder};
}
const q=(root,sel)=>[...root.querySelectorAll(sel)];
const byText=(root,txt,sel='*')=>q(root,sel).filter(e=>e.children.length===0&&e.textContent.trim()===txt);
const styleHas=(root,sel,re)=>q(root,sel).filter(e=>re.test(e.getAttribute('style')||''));
/* dashboard */
const D=L.dashboard.holder;
const statVals=styleHas(D,'span',/font-size:30px/);
const statTiles=statVals.map(e=>e.parentElement.parentElement);
const statTargets=[3482,1240,611,150,12],statFmt=['£','£','','',''];
const dashTiles=styleHas(D,'a',/min-height:136px/);
const themeBtn=q(D,'button[aria-label="Switch theme"]')[0];
const custBtn=byText(D,'Customise','button')[0]||q(D,'button').find(b=>b.textContent.includes('Customise'));
/* diary */
const A=L.appointments.holder;
const blocks=styleHas(A,'div',/border-radius:9px;background:/);
const priya=blocks.find(b=>b.textContent.includes('Penny Shaw'));
const bookBtn=q(A,'button').find(b=>b.textContent.trim()==='Book');
const newBlock=document.createElement('div');
newBlock.setAttribute('style','position:absolute;left:6px;right:6px;top:133px;height:46px;box-sizing:border-box;padding:5px 10px;line-height:1.25;border-radius:9px;'+(DARK?'background:#16335F;border:1.5px solid #6FA8FF;':'background:#D7E3F8;border:1.5px solid #3B6FD4;')+'overflow:hidden;z-index:4');
newBlock.innerHTML='<div style="font-size:13.5px;font-weight:800;color:'+(DARK?'#FFFFFF':'#061D3E')+';white-space:nowrap;overflow:hidden;text-overflow:ellipsis">Katie Allen · New</div><div style="font-size:12px;color:'+(DARK?'#B7C8E2':'#1E3150')+';margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">10:15–10:45 · Eye examination</div>';
priya.parentElement.appendChild(newBlock);
const priyaTime=priya.children[1];const priyaT0=priyaTime.textContent,priyaT1=priyaT0.replace('10:15–10:45','11:45–12:15');
/* queue */
const Q=L.queue.holder;
const qRows=q(Q,'tbody tr');
const ruthRow=qRows.find(r=>r.textContent.includes('Ruth Morgan'));
const ruthPill=ruthRow.children[6].querySelector('span');
const withStyle=qRows[0].children[6].querySelector('span').getAttribute('style'),waitStyle=ruthPill.getAttribute('style');
const ruthCall=ruthRow.children[7].querySelector('a');
/* patients */
const PT=L.patients.holder;
const pSearch=q(PT,'input[aria-label="Search patients"]')[0];
const pRows=q(PT,'tbody tr');const amaraRow=pRows[0];
/* profile */
const PR=L.profile.holder;
const sumCards=styleHas(PR,'div',/border-radius:12px;padding:12px 14px/);
const tabsRow=q(PR,'span').filter(e=>/height:38px;display:inline-flex/.test(e.getAttribute('style')||''));
/* recalls */
const R=L.recalls.holder;
const recRows=q(R,'tbody tr');
const recPills=recRows.map(r=>r.lastElementChild.querySelector('span'));
const neutralStyle=(recPills.find(p=>p.textContent==='Reminder sent')||recPills[0]).getAttribute('style');
const recFinal=recPills.map(p=>[p.textContent,p.getAttribute('style')]);
const recBooked=byText(R,'£4,180','div')[0];
const recBar=styleHas(R,'div',/width:64%/)[0];
/* front desk */
const F=L.frontdesk.holder;
const draftText=q(F,'div').find(e=>e.children.length===0&&e.textContent.startsWith('Hi Grace'));
const FULL=draftText.textContent;
const bubbleIn=q(F,'div').find(e=>e.firstChild&&e.firstChild.nodeType===3&&e.textContent.startsWith('Hi! Are my'));
const draftCard=draftText.parentElement;
const sendBtn=byText(F,'Send reply','button')[0];
/* dispensing */
const P=L.dispensing.holder;
const disRows=q(P,'tbody tr');
const graceRow=disRows.find(r=>r.textContent.includes('Grace Ashworth'));
const gracePill=graceRow.children[3].querySelector('span span');
const inLab=disRows.find(r=>r.textContent.includes('DO-7HBCEP')).children[3].querySelector('span span');
const readyStyle=gracePill.getAttribute('style'),labStyle=inLab.getAttribute('style');
/* lab */
const LB=L.lab.holder;
const tundeRow=q(LB,'tbody tr').find(r=>r.textContent.includes('Tom Baker'));
const fastPill=byText(tundeRow,'Fast Track','span')[0];
const tomorrow=q(tundeRow,'span').find(e=>e.textContent.trim()==='Tomorrow');
const labRows=q(LB,'tbody tr');
/* sales */
const S2=L.sales.holder;
const chartPaths=q(S2,'svg[role="img"] path');
const area=chartPaths[0],line=chartPaths[1];
const revVal=byText(S2,'£48,260','span')[0];
const kpiCards=q(S2,'span').filter(e=>/font-size:28px;font-weight:800;color/.test(e.getAttribute('style')||'')).map(e=>e.parentElement.parentElement);
let lineLen=1200;

/* app-space point of an element (for zoom focus and the hand) */
function appPt(name,el,fx=.5,fy=.5){const h=L[name].holder,hr=h.getBoundingClientRect(),r=el.getBoundingClientRect(),s=hr.width/1440;return [(r.left+r.width*fx-hr.left)/s,(r.top+r.height*fy-hr.top)/s]}

/* ---------- floating cards ---------- */
const CARDS={
 arrived:['Patient arrived','Penny Shaw · Testroom 1','#E0A030',-215,250],
 booknew:['Booked in seconds','Katie Allen · 10:15 · Testroom 1','#3B6FD4',1270,300],
 called:['Ruth Morgan called in','Contact lens aftercare · CL Clinic','#3B6FD4',1270,180],
 found:['Patient found','Alice Osborne · CX-56633','#3B6FD4',-215,300],
 history:['Full history in one place','Exams, orders, recalls and notes','#35A05A',1270,120],
 sent:['22 reminders sent','Text · WhatsApp · email · letter','#3B6FD4',1270,240],
 booked:['£4,180 booked from recalls','14 patients back in the diary','#35A05A',-215,420],
 reply:['Reply sent to Grace','Drafted by Aku from her record','#3B6FD4',-215,200],
 ready:['Glasses ready','Text sent to Grace Ashworth','#35A05A',1270,300],
 labc:['Lab job on track','Fast Track · due tomorrow','#E0A030',-215,330],
 takings:['Takings up 12.4%','Compared with the last 30 days','#35A05A',1270,140],
 dark:DARK?['Light mode, one tap away','Each user picks their own theme','#DF9A3E',1270,230]:['Dark mode, built in','Easy on the eyes for late clinics','#3B5680',1240,230],
 f1:['£4,180 booked from recalls','14 patients back in the diary','#35A05A',-215,170],
 f2:['Patient arrived','Penny Shaw · Testroom 1','#E0A030',1270,110],
 f3:['Glasses ready','Text sent to Grace Ashworth','#35A05A',-215,520],
 f4:['Reply sent to Grace','Drafted by Aku from her record','#3B6FD4',1270,470]
};
const cardsEl=stage.querySelector('.cards');const CE={};
for(const [k,[t,s,c,x,y]] of Object.entries(CARDS)){const d=document.createElement('div');d.className='card';d.style.left=x+'px';d.style.top=y+'px';d.innerHTML=`<span class="dot" style="background:${c}"></span><div><b></b><span class="s"></span></div>`;d.querySelector('b').textContent=t;d.querySelector('.s').textContent=s;cardsEl.appendChild(d);CE[k]=d}

/* ---------- timeline ---------- */
const E={lin:t=>t,out:t=>1-Math.pow(1-t,3),inout:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,expo:t=>t===1?1:1-Math.pow(2,-10*t),back:t=>{const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(t-1,3)+c1*Math.pow(t-1,2)}};
const BASE={hlS:1,hlY:0,hlX:0,w0:1,w1:1,w2:1,w3:1,w4:1,navO:1,ctaO:1,ctaY:0,
 sy:0,rx:0,ry:0,rz:0,ss:1,drift:1,
 cnt:1,tilePop:1,statPulse:0,
 hO:0,hdx:620,hdy:520,hax:0,hay:0,hLayer:'appointments',press:0,rip:0,ripS:1,
 priyaY:0,priyaGlow:0,blocksIn:1,qIn:1,ruthOn:0,ruthGlow:0,
 typeP:0,amaraGlow:0,
 recFlip:9,recBar:64,recCnt:1,recGlow:0,
 bubO:1,draftO:1,typeN:999,sent:0,
 graceReady:1,graceGlow:0,fastGlow:0,
 lineP:1,areaO:1,revCnt:1,themeGlow:0,newO:0,newGlow:0,bookGlow:0};
for(const n of SCREENS){BASE['o_'+n]=n==='dashboard'?1:0;BASE['x_'+n]=0;BASE['z_'+n]=1;BASE['ax_'+n]=720;BASE['ay_'+n]=504}
for(const k in CARDS){BASE['c_'+k]=0}
let INTRO=[],MAIN=[],INTRO_LEN=7.4,MAIN_LEN=143,TOTAL=150.4;
const CHAPTERS=[];
function buildTimeline(){
  INTRO=[];MAIN=[];
  const tw=(arr,t0,d,k,a,b,e='out')=>arr.push({t0,d,k,a,b,e});
  const set=(arr,t0,k,v)=>arr.push({t0,d:0,k,a:v,b:v,e:'lin'});
  /* intro: the headline is the hook */
  tw(INTRO,0,0,'sy',760,760);tw(INTRO,5.1,1.3,'sy',760,0,'expo');
  tw(INTRO,0,0,'ry',-34,-34);tw(INTRO,5.1,1.4,'ry',-34,0,'inout');
  tw(INTRO,0,0,'rx',12,12);tw(INTRO,5.1,1.4,'rx',12,0,'inout');
  tw(INTRO,0,0,'ss',.86,.86);tw(INTRO,5.1,1.4,'ss',.86,1,'inout');
  tw(INTRO,0,0,'cnt',0,0);tw(INTRO,6.0,1.3,'cnt',0,1);
  tw(INTRO,0,0,'tilePop',0,0);tw(INTRO,5.8,.9,'tilePop',0,1);
  tw(INTRO,0,0,'drift',0,0);tw(INTRO,6.4,1,'drift',0,1,'inout');
  /* main film */
  let C=0;const M=(t,d,k,a,b,e)=>tw(MAIN,C+t,d,k,a,b,e);const MS=(t,k,v)=>set(MAIN,C+t,k,v);
  let cur='dashboard';
  const swap=(t,to)=>{const from=cur;M(t,.5,'o_'+from,1,0,'inout');M(t,.5,'x_'+from,0,-140,'inout');M(t,.5,'o_'+to,0,1,'inout');M(t,.5,'x_'+to,160,0,'inout');cur=to};
  const pose={rx:0,ry:0,rz:0,ss:1};
  const tilt=(t,d,p)=>{for(const k of ['rx','ry','rz','ss']){const to=p[k]??(k==='ss'?1:0);M(t,d,k,pose[k],to,'inout');pose[k]=to}};
  const zst={};const zf=n=>zst[n]||(zst[n]={z:1,ax:720,ay:504});
  const cam=(t,d,n,z,ax,ay,e='inout')=>{const s=zf(n);M(t,d,'z_'+n,s.z,z,e);M(t,d,'ax_'+n,s.ax,ax,e);M(t,d,'ay_'+n,s.ay,ay,e);Object.assign(s,{z,ax,ay})};
  const home=(t,d,n)=>cam(t,d,n,1,720,504);
  const card=(k,tIn,tOut)=>{M(tIn,.45,'c_'+k,0,1,'back');M(tOut,.4,'c_'+k,1,0,'inout')};
  const hand=(n,ax,ay,tIn,tTap,tOut)=>{MS(tIn,'hLayer',n);M(tIn,0,'hax',ax,ax);M(tIn,0,'hay',ay,ay);M(tIn,.2,'hO',0,1);M(tIn,.55,'hdx',620,0,'out');M(tIn,.55,'hdy',520,0,'out');
    M(tTap,.12,'press',0,1);M(tTap,.4,'rip',0,1);M(tTap,.5,'ripS',.6,1.25);M(tTap+.2,.12,'press',1,0);M(tTap+.35,.35,'rip',1,0);
    M(tOut,.5,'hdx',0,620,'inout');M(tOut,.5,'hdy',0,520,'inout');M(tOut+.35,.15,'hO',1,0)};
  const FAC=1.24;const chap=(name,start)=>{C=start*FAC;CHAPTERS.push([name,C])};
  CHAPTERS.length=0;
  /* 1 dashboard: pulse, orbit and a pan across the numbers */
  chap('Dashboard',0);
  M(.2,2.2,'statPulse',0,1,'lin');
  tilt(.6,1.0,{rx:6,ry:-12});tilt(2.0,2.2,{rx:8,ry:12});tilt(4.4,.8,{});
  const [t1x,t1y]=appPt('dashboard',statTiles[0]),[t5x]=appPt('dashboard',statTiles[4]);
  cam(4.6,.7,'dashboard',1.6,t1x,t1y);cam(5.4,2.2,'dashboard',1.6,t5x,t1y,'inout');home(7.8,.6,'dashboard');
  /* 2 diary: tilt, appointments drop in, a hand moves one */
  chap('Diary',9);
  swap(0,'appointments');tilt(0,.6,{rx:8,ry:24,ss:.9});
  M(0,0,'blocksIn',0,0);M(.3,1.6,'blocksIn',0,1,'lin');
  card('arrived',1.6,3.6);tilt(3.4,.6,{});
  const [px,py]=appPt('appointments',priya,.6,.6);
  cam(3.9,.7,'appointments',1.9,px-60,py);
  hand('appointments',px,py,4.4,5.0,6.3);M(5.0,.3,'priyaGlow',0,1);
  M(5.25,1.2,'hay',py,py+156,'inout');M(5.25,1.2,'priyaY',0,156,'inout');M(5.25,1.2,'ay_appointments',py,py+90,'inout');zf('appointments').ay=py+90;M(6.4,.4,'priyaGlow',1,0);
  home(6.9,.6,'appointments');
  /* 2b book an appointment in seconds */
  chap('Book',17);
  tilt(0,.6,{rx:6,ry:-10,ss:.95});
  const [bbx,bby]=appPt('appointments',bookBtn);
  cam(.3,.7,'appointments',1.8,bbx-260,bby+140);
  hand('appointments',bbx,bby,.8,1.35,1.8);M(1.4,.3,'bookGlow',0,1);M(2.0,.4,'bookGlow',1,0);
  const [nbx,nby]=appPt('appointments',newBlock);
  cam(2.1,.8,'appointments',1.9,nbx+40,nby);
  M(0,0,'newO',0,0);M(2.7,.6,'newO',0,1,'back');M(2.9,.4,'newGlow',0,1);M(5.6,.4,'newGlow',1,0);
  card('booknew',3.0,5.6);home(5.9,.6,'appointments');tilt(6.0,.6,{});
  /* 3 live queue: rows slide in, call the next patient */
  chap('Live queue',25);
  swap(0,'queue');tilt(0,.6,{rx:10,ry:-18,ss:.92});
  M(0,0,'qIn',0,0);M(.2,1.1,'qIn',0,1,'lin');tilt(2.2,.6,{});
  const [cx,cy]=appPt('queue',ruthCall);
  cam(2.6,.7,'queue',1.6,cx-220,cy);
  hand('queue',cx,cy,3.1,3.75,4.3);MS(3.85,'ruthOn',1);M(3.85,.4,'ruthGlow',0,1);M(6.0,.4,'ruthGlow',1,0);
  card('called',4.1,6.4);home(6.6,.6,'queue');
  /* 4 patients: search, scan the book, open a record */
  chap('Patients',33);
  swap(0,'patients');tilt(0,.6,{rx:14,ry:12,rz:-2,ss:.92});
  M(.7,1.3,'typeP',0,12,'lin');M(2.1,.4,'amaraGlow',0,1);
  const [ax0,ay0]=appPt('patients',pRows[0]),[,ayN]=appPt('patients',pRows[pRows.length-1]);
  cam(2.4,.6,'patients',1.4,ax0,ay0);cam(3.0,1.8,'patients',1.4,ax0,ayN);cam(4.9,.7,'patients',1.4,ax0,ay0);tilt(4.9,.6,{});
  card('found',2.3,4.6);
  const [ar,arY]=appPt('patients',amaraRow,.25,.5);
  hand('patients',ar,arY,5.4,6.0,6.5);M(7.2,.3,'amaraGlow',1,0);home(7.0,.5,'patients');
  /* 5 patient record: lean back, pan the summary */
  chap('Patient record',41);
  swap(0,'profile');tilt(0,.6,{rx:22,ry:-10,ss:.9});
  card('history',1.0,3.6);tilt(3.4,.6,{});
  const [s1x,s1y]=appPt('profile',sumCards[0]),[s5x]=appPt('profile',sumCards[sumCards.length-1]);
  cam(3.8,.7,'profile',1.7,s1x,s1y);cam(4.6,2.6,'profile',1.7,s5x,s1y,'inout');home(7.4,.6,'profile');
  /* 6 recalls worked by Aku, then the payoff */
  chap('Recalls',49.5);
  swap(0,'recalls');tilt(0,.6,{rx:8,ry:-24,ss:.9});
  M(0,0,'recFlip',0,0);M(.5,2.6,'recFlip',0,9,'lin');M(0,0,'recBar',0,0);M(.5,2.8,'recBar',0,64,'out');M(0,0,'recCnt',0,0);
  card('sent',.9,3.6);tilt(3.6,.6,{});
  const [bx,by]=appPt('recalls',recBooked.parentElement);
  cam(4.0,.7,'recalls',2.0,bx,by);M(4.4,1.5,'recCnt',0,1,'out');M(4.4,.5,'recGlow',0,1);M(7.4,.4,'recGlow',1,0);
  card('booked',5.0,7.6);home(7.8,.6,'recalls');
  /* 7 AI front desk */
  chap('AI Front Desk',59);
  swap(0,'frontdesk');tilt(0,.6,{rx:7,ry:22,rz:-1.5,ss:.9});
  const [dx,dy]=appPt('frontdesk',draftCard);
  cam(.5,.7,'frontdesk',1.3,dx-60,dy-40);
  M(0,0,'bubO',0,0);M(.9,.45,'bubO',0,1);M(0,0,'draftO',0,0);M(1.5,.4,'draftO',0,1);
  M(0,0,'typeN',0,0);M(1.8,2.2,'typeN',0,FULL.length,'lin');M(0,0,'sent',0,0);MS(4.4,'sent',1);
  card('reply',4.6,6.8);home(6.6,.6,'frontdesk');tilt(6.7,.6,{});
  /* 8 dispensing: glasses ready */
  chap('Glasses ready',67);
  swap(0,'dispensing');
  const [gx,gy]=appPt('dispensing',gracePill);
  cam(.4,.7,'dispensing',1.8,gx,gy);
  M(0,0,'graceReady',0,0);hand('dispensing',gx,gy,1.2,1.8,2.4);MS(1.9,'graceReady',1);M(1.9,.4,'graceGlow',0,1);M(5.2,.4,'graceGlow',1,0);
  card('ready',2.1,5.0);home(5.4,.6,'dispensing');tilt(5.6,.9,{rx:6,ry:-10,ss:.96});tilt(6.6,.6,{});
  /* 9 lab orders */
  chap('Lab orders',74.5);
  swap(0,'lab');tilt(0,.6,{rx:10,ry:20,ss:.9});
  const [fx,fy]=appPt('lab',fastPill),[ex]=appPt('lab',tomorrow);
  cam(.9,.7,'lab',1.6,fx,fy);M(1.4,.4,'fastGlow',0,1);cam(1.8,2.0,'lab',1.6,ex,fy,'inout');M(4.6,.4,'fastGlow',1,0);
  card('labc',1.6,4.6);home(4.8,.6,'lab');tilt(4.9,.6,{});
  /* 10 sales */
  chap('Takings',81);
  swap(0,'sales');tilt(0,.6,{rx:26,ry:-16,rz:2,ss:.9});
  M(0,0,'lineP',0,0);M(.5,2.0,'lineP',0,1,'inout');M(0,0,'areaO',0,0);M(1.0,1.3,'areaO',0,1);M(0,0,'revCnt',0,0);M(.5,1.8,'revCnt',0,1,'out');
  card('takings',2.2,4.8);tilt(4.6,.6,{});
  const [k1x,k1y]=appPt('sales',kpiCards[0]),[k4x]=appPt('sales',kpiCards[3]),[,k5y]=appPt('sales',kpiCards[4]);
  cam(5.0,.7,'sales',1.7,k1x,k1y);cam(5.8,1.6,'sales',1.7,k4x,k1y,'inout');cam(7.5,1.4,'sales',1.7,k1x,k5y,'inout');home(9.0,.6,'sales');
  /* 11 orbit the iPad around the dashboard */
  chap('Showcase',91);
  swap(0,'dashboard');
  tilt(.3,1.6,{rx:10,ry:-28,ss:.92});tilt(1.9,3.2,{rx:10,ry:28,ss:.92});tilt(5.1,1.4,{rx:4,ry:0,rz:0,ss:1});tilt(6.5,.6,{});
  M(1.0,3.6,'statPulse',0,1,'lin');
  /* 12 dark mode at a tap */
  chap(DARK?'Light mode':'Dark mode',99);
  const [mx,my]=appPt('dashboard',themeBtn);
  cam(.2,.7,'dashboard',2.0,mx-200,my+120);
  hand('dashboard',mx,my,.8,1.4,1.9);M(1.5,.3,'themeGlow',0,1);M(2.2,.4,'themeGlow',1,0);
  M(1.5,.6,'o_dashDark',0,1,'inout');MS(1.5,'z_dashDark',2.0);MS(1.5,'ax_dashDark',mx-200);MS(1.5,'ay_dashDark',my+120);
  home(2.4,.7,'dashboard');M(2.4,.7,'z_dashDark',2.0,1,'inout');M(2.4,.7,'ax_dashDark',mx-200,720,'inout');M(2.4,.7,'ay_dashDark',my+120,504,'inout');
  card('dark',3.0,6.2);tilt(3.2,1.8,{rx:8,ry:-16,ss:.94});tilt(5.0,1.8,{rx:6,ry:14,ss:.94});tilt(6.8,.8,{});
  M(7.4,.6,'o_dashDark',1,0,'inout');
  /* 13 finale: pull back, everything it did floats around it */
  chap('Finale',107);
  tilt(.2,1.2,{rx:6,ry:0,ss:.94});
  card('f1',.6,7.0);card('f2',.9,7.15);card('f3',1.2,7.3);card('f4',1.5,7.45);
  M(1.6,2.4,'statPulse',0,1,'lin');
  /* then settle back to the opening dashboard, so the tour loops without a jump */
  tilt(7.6,1.2,{});
  MAIN_LEN=143;
  INTRO.sort((a,b)=>a.t0-b.t0);MAIN.sort((a,b)=>a.t0-b.t0);
  TOTAL=INTRO_LEN+MAIN_LEN;
}

function stateAt(T){
  const st=Object.assign({},BASE);
  const run=(arr,t)=>{for(const w of arr){if(t<w.t0)break;if(typeof w.a!=='number'){st[w.k]=w.a;continue}const p=w.d?Math.min(1,(t-w.t0)/w.d):1;st[w.k]=w.a+(w.b-w.a)*E[w.e](p)}};
  if(T<INTRO_LEN)run(INTRO,T);else run(MAIN,T-INTRO_LEN);
  st.T=T;return st;
}

const money=(v,p)=>p+Math.round(v).toLocaleString('en-GB');
const zp=(st,n)=>{const z=st['z_'+n],k=0.9444*z;const tx=Math.min(0,Math.max(1360-1440*k,680-k*st['ax_'+n]));const ty=Math.min(0,Math.max(952-1008*k,476-k*st['ay_'+n]));return {k,tx,ty}};
const PNAME='Alice Osborne';
/* Where the action is, across the iPad (x in stage pixels, 0 = its left edge),
   for phones, which show only part of it: the hand's fingertip, else a
   floating card (its outer edge), else the point a zoom is on, else the left
   side with the sidebar. */
let focus={x:-40,at:'left'};const cardW={};
function focusOf(st,z){
  if(st.hO>.05)return {x:22+z.tx+z.k*st.hax,at:'tip'};
  let best=null,bv=.05;for(const k in CARDS){if(st['c_'+k]>bv){bv=st['c_'+k];best=k}}
  if(best){const x=CARDS[best][3],w=cardW[best]||(cardW[best]=CE[best].offsetWidth||380);return x<0?{x:x-36,at:'left'}:{x:x+w+36,at:'right'}}
  let top=null,to=.5;for(const n of SCREENS){if(st['o_'+n]>to){to=st['o_'+n];top=n}}
  if(top&&st['z_'+top]>1.05){const q=zp(st,top);return {x:22+q.tx+q.k*st['ax_'+top],at:'mid'}}
  return {x:-40,at:'left'};
}
function apply(st){
  const dr=st.drift,tt=st.T;
  stage.style.transform=`translateY(${st.sy}px) rotateX(${st.rx+dr*1.4*Math.sin(tt*.55)}deg) rotateY(${st.ry+dr*2.2*Math.sin(tt*.37)}deg) rotateZ(${st.rz}deg) scale(${st.ss})`;
  for(const n of SCREENS){const o=st['o_'+n];const l=L[n].layer;l.style.opacity=o;const d=o<.001?'none':'';if(l.style.display!==d)l.style.display=d;/* off-screen app screens are taken out of rendering entirely, so only one or two of the eleven use graphics memory */l.style.transform=`translateX(${st['x_'+n]}px)`;const {k,tx,ty}=zp(st,n);L[n].holder.style.transform=`translate(${tx}px,${ty}px) scale(${k})`}
  for(const k in CARDS){const v=st['c_'+k],e=CE[k];e.style.opacity=Math.min(1,Math.max(0,v));e.style.transform=`translateZ(380px) translateY(${(1-v)*26}px) scale(${.9+.1*v})`}
  statVals.forEach((e,i)=>{e.textContent=money(statTargets[i]*st.cnt,statFmt[i])});
  dashTiles.forEach((e,i)=>{const p=Math.min(1,Math.max(0,st.tilePop*1.6-i*.06));e.style.opacity=p;e.style.transform=`translateY(${(1-p)*18}px)`});
  statTiles.forEach((e,i)=>{const ph=st.statPulse*5-i;const g=ph>0&&ph<1?Math.sin(ph*Math.PI):0;e.style.transform=`translateY(${-6*g}px)`;e.style.boxShadow=g>0?`0 ${10+12*g}px ${28+20*g}px rgba(31,99,224,${.10+.22*g})`:''});
  themeBtn.style.boxShadow=st.themeGlow>0?`0 0 0 ${4*st.themeGlow}px rgba(31,99,224,.7)`:'';
  blocks.forEach((b,i)=>{const p=Math.min(1,Math.max(0,st.blocksIn*blocks.length*.55-i*.5));b.style.opacity=p;b.style.translate=`0 ${(1-p)*-22+(b===priya?st.priyaY:0)}px`});
  const pt=st.priyaY>140?priyaT1:priyaT0;if(priyaTime.textContent!==pt)priyaTime.textContent=pt;
  priya.style.boxShadow=st.priyaGlow>0?`0 0 0 ${3*st.priyaGlow}px rgba(31,99,224,.8),0 14px 30px rgba(31,99,224,${.35*st.priyaGlow})`:'';priya.style.zIndex=st.priyaGlow>0?5:'';
  newBlock.style.opacity=Math.min(1,Math.max(0,st.newO));newBlock.style.transform=`translateY(${(1-Math.min(1,st.newO))*-30}px)`;newBlock.style.boxShadow=st.newGlow>0?`0 0 0 ${3*st.newGlow}px rgba(31,99,224,.8),0 14px 30px rgba(31,99,224,${.35*st.newGlow})`:'';
  bookBtn.style.boxShadow=st.bookGlow>0?`0 0 0 ${4*st.bookGlow}px rgba(31,99,224,.6)`:'';
  qRows.forEach((r,i)=>{const p=Math.min(1,Math.max(0,st.qIn*qRows.length*.6-i*.5));r.style.opacity=p;r.style.transform=`translateX(${(1-p)*40}px)`});
  const rl=st.ruthOn?'With optometrist':'Waiting';if(ruthPill.textContent!==rl){ruthPill.textContent=rl;ruthPill.setAttribute('style',st.ruthOn?withStyle:waitStyle)}
  ruthRow.style.background=st.ruthGlow>0?`rgba(31,99,224,${.10*st.ruthGlow})`:'';
  pSearch.value=PNAME.slice(0,Math.round(st.typeP));
  amaraRow.style.background=st.amaraGlow>0?`rgba(31,99,224,${.12*st.amaraGlow})`:'';amaraRow.style.boxShadow=st.amaraGlow>0?`inset 4px 0 0 rgba(31,99,224,${st.amaraGlow})`:'';
  recPills.forEach((p,i)=>{const on=st.recFlip>i;const [lab,sty]=on?recFinal[i]:['Reminder sent',neutralStyle];if(p.textContent!==lab){p.textContent=lab;p.setAttribute('style',sty)}});
  recBar.style.width=st.recBar+'%';
  recBooked.textContent=money(4180*st.recCnt,'£');
  const kc=recBooked.parentElement;kc.style.boxShadow=st.recGlow>0?`0 0 0 ${4*st.recGlow}px rgba(223,154,62,.85),0 18px 40px rgba(223,154,62,${.45*st.recGlow})`:'0 12px 30px rgba(6,29,62,0.28)';
  bubbleIn.style.opacity=st.bubO;bubbleIn.style.transform=`translateY(${(1-st.bubO)*16}px)`;
  draftCard.style.opacity=st.draftO;draftCard.style.transform=`translateY(${(1-st.draftO)*16}px)`;
  draftText.textContent=FULL.slice(0,Math.round(st.typeN));
  sendBtn.textContent=st.sent?'Sent ✓':'Send reply';sendBtn.style.background=st.sent?'#35A05A':'';
  const lab=st.graceReady?'Ready':'In lab';if(gracePill.textContent!==lab){gracePill.textContent=lab;gracePill.setAttribute('style',st.graceReady?readyStyle:labStyle)}
  gracePill.style.boxShadow=st.graceGlow>0?`0 0 0 ${3*st.graceGlow}px rgba(53,160,90,.75),0 0 22px rgba(53,160,90,${.5*st.graceGlow})`:'';
  fastPill.style.boxShadow=st.fastGlow>0?`0 0 0 ${3*st.fastGlow}px rgba(224,160,48,.8),0 0 20px rgba(224,160,48,${.5*st.fastGlow})`:'';
  line.style.strokeDasharray=lineLen;line.style.strokeDashoffset=lineLen*(1-st.lineP);area.style.opacity=st.areaO;
  revVal.textContent=money(48260*st.revCnt,'£');
  const z=zp(st,st.hLayer);const tipX=22+z.tx+z.k*st.hax+st.hdx,tipY=22+z.ty+z.k*st.hay+st.hdy;
  focus=focusOf(st,z);
  hand.style.opacity=st.hO;hand.style.transform=`translate(${tipX-9}px,${tipY-19}px) translateZ(200px) scale(${1-.04*st.press})`;
  rip.style.opacity=st.rip*.9;rip.style.transform=`scale(${st.ripS})`;
}

  if (document.fonts && document.fonts.ready) await document.fonts.ready;
  if (!owns()) { shadow.remove(); return null; }
  try { lineLen = Math.ceil(line.getTotalLength()) + 4; } catch (e) {}
  buildTimeline();
  let lastT = -1;
  return {
    introLen: INTRO_LEN,
    total: TOTAL,
    focus: () => focus,
    // T: where the tour is (it loops); w: time since it started, for the gentle sway and glow
    apply(T, w = T) {
      if (w === lastT) return;
      lastT = w;
      const st = stateAt(T);
      st.T = w;
      apply(st);
      shadow.style.opacity = String(Math.max(0, Math.min(1, 1 - st.sy / 500)));
      shadow.style.transform = `translateY(${st.sy}px) scale(${st.ss})`;
      stage.style.opacity = st.sy >= 759 ? '0' : '1';
      if (DARK) {
        spin.style.transform = `rotate(${w * 34}deg)`;
        drawGlow(w);
      }
    },
    destroy() {
      shadow.remove();
      if (!owns()) return; // a newer film owns the stage now
      stage.innerHTML = '';
      stage.removeAttribute('style');
      delete stage.dataset.film;
    },
  };
}
