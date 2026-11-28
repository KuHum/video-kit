/* ===== CORE: timing map, ink engine, figures ===== */
const W=1920,H=1080,FPS=30,DUR=TIMING.duration;
const PAPER='#F4EFE4',INK='#1E1E1E',GR='#6B6B6B',RED='#C8452E',BLUE='#2F5D8A',YEL='#F2C94C';
const D2R=Math.PI/180;
/* LIFE: one switch per feature (set false to A/B a render). With all four false the output is identical to before round 4. */
const LIFE={blink:true,breathe:true,mouth:true,gesture:true,walk:true,cloth:true,antic:true};
/* WALK: swing = hip angle of the stride (deg); stride = 4 x leg x sin(swing) x s, which is exactly the distance one full cycle covers with the stance foot planted.
   knee/kneeSpan = swing-knee flex (deg) and the share of the swing it lasts; reach = how early the swing leg gets forward; lean = torso lean (deg);
   arm = arm swing per degree of opposite leg; ease = a gentler travel curve (sine) so the cadence never strobes; minDist = below this many px the old time-driven march is kept.
   swing is the PREFERRED hip swing: each walk uses the nearest swing that makes the steps fit the distance exactly (see walkPlan). */
const WALK={swing:24,knee:34,kneeSpan:.65,reach:1.3,lean:4,arm:.95,elbow:12,elbowFwd:.9,ease:true,minDist:60};
/* CLOTH: tie tail, scarf tail, dress hem and beard tip trail the body's movement of the last 0.12 s. sx,sy: px of lag per px of shoulder movement; tors: px per degree of torso change; max: px at s=1. */
const CLOTH={sx:.12,sy:.3,tors:.5,max:10};
/* ANTIC: for the listed poses, a cue of 0.3 s or less first moves away from the target (tors = degrees of lean, hip = crouch as a share of leg length, ms = share of the cue it lasts),
   then overshoots by os in the last sf of the cue and settles. Empty this table ({}) to switch the whole thing off per pose. */
const ANTIC={jump:{tors:5,hip:.04,ms:.35,os:.03,sf:.25},cele:{tors:3,hip:.025,ms:.35,os:.03,sf:.25},stop:{tors:-4,hip:0,ms:.35,os:.03,sf:.25},recoil:{tors:3,hip:0,ms:.35,os:.03,sf:.25}};
const TALK_POSES=['say'];   // the lead's mouth moves with the narration only in these poses
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const lerp=(a,b,u)=>a+(b-a)*u;
const eo=x=>1-Math.pow(1-x,3), eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const eob=x=>{const c=1.4,c3=c+1;return 1+c3*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
function hash(n){n=(n^61)^(n>>>16);n=n+(n<<3);n=n^(n>>>4);n=Math.imul(n,0x27d4eb2d);n=n^(n>>>15);return(n>>>0)/4294967296}
function vn(seed,x){const i=Math.floor(x),f=x-i,a=hash(seed*7919+i),b=hash(seed*7919+i+1),u=f*f*(3-2*f);return a+(b-a)*u}
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

/* ---- TIMING (loaded from data/timing.json by the build; never hand-edit) ---- */
const SENT={},WORDS={};
TIMING.sentences.forEach(s=>{SENT[s.id]=[s.text,s.start,s.end];WORDS[s.id]=s.words});
function wt(id,key,nth=0){const w=WORDS[id];if(!w)throw new Error('unknown sentence '+id);const m=w.filter(x=>x.n.startsWith(key));if(!m.length)throw new Error('no word "'+key+'" in '+id);if(!m[nth])throw new Error('no occurrence #'+nth+' of "'+key+'" in '+id);return m[nth].t0}
/* ---- canvas ---- */
let cv,ctx,NOW=0;
const K=(t0,d=.5)=>clamp((NOW-t0)/d);
const KE=(t0,d=.5)=>eo(K(t0,d));
let grain;
function makeGrain(){
 const g=document.createElement('canvas');g.width=W;g.height=H;const c=g.getContext('2d');
 c.fillStyle='#fff';c.fillRect(0,0,W,H);const id=c.getImageData(0,0,W,H),d=id.data,r=rng(7);
 for(let i=0;i<d.length;i+=4){const v=244+r()*11-(r()<.012?14:0);d[i]=v;d[i+1]=v-1;d[i+2]=v-3;d[i+3]=255}
 c.putImageData(id,0,0);
 c.globalAlpha=.07;c.strokeStyle='#8a7d62';c.lineWidth=1;
 for(let i=0;i<220;i++){const x=r()*W,y=r()*H,a=r()*6.28,l=6+r()*14;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke()}
 grain=g}

/* ---- ink strokes ---- */
function dense(pts,step=5){
 const out=[];
 if(pts.length===2){const L=Math.hypot(pts[1][0]-pts[0][0],pts[1][1]-pts[0][1]),n=Math.max(2,Math.ceil(L/step));
  for(let i=0;i<=n;i++)out.push([lerp(pts[0][0],pts[1][0],i/n),lerp(pts[0][1],pts[1][1],i/n)]);return out}
 const P=[pts[0],...pts,pts[pts.length-1]];
 for(let i=1;i<P.length-2;i++){const p0=P[i-1],p1=P[i],p2=P[i+1],p3=P[i+2];
  const L=Math.hypot(p2[0]-p1[0],p2[1]-p1[1]),n=Math.max(1,Math.ceil(L/step));
  for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t;
   out.push([0.5*((2*p1[0])+(-p0[0]+p2[0])*t+(2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*t2+(-p0[0]+3*p1[0]-3*p2[0]+p3[0])*t3),
             0.5*((2*p1[1])+(-p0[1]+p2[1])*t+(2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*t2+(-p0[1]+3*p1[1]-3*p2[1]+p3[1])*t3)])}}
 out.push(pts[pts.length-1]);return out}
function mkStroke(pts,w=7,col=INK,seed=1,amp=1.3){
 const d=dense(pts),n=d.length,c=[0];
 for(let i=0;i<n;i++){const a=d[Math.max(0,i-1)],b=d[Math.min(n-1,i+1)];let nx=-(b[1]-a[1]),ny=b[0]-a[0];const l=Math.hypot(nx,ny)||1;nx/=l;ny/=l;
  const o=(vn(seed,i*.09+(d[0][0]+d[0][1])*.01)-.5)*2*amp;d[i]=[d[i][0]+nx*o,d[i][1]+ny*o]}
 for(let i=1;i<n;i++)c.push(c[i-1]+Math.hypot(d[i][0]-d[i-1][0],d[i][1]-d[i-1][1]));
 return{d,c,L:c[n-1]||1,w,col,seed}}
function mkGroup(strokes){let L=0;strokes.forEach(s=>L+=s.L);return{S:strokes,L}}
function drawStroke(S,p){
 if(p<=0)return;const tg=p*S.L;ctx.strokeStyle=S.col;ctx.lineCap='round';
 for(let i=1;i<S.d.length&&S.c[i-1]<tg;i++){
  let x1=S.d[i][0],y1=S.d[i][1];
  if(S.c[i]>tg){const f=(tg-S.c[i-1])/(S.c[i]-S.c[i-1]);x1=S.d[i-1][0]+(x1-S.d[i-1][0])*f;y1=S.d[i-1][1]+(y1-S.d[i-1][1])*f}
  const s=(S.c[i-1]+S.c[i])/2/S.L,tp=Math.min(1,.4+s*7,.3+(1-s)*5);
  ctx.lineWidth=S.w*tp*(.86+.28*vn(S.seed+3,S.c[i]*.03));
  ctx.beginPath();ctx.moveTo(S.d[i-1][0],S.d[i-1][1]);ctx.lineTo(x1,y1);ctx.stroke()}}
function ink(g,p=1,o={}){
 if(p<.012)return;ctx.save();
 if(o.x||o.y)ctx.translate(o.x||0,o.y||0);
 if(o.sc){const cx=o.cx||0,cy=o.cy||0;ctx.translate(cx,cy);ctx.scale(o.sc,o.sc);ctx.translate(-cx,-cy)}
 if(o.a!==undefined)ctx.globalAlpha=o.a;
 let acc=0;
 for(const s of g.S){const lo=acc/g.L,hi=(acc+s.L)/g.L;acc+=s.L;
  const q=clamp((p-lo)/(hi-lo));if(q<=0)break;
  if(o.col){const sv=s.col;s.col=o.col;drawStroke(s,q);s.col=sv}else drawStroke(s,q)}
 ctx.restore()}
const GC={};function G(key,f){return GC[key]||(GC[key]=f())}
/* shape factories -> arrays of strokes */
function circS(cx,cy,r,seed=1,col=INK,w=6,turns=1.07,a0=-1.9){
 const N=Math.ceil(r*.6)+14,pts=[];
 for(let k=0;k<=N;k++){const a=a0+turns*6.2832*k/N,rr=r*(1+(vn(seed,k*.4)-.5)*.07);pts.push([cx+Math.cos(a)*rr,cy+Math.sin(a)*rr])}
 return mkStroke(pts,w,col,seed)}
function ellS(cx,cy,rx,ry,seed=1,col=INK,w=6){
 const N=Math.ceil((rx+ry)*.35)+14,pts=[];
 for(let k=0;k<=N;k++){const a=-1.9+1.07*6.2832*k/N,rr=1+(vn(seed,k*.4)-.5)*.06;pts.push([cx+Math.cos(a)*rx*rr,cy+Math.sin(a)*ry*rr])}
 return mkStroke(pts,w,col,seed)}
function lnS(x1,y1,x2,y2,col=INK,w=6,seed=3){return mkStroke([[x1,y1],[x2,y2]],w,col,seed)}
function crvS(pts,col=INK,w=6,seed=5){return mkStroke(pts,w,col,seed)}
function rectS(x,y,w,h,col=INK,sw=6,seed=2){return[lnS(x-5,y,x+w+4,y,col,sw,seed),lnS(x+w,y-4,x+w+2,y+h+5,col,sw,seed+1),lnS(x+w+4,y+h,x-4,y+h+2,col,sw,seed+2),lnS(x,y+h+4,x+2,y-5,col,sw,seed+3)]}
function polyS(P,col=INK,sw=6,seed=2,closed=true){const o=[];for(let i=0;i<P.length-(closed?0:1);i++){const a=P[i],b=P[(i+1)%P.length];o.push(lnS(a[0],a[1],b[0],b[1],col,sw,seed+i))}return o}
function arrS(x1,y1,x2,y2,bend=0,col=INK,w=6,seed=9){
 const mx=(x1+x2)/2,my=(y1+y2)/2,dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy)||1,cx=mx-dy/l*bend,cy=my+dx/l*bend,pts=[];
 for(let i=0;i<=14;i++){const t=i/14;pts.push([(1-t)*(1-t)*x1+2*(1-t)*t*cx+t*t*x2,(1-t)*(1-t)*y1+2*(1-t)*t*cy+t*t*y2])}
 const ang=Math.atan2(y2-cy,x2-cx),hl=30;
 return[mkStroke(pts,w,col,seed),lnS(x2,y2,x2-Math.cos(ang-.5)*hl,y2-Math.sin(ang-.5)*hl,col,w,seed+1),lnS(x2,y2,x2-Math.cos(ang+.5)*hl,y2-Math.sin(ang+.5)*hl,col,w,seed+2)]}
function xS(cx,cy,r,col=RED,w=11){return[lnS(cx-r,cy-r,cx+r,cy+r,col,w,21),lnS(cx+r,cy-r,cx-r,cy+r,col,w,22)]}
function tickS(cx,cy,s,col=BLUE,w=11){return[mkStroke([[cx-s*.6,cy],[cx-s*.15,cy+s*.5],[cx+s*.7,cy-s*.6]],w,col,31)]}
function sparkS(cx,cy,r,col=INK,w=4){return[lnS(cx-r,cy,cx+r,cy,col,w,41),lnS(cx,cy-r,cx,cy+r,col,w,42)]}
function hatchS(x,y,w,h,n,col=GR,sw=3){const o=[];for(let i=1;i<=n;i++){const f=i/(n+1);o.push(lnS(x+w*f,y+h,x+w*f+h*.5*0+0,y+h,col,0.1,50+i));}return o}
function hatchLines(pts,col=GR,w=3){return pts.map((p,i)=>lnS(p[0],p[1],p[2],p[3],col,w,60+i))}
const GS=(arr)=>mkGroup(arr.flat());

/* text */
function T(str,x,y,size,col,t0,d,o={}){
 const p=o.p!==undefined?o.p:eo(K(t0,d));if(p<=0)return null;
 ctx.save();ctx.font=`700 ${size}px Caveat, "Segoe Script", cursive`;
 const w=ctx.measureText(str).width;let x0=o.align==='c'?x-w/2:o.align==='r'?x-w:x;
 if(o.rot){ctx.translate(x0+w/2,y);ctx.rotate(o.rot*D2R);ctx.translate(-(x0+w/2),-y)}
 if(o.pop){const u=K(t0,.3),s=u<1?eob(u):1;ctx.translate(x0+w/2,y-size*.3);ctx.scale(s,s);ctx.translate(-(x0+w/2),-(y-size*.3))}
 else{ctx.beginPath();ctx.rect(x0-12,y-size*1.1,(w+24)*p,size*1.6);ctx.clip()}
 ctx.fillStyle=col;ctx.textBaseline='alphabetic';ctx.fillText(str,x0,y);ctx.restore();return{x:x0,w}}
function tw(str,size){ctx.save();ctx.font=`700 ${size}px Caveat, "Segoe Script", cursive`;const w=ctx.measureText(str).width;ctx.restore();return w}
function HL(x,y,w,h,t0,d=.35,seed=1){
 const p=eo(K(t0,d));if(p<=0)return;ctx.save();ctx.globalAlpha=.9;ctx.globalCompositeOperation='multiply';ctx.fillStyle=YEL;
 ctx.beginPath();const ww=w*p,n=Math.max(4,Math.ceil(ww/30));
 for(let i=0;i<=n;i++){const xx=x+ww*i/n;ctx.lineTo(xx,y+(vn(seed,i*.7)-.5)*6-(i/n)*3)}
 for(let i=n;i>=0;i--){const xx=x+ww*i/n;ctx.lineTo(xx+(i==n?4:0),y+h+(vn(seed+9,i*.7)-.5)*6-(i/n)*3)}
 ctx.closePath();ctx.fill();ctx.restore()}
function HEAD(str,t0,hi){ // headline top-left with ink underline; hi=[word,t] highlighter
 const size=78,x=100,y=172,w=tw(str,size);
 if(hi){const pre=str.slice(0,str.indexOf(hi[0]));const px=x+tw(pre,size),ww=tw(hi[0],size);HL(px-8,y-size*.78,ww+16,size*.95,hi[1],.4,3)}
 T(str,x,y,size,INK,t0,.7);
 ink(G('ul'+str,()=>mkGroup([mkStroke([[x-4,y+16],[x+w*.5,y+20],[x+w+10,y+13]],7,INK,17)])),eo(K(t0+.5,.5)))}
function GROUND(y,t0,x1=150,x2=1790){ink(G('gr'+y+x1,()=>mkGroup([mkStroke([[x1,y],[(x1+x2)/2,y+3],[x2,y-1]],4,GR,13,1.8)])),eo(K(t0,.8)))}
/* bubble: draws paper-filled bubble with pop, callback draws contents */
function bubble(cx,cy,rx,ry,tx,ty,t0,kind,content,tOut){
 let u=K(t0,.35);if(u<=0)return;let s=u<1?eob(u):1;
 if(tOut!==undefined){const o=K(tOut,.25);if(o>=1)return;s*=1-eo(o)}
 ctx.save();ctx.translate(cx,cy);ctx.scale(s,s);ctx.translate(-cx,-cy);
 ctx.fillStyle=PAPER;ctx.beginPath();ctx.ellipse(cx,cy,rx,ry,0,0,6.3);ctx.fill();
 ink(G('bb'+cx+cy+rx,()=>mkGroup([ellS(cx,cy,rx,ry,4,INK,6)])),1);
 if(kind==='think'){const a=Math.atan2(ty-cy,tx-cx),bx=cx+Math.cos(a)*(rx+14),by=cy+Math.sin(a)*(ry+14);
  [[0,.1,22],[.4,.1,15],[.8,.1,9]].forEach((q,i)=>{const px=lerp(bx,tx,q[0]+.28*i),py=lerp(by,ty,q[0]+.28*i);ctx.fillStyle=PAPER;ctx.beginPath();ctx.arc(px,py,q[2],0,6.3);ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=INK;ctx.stroke()})}
 else{const a=Math.atan2(ty-cy,tx-cx);const bx=cx+Math.cos(a)*rx*.9,by=cy+Math.sin(a)*ry*.9;ctx.fillStyle=PAPER;ctx.beginPath();ctx.moveTo(bx-50,by-30);ctx.lineTo(tx,ty);ctx.lineTo(bx+20,by+50);ctx.closePath();ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.lineJoin='round';ctx.stroke();ctx.fillStyle=PAPER;ctx.beginPath();ctx.ellipse(cx,cy,rx-4,ry-4,0,0,6.3);ctx.fill();ink(G('bb'+cx+cy+rx,()=>0),1)}
 if(u>.5)content&&content();ctx.restore()}

/* ---- FIGURE (skeleton / forward kinematics) ---- */
const FD={tl:105,hr:34,ua:58,fa:54,th:70,sh:70,nk:7};
/*
 POSE fields (all angles in degrees, 0 = straight down, + = toward the facing direction):
  tors  torso lean (+ forward)      head  head tilt on top of the torso
  a / b far / near arm   [shoulder angle, elbow bend]     (90 = horizontal forward, 180 = straight up, negative = behind)
  la / lb far / near leg [hip angle, knee bend]            (knee bend is negative to fold the shin backwards)
  m     mouth: f flat, o open, s smile, u frown, w worried (wavy), O round open (surprise)
  lift  (optional, default 0) body-relative px the whole figure rises above the ground; scaled by s in Fig()
  bend  (optional, default 0) bends the spine at the waist: lower half leans tors-bend/2, upper half tors+bend/2
  look  (optional, default 0) extra face rotation so a bowed head looks down (the face otherwise follows `head` only)
  eyes  (optional) dot (default), wide, closed, happy       brows (optional) none (default), worry, angry, raised, quiz
  tears (optional) 1 draws tears
  mood  (optional) an intrinsic face from the MOOD table; the pose row's own m/eyes/brows stay underneath it, so '+plain' restores them
  fx    (optional) space-separated effect marks: q (?), x (!), sweat, speed, rise, spark, wave
  prop  (optional, default none) drawn by Fig(): stool (behind the body, on the ground); book, book-shut, staff, sickle, seeds (in front, at a hand)
 Hip height is computed: hip = ground - max(drop(la),drop(lb))*s - lift*s, drop = 70cos(hip)+70cos(hip+knee).
 Suffix grammar (checked by composePose; anything else is an unknown pose):  pose  |  pose+mood  |  pose+mood+effect  |  pose+mood+effect+effect  |  pose+effect  |  pose+effect+effect
   at most ONE mood and at most TWO effects, mood before effects, no repeats. A mood changes the face only, never the body.
 POSE is a Proxy so POSE['pray+cry'] works anywhere POSE[name] is read; Object.keys(POSE) lists the base poses only.
 Keep one pose per line. Do not rename existing poses. Rows marked FROZEN in HANDOFF.md were verified in the real kit: do not change their numbers.
*/
const POSE_BASE={
 /* --- original 12 --- */
 idle:{tors:2,head:0,a:[14,14],b:[-12,-8],la:[5,-3],lb:[-6,-2],m:'f'},
 say:{tors:3,head:-4,a:[78,-18],b:[-10,-8],la:[5,-3],lb:[-6,-2],m:'o'},
 think:{tors:2,head:7,a:[36,128],b:[-12,-8],la:[5,-3],lb:[-6,-2],m:'f'},
 shrug:{tors:0,head:9,a:[42,82],b:[-42,-82],la:[6,-3],lb:[-6,-2],m:'u'},
 stop:{tors:-3,head:-2,a:[88,92],b:[-12,-8],la:[6,-3],lb:[-6,-2],m:'o'},
 point:{tors:4,head:-3,a:[96,-6],b:[-12,-8],la:[6,-3],lb:[-6,-2],m:'s'},
 slump:{tors:15,head:20,a:[8,8],b:[-6,6],la:[6,-3],lb:[-6,-2],m:'u',mood:'sad'},
 carry:{tors:24,head:22,a:[-26,-14],b:[-52,-18],la:[12,-8],lb:[-10,-4],m:'u',mood:'strain'},
 cele:{tors:-2,head:-6,a:[152,8],b:[-152,-8],la:[13,0],lb:[-13,0],m:'s',mood:'happy'},
 anx:{tors:6,head:12,a:[30,128],b:[-30,-128],la:[7,-3],lb:[-7,-2],m:'o',mood:'worry'},
 front:{tors:0,head:0,a:[24,10],b:[-24,-10],la:[8,0],lb:[-8,0],m:'s'},
 hold:{tors:0,head:0,a:[120,40],b:[-120,-40],la:[6,-3],lb:[-6,-2],m:'s'},
 /* --- seated and low --- */
 sit:{tors:2,head:0,a:[18,14],b:[22,20],la:[80,-80],lb:[80,-80],m:'f',prop:'stool'},
 'sit-floor':{tors:2,head:0,a:[20,30],b:[26,24],la:[88,-130],lb:[78,-142],m:'s'},
 squat:{tors:34,head:-12,a:[18,30],b:[28,18],la:[95,-135],lb:[86,-122],m:'f'},
 kneel:{tors:0,head:4,a:[26,38],b:[16,34],la:[20,-90],lb:[70,-120],m:'f'},
 'kneel-pray':{tors:5,head:26,a:[20,130],b:[24,125],la:[20,-90],lb:[70,-120],m:'f',eyes:'closed'},
 /* --- airborne and running --- */
 jump:{tors:-2,head:-4,a:[-35,-5],b:[-30,-8],la:[-25,-15],lb:[75,-120],lift:70,m:'o',fx:'rise'},
 run:{tors:18,head:-8,a:[-55,60],b:[70,80],la:[70,-100],lb:[-30,-5],m:'o',fx:'speed'},
 /* --- prayer and worship --- */
 pray:{tors:6,head:26,a:[20,130],b:[24,125],la:[5,-3],lb:[-6,-2],m:'f',eyes:'closed'},
 'pray-up':{tors:-2,head:-16,a:[110,25],b:[-110,-25],la:[6,-3],lb:[-6,-2],m:'o',eyes:'closed'},
 bless:{tors:-2,head:-8,a:[105,15],b:[-8,-6],la:[6,-3],lb:[-6,-2],m:'s',eyes:'closed'},
 weep:{tors:14,head:34,a:[100,115],b:[92,122],la:[5,-3],lb:[-6,-2],m:'u',eyes:'closed',brows:'worry',tears:1},
 bow:{tors:32,bend:45,head:20,look:25,a:[8,10],b:[2,8],la:[5,-3],lb:[-6,-2],m:'f',eyes:'closed'},
 /* --- gestures and attitudes --- */
 give:{tors:12,head:8,a:[60,20],b:[52,26],la:[5,-3],lb:[-6,-2],m:'s'},
 'arms-crossed':{tors:-2,head:-6,a:[100,-140],b:[95,-150],la:[9,-3],lb:[-9,-3],m:'f',brows:'angry'},
 recoil:{tors:-20,head:-6,a:[75,105],b:[68,110],la:[12,-8],lb:[-14,-6],m:'O',eyes:'wide',brows:'raised',fx:'sweat'},
 /* --- teaching and scripture actions --- */
 read:{tors:6,head:30,a:[22,100],b:[28,105],la:[5,-3],lb:[-6,-2],m:'f',prop:'book'},
 preach:{tors:-3,head:-4,a:[100,45],b:[22,86],la:[6,-3],lb:[-6,-2],m:'o',prop:'book-shut'},
 shepherd:{tors:2,head:0,a:[14,14],b:[35,20],la:[5,-3],lb:[-6,-2],m:'f',prop:'staff'},
 sow:{tors:14,head:-4,a:[22,55],b:[78,-12],la:[26,-6],lb:[-22,-4],m:'f',prop:'seeds'},
 reap:{tors:52,head:-22,a:[28,40],b:[24,48],la:[20,-6],lb:[-16,-4],m:'f',prop:'sickle'}
};
/* Moods change only the face (eyes, brows, tears, mouth). A row can carry an intrinsic mood (slump is sad); '+plain' removes expression and keeps the row's own mouth. */
const MOOD={
 plain:{eyes:'dot',brows:'none',tears:0},
 calm:{eyes:'closed',brows:'none',tears:0,m:'s'},
 happy:{eyes:'happy',brows:'none',tears:0,m:'s'},
 sad:{eyes:'dot',brows:'worry',tears:0,m:'u'},
 cry:{eyes:'closed',brows:'worry',tears:1,m:'u'},
 worry:{eyes:'dot',brows:'worry',tears:0,m:'w'},
 angry:{eyes:'dot',brows:'angry',tears:0,m:'u'},
 surprise:{eyes:'wide',brows:'raised',tears:0,m:'O'},
 doubt:{eyes:'dot',brows:'quiz',tears:0,m:'f'},
 strain:{eyes:'closed',brows:'angry',tears:0,m:'u'}
};
const EFFECT=['q','x','sweat','speed','rise','spark','wave'];
const POSE_CACHE={};
function composePose(t,key){
 if(key in POSE_CACHE)return POSE_CACHE[key];
 const parts=key.split('+'),base=t[parts[0]];let r;
 if(base){
  let mood=base.mood||null,nm=0,ok=true;const fx=(base.fx||'').split(' ').filter(Boolean),sfx=[];
  for(const tk of parts.slice(1)){
   if(MOOD[tk]){if(nm||sfx.length){ok=false;break}nm=1;mood=tk}
   else if(EFFECT.includes(tk)){if(sfx.length>=2||sfx.includes(tk)){ok=false;break}sfx.push(tk)}
   else{ok=false;break}}
  if(ok){r=Object.assign({},base);delete r.mood;if(mood)Object.assign(r,MOOD[mood]);sfx.forEach(e=>{if(!fx.includes(e))fx.push(e)});r.fx=fx.join(' ')}}
 return(POSE_CACHE[key]=r)}
const POSE=new Proxy(POSE_BASE,{get(t,k){if(typeof k!=='string')return t[k];if(k in t)return t[k].mood?composePose(t,k):t[k];return k.indexOf('+')>0?composePose(t,k):undefined}});
/* Props and effects switch as soon as a transition starts (the prop is already there while the figure moves into the pose); the face switches halfway. */
function lerpPose(p,q,u){
 const hi=u>.5?q:p,ar=u>0?q:p,r={m:hi.m,eyes:hi.eyes||'dot',brows:hi.brows||'none',tears:hi.tears||0,prop:ar.prop||'none',fx:ar.fx||''};
 for(const k of ['tors','head'])r[k]=lerp(p[k],q[k],u);
 for(const k of ['lift','bend','look'])r[k]=lerp(p[k]||0,q[k]||0,u);
 for(const k of ['a','b','la','lb'])r[k]=[lerp(p[k][0],q[k][0],u),lerp(p[k][1],q[k][1],u)];
 return r}
/* A pose cue may carry a third element, the seconds the change takes: ['s4:jump','jump',0.15]. Default tr. Ignored when LIFE.gesture is false. */
const cueDur=(q,tr)=>(LIFE.gesture&&typeof q[2]==='number'&&q[2]>0)?q[2]:tr;
function seqPose(list,t,tr=.4){let k=0;while(k+1<list.length&&list[k+1][0]<=t)k++;const cur=POSE[list[k][1]];if(k===0)return cur;const prev=POSE[list[k-1][1]];
 const d=cueDur(list[k],tr),u=clamp((t-list[k][0])/d);
 if(LIFE.antic&&d<=.3&&u>0&&u<1){const A=ANTIC[list[k][1].split('+')[0]];if(A)return anticPose(prev,cur,u,A)}   // only short cues into the listed poses
 return lerpPose(prev,cur,eio(u))}
/* true while the cue sequence has settled into a TALK_POSES pose (the mouth flaps only then) */
function seqTalk(list,t,tr=.4){let k=0;while(k+1<list.length&&list[k+1][0]<=t)k++;if(!TALK_POSES.includes(list[k][1]))return false;return k===0||t>=list[k][0]+cueDur(list[k],tr)*.5}
/* the walk: ph is the phase in radians (one full cycle = 2 pi), swing (optional) the hip swing in radians from walkPlan. amp fades the cycle in and out exactly as before. The hip bob comes from the leg geometry alone (no lift). */
function walkPose(ph,amp=1,base,swing){
 if(!LIFE.walk)return walkPoseOld(ph,amp,base);
 const A=swing!==undefined?swing:WALK.swing*D2R,la=walkLeg(ph/6.2832,A),lb=walkLeg(ph/6.2832+.5,A);
 const arm=l=>{const sh=-WALK.arm*l[0]*amp;return[sh,WALK.elbow+WALK.elbowFwd*Math.max(0,sh)]};   // opposite the leg; the elbow folds more on the forward swing
 return{tors:lerp(Math.min(base.tors,5),WALK.lean,amp),head:lerp(Math.min(base.head,6),-.75*WALK.lean,amp),m:base.m,lift:0,bend:0,look:0,prop:'none',fx:'',
  eyes:base.eyes||'dot',brows:base.brows||'none',tears:base.tears||0,
  a:arm(la),b:arm(lb),la:[la[0]*amp,la[1]*amp],lb:[lb[0]*amp,lb[1]*amp]}}
function walkPoseOld(ph,amp=1,base){
 const s=Math.sin(ph),c=Math.cos(ph),s2=Math.sin(ph+Math.PI),c2=Math.cos(ph+Math.PI);
 return{tors:Math.min(base.tors,5)+4*amp,head:Math.min(base.head,6),m:base.m,lift:0,bend:0,look:0,prop:'none',fx:'',
  eyes:base.eyes||'dot',brows:base.brows||'none',tears:base.tears||0,
  a:[-34*s*amp,18+10*amp],b:[34*s*amp,18+10*amp],
  la:[30*s*amp,-36*Math.max(0,c)*amp],lb:[30*s2*amp,-36*Math.max(0,c2)*amp]}}
/* ---- WALK, CLOTH, ANTICIPATION. Pure in (time, seed); nothing carried between frames. ---- */
function walkEase(u){return WALK.ease?(1-Math.cos(Math.PI*u))/2:eio(u)}
/* Walk plan for one walk of D px: a whole number of steps whose hip swing is chosen so the cycle STARTS on the standing pose's leg angles (la 5 deg, lb -6 deg) and ENDS on them,
   so the planted foot is the same foot before, during and after the blend into and out of the walk. Stance covers 2 L sin(swing) per half cycle, so
   D = 2 L [ sin(swing) (1+2j) + (sin5+sin6)/2 ]  ->  sin(swing) = (D/2L - (sin5+sin6)/2) / (1+2j); the j (step count) nearest WALK.swing is used. null = too short, keep the old march. */
function walkPlan(D,s){const L=(FD.th+FD.sh)*s,r1=Math.sin(5*D2R),r2=Math.sin(6*D2R),K=D/(2*L)-(r1+r2)/2;if(!(D>=WALK.minDist)||K<=.02)return null;
 let best=null;for(let j=0;j<10;j++){const sA=K/(1+2*j);if(sA>.95||sA<.05)continue;const e=Math.abs(sA-Math.sin(WALK.swing*D2R));if(!best||e<best.e)best={sA,e}}
 if(!best)return null;return{A:Math.asin(best.sA),stride:4*L*best.sA,ph0:6.2832*.5*(1-r1/best.sA)/2}}
/* phase of the walk cycle (radians), driven by the distance travelled so the planted foot stays planted; the old time-driven march when the figure barely moves */
function walkPhaseFor(x,x0,x1,t,speed,s){const pl=(LIFE.walk&&x1!==undefined)?walkPlan(Math.abs(x1-x0),s):null;return pl?pl.ph0+6.2832*Math.abs(x-x0)/pl.stride:t*speed}
function walkSwingFor(x0,x1,s){const pl=(LIFE.walk&&x1!==undefined)?walkPlan(Math.abs(x1-x0),s):null;return pl?pl.A:undefined}
/* one leg, p = its share of the cycle (0..1): 0-.5 stance (straight, the foot is fixed on the ground because sin(hip) falls linearly with the distance travelled), .5-1 swing (knee flexed, leg brought forward early) */
function walkLeg(p,A){p-=Math.floor(p);if(p<.5)return[Math.asin(Math.sin(A)*(1-4*p))/D2R,0];
 const u=(p-.5)*2,sg=1-Math.pow(1-u,WALK.reach);return[(-A+2*A*sg)/D2R,u<WALK.kneeSpan?-WALK.knee*Math.sin(Math.PI*u/WALK.kneeSpan):0]}
const _drop=l=>FD.th*Math.cos(l[0]*D2R)+FD.sh*Math.cos((l[0]+l[1])*D2R);
/* lower the hips by frac x leg length by bending both knees (hip +h, knee -2h): the feet stay on the ground because hip height is computed from the legs */
function crouchLegs(r,frac){const want=Math.max(_drop(r.la),_drop(r.lb))-frac*(FD.th+FD.sh);let lo=0,hi=45;
 for(let i=0;i<14;i++){const h=(lo+hi)/2;if(Math.max(_drop([r.la[0]+h,r.la[1]-2*h]),_drop([r.lb[0]+h,r.lb[1]-2*h]))>want)lo=h;else hi=h}
 const h=(lo+hi)/2;r.la=[r.la[0]+h,r.la[1]-2*h];r.lb=[r.lb[0]+h,r.lb[1]-2*h]}
function anticPose(prev,cur,u,A){let b,a;
 if(u<A.ms){b=0;a=Math.sin(Math.PI/2*u/A.ms)}else{const v=(u-A.ms)/(1-A.ms);b=eio(v);a=Math.max(0,Math.cos(Math.PI/2*Math.min(1,v/.4)))}
 const q=(u-(1-A.sf))/A.sf;if(q>0&&q<1)b+=(1-b+A.os)*Math.sin(Math.PI*q);
 const r=lerpPose(prev,cur,b);if(a>0){r.tors+=A.tors*a;if(A.hip)crouchLegs(r,A.hip*a)}return r}
/* cloth: displace the loose ends opposite to the movement of the last 0.12 s. lag={tr,hd,sx,sy}: change of torso angle, head angle, shoulder x and y. Strokes are found by their seed offset in Fig(). */
function lagCloth(st,c0,lag,s,f,sd){
 let dx=-(CLOTH.sx*lag.sx+f*CLOTH.tors*lag.tr*s),dy=-CLOTH.sy*lag.sy;const m=Math.hypot(dx,dy),mx=CLOTH.max*s;if(m>mx){dx*=mx/m;dy*=mx/m}
 for(let i=c0;i<st.length;i++){const S=st[i],q=S.seed-sd;let mode=0,kx=dx,ky=dy;
  if(q===31||q===33||q===20||q===21)mode=1;else if(q===22)mode=2;else if(q===34){mode=3;kx=dx*.5-f*.4*lag.hd*s;ky=dy*.5}
  if(!mode||(!kx&&!ky))continue;const n=S.d.length;
  for(let j=0;j<n;j++){const u=j/(n-1),wt=mode===1?Math.pow(u,1.6):mode===2?1:Math.sin(Math.PI*u);S.d[j]=[S.d[j][0]+kx*wt,S.d[j][1]+ky*wt]}
  S.c=[0];for(let j=1;j<n;j++)S.c.push(S.c[j-1]+Math.hypot(S.d[j][0]-S.d[j-1][0],S.d[j][1]-S.d[j-1][1]));S.L=S.c[n-1]||1}}
/* ---- LIFE: breathe, blink, speak. Every function is pure in (time, seed): no state, no randomness, same frame on every pass. ---- */
const TAU=6.2832;
/* breathing: torso +-.8 deg, head +-1.2 deg, hips +-1.5 px (x s), period 3.5-5 s and phase from the seed. Lower BREATH to calm it. */
const BREATH={tors:.8,head:1.2,hip:1.5};
function breathAt(t,seed){const per=3.5+1.5*hash(seed*53+11),w=TAU*t/per+TAU*hash(seed*29+7);return{tors:BREATH.tors*Math.sin(w),head:BREATH.head*Math.sin(w-.7),hip:BREATH.hip*Math.sin(w+1.2)}}
/* blink: every cycle (3.2-6.5 s per figure) holds one blink at a jittered point, 3 frames long; about one cycle in four has a double blink */
function blinkAt(t,seed){const per=3.2+3.3*hash(seed*7+3),u=t+per*hash(seed*11+5),k=Math.floor(u/per),r=u-k*per,b=per*(.15+.7*hash(seed*131+k*17+1));
 return(r>=b&&r<b+.1)||(hash(seed*977+k*31+2)<.25&&r>=b+.2&&r<b+.3)}
/* speak: one open/closed envelope from the narration's word times (attack 60 ms, release 40 ms, a word stays open at least 80 ms) */
const WORDSEQ=[];
TIMING.sentences.forEach(sn=>{const ws=WORDS[sn.id]||[];ws.forEach((w,i)=>{const a=w.t0,nx=ws[i+1],b=w.t1!==undefined?w.t1:(nx?nx.t0:sn.end);if(typeof a==='number'&&typeof b==='number')WORDSEQ.push([a,Math.max(b,a+.08)])})});
WORDSEQ.sort((p,q)=>p[0]-q[0]);
function mouthEnv(t){let lo=0,hi=WORDSEQ.length-1,k=-1;while(lo<=hi){const m=(lo+hi)>>1;if(WORDSEQ[m][0]<=t){k=m;lo=m+1}else hi=m-1}
 let e=0;for(let i=k;i>=0&&i>k-4;i--){const w=WORDSEQ[i];e=Math.max(e,Math.min(clamp((t-w[0])/.06),clamp(1-(t-w[1])/.04)))}return e}
function Fig(P,x,gy,s,face,o={}){
 const LF=LIFE.breathe?breathAt(NOW,o.seed||11):null;
 if(LF)P=Object.assign({},P,{tors:P.tors+LF.tors,head:P.head+LF.head});
 const f=face,up=a=>[Math.sin(a*D2R)*f,-Math.cos(a*D2R)],dn=a=>[Math.sin(a*D2R)*f,Math.cos(a*D2R)];
 const drop=(l)=>FD.th*Math.cos(l[0]*D2R)+FD.sh*Math.cos((l[0]+l[1])*D2R);
 const maxDrop=Math.max(drop(P.la),drop(P.lb));
 const hy=gy-maxDrop*s-(P.lift||0)*s-(o.lift||0)-(LF?LF.hip*s:0);
 const H0=[x,hy],bd=P.bend||0;
 // torso: one straight segment, or two when the pose bends the spine (lower half leans tors-bend/2, upper half tors+bend/2)
 let tu,S,Wst=null;
 if(bd){const lo=up(P.tors-bd/2),hi=up(P.tors+bd/2),h2=FD.tl*.5*s;Wst=[H0[0]+lo[0]*h2,H0[1]+lo[1]*h2];tu=hi;S=[Wst[0]+hi[0]*h2,Wst[1]+hi[1]*h2]}
 else{tu=up(P.tors);S=[H0[0]+tu[0]*FD.tl*s,H0[1]+tu[1]*FD.tl*s]}
 const hu=up((bd?P.tors+bd/2:P.tors)+P.head),r=FD.hr*s,Hc=[S[0]+hu[0]*(FD.hr+FD.nk)*s,S[1]+hu[1]*(FD.hr+FD.nk)*s];
 const limb=(o0,a1,bend,l1,l2)=>{const d1=dn(a1),e=[o0[0]+d1[0]*l1*s,o0[1]+d1[1]*l1*s],d2=dn(a1+bend);return[o0,e,[e[0]+d2[0]*l2*s,e[1]+d2[1]*l2*s]]};
 const J={H:H0,S,Hc,r,s,f,
  aL:limb(S,P.a[0],P.a[1],FD.ua,FD.fa),bL:limb(S,P.b[0],P.b[1],FD.ua,FD.fa),
  laL:limb(H0,P.la[0],P.la[1],FD.th,FD.sh),lbL:limb(H0,P.lb[0],P.lb[1],FD.th,FD.sh)};
 const sd=o.seed||11,w=7.2*Math.max(.7,Math.min(1,s*.8+.25)),st=[];
 const pr=P.prop||'none',ln=(x1,y1,x2,y2,k,ww)=>mkStroke([[x1,y1],[x2,y2]],ww||w*.85,INK,sd+40+k,1);
 const X=(d)=>x+f*d*s;                       // x at d body-units in front of the hips
 // furniture: drawn first (behind the body), anchored to the ground line, not to the hips
 if(pr==='stool'){
  const seat=gy-76*s;
  st.push(ln(X(-28),seat,X(32),seat,0,w*1.1),ln(X(-22),seat,X(-27),gy,1),ln(X(26),seat,X(31),gy,2))}
 st.push(circS(Hc[0],Hc[1],r,sd,INK,w,1.08,-2.2));
 st.push(mkStroke([[S[0]-tu[0]*0,S[1]],[Hc[0]-hu[0]*r,Hc[1]-hu[1]*r]],w,INK,sd+1));
 const midT=Wst||[(S[0]+H0[0])/2+f*P.tors*.18*s,(S[1]+H0[1])/2];
 st.push(mkStroke([S,midT,H0],w+.6,INK,sd+2));
 st.push(mkStroke(J.laL,w,INK,sd+3));st.push(mkStroke(J.lbL,w,INK,sd+4));
 st.push(mkStroke(J.bL,w,INK,sd+5));st.push(mkStroke(J.aL,w,INK,sd+6));
 // held props: drawn after the limbs, anchored to a hand
 const hb=J.bL[2],ha=J.aL[2];
 if(pr==='book'){
  const cx=(ha[0]+hb[0])/2,cy=(ha[1]+hb[1])/2,pg=(P0,P1,P2,P3,k)=>polyS([P0,P1,P2,P3],INK,w*.8,sd+60+k);
  pg([cx-40*s,cy-26*s],[cx,cy-18*s],[cx,cy+12*s],[cx-40*s,cy+4*s],0).forEach(q=>st.push(q));
  pg([cx,cy-18*s],[cx+40*s,cy-26*s],[cx+40*s,cy+4*s],[cx,cy+12*s],5).forEach(q=>st.push(q))}
 if(pr==='book-shut'){
  rectS(hb[0]-17*s,hb[1]-26*s,34*s,50*s,INK,w*.8,sd+70).forEach(q=>st.push(q));
  st.push(ln(hb[0]-17*s+8*s,hb[1]-26*s,hb[0]-17*s+8*s,hb[1]+24*s,8,w*.6))}
 if(pr==='staff'){
  const top=gy-300*s;
  st.push(ln(hb[0],gy,hb[0],top,9,w),mkStroke([[hb[0],top],[hb[0]+f*14*s,top-22*s],[hb[0]+f*36*s,top-18*s],[hb[0]+f*40*s,top+8*s]],w,INK,sd+80))}
 if(pr==='sickle'){
  st.push(ln(hb[0]-f*10*s,hb[1]-6*s,hb[0],hb[1],10,w),mkStroke([[hb[0],hb[1]],[hb[0]+f*22*s,hb[1]-6*s],[hb[0]+f*44*s,hb[1]+6*s],[hb[0]+f*54*s,hb[1]+32*s]],w,INK,sd+81))}
 if(pr==='seeds'){
  for(let i=0;i<6;i++){const qx=hb[0]+f*(26+i*17)*s,qy=hb[1]+(-18+(i%3)*16+i*4)*s;st.push(mkStroke([[qx,qy],[qx+f*8*s,qy+4*s]],w*.6,INK,sd+90+i,.4))}}
 const _c0=st.length;
 if(o.dress){const k=s*40;st.push(mkStroke([H0,[H0[0]-f*k*.9,H0[1]+k*2.0]],w*.8,INK,sd+20),mkStroke([H0,[H0[0]+f*k*1.2,H0[1]+k*2.0]],w*.8,INK,sd+21),mkStroke([[H0[0]-f*k*.9,H0[1]+k*2.0],[H0[0]+f*k*1.2,H0[1]+k*2.0]],w*.8,INK,sd+22))}
 if(o.tie){const d=[S[0]*.0+(H0[0]-S[0]),(H0[1]-S[1])],l=Math.hypot(d[0],d[1]);const ux=d[0]/l,uy=d[1]/l;
  st.push(mkStroke([[S[0]+ux*8*s,S[1]+uy*8*s],[S[0]+ux*16*s,S[1]+uy*16*s]],10*s,o.tie,sd+30),mkStroke([[S[0]+ux*20*s,S[1]+uy*20*s],[S[0]+ux*52*s,S[1]+uy*52*s]],13*s,o.tie,sd+31))}
 if(o.scarf){st.push(mkStroke([[S[0]-14*s,S[1]+2*s],[S[0]+2*s,S[1]+9*s],[S[0]+16*s,S[1]+2*s]],9*s,o.scarf,sd+32),mkStroke([[S[0]-6*s*f,S[1]+8*s],[S[0]-16*s*f,S[1]+40*s]],8*s,o.scarf,sd+33))}
 if(o.beard){const b=hu;st.push(mkStroke([[Hc[0]+f*r*.1-8*s,Hc[1]+r*.75],[Hc[0]+f*r*.6,Hc[1]+r*1.2],[Hc[0]+f*r*.95,Hc[1]+r*.75]],w*.9,INK,sd+34))}
 if(o.beret){st.push(mkStroke([[Hc[0]-r*.95,Hc[1]-r*.5],[Hc[0]-r*.5,Hc[1]-r*1.25],[Hc[0]+r*.7,Hc[1]-r*1.2],[Hc[0]+r*1.0,Hc[1]-r*.5]],w*1.2,INK,sd+35))}
 if(o.lag)lagCloth(st,_c0,o.lag,s,f,sd);   // loose ends trail the movement; o.lag is {tr,hd,sx,sy}
 // face: head tilt plus an optional extra look angle (so a bowed head can look down)
 const rot=(px,py)=>{const a=((P.head+(P.look||0))*f)*D2R,c=Math.cos(a),sn=Math.sin(a);return[Hc[0]+(px*c-py*sn)*r,Hc[1]+(px*sn+py*c)*r]};
 const e1=rot(.28*f,-.12),e2=rot(.68*f,-.12),m1=rot(.28*f,.42),m2=rot(.7*f,.42);
 const ey=P.eyes||'dot';
 J.dots=[];J.dr=Math.max(2.8,3.6*s);
 if(ey==='dot'||ey==='wide'){J.dots=[e1,e2];if(ey==='wide')J.dr*=1.7}
 else[.28,.68].forEach((ex,i)=>{const pts=ey==='happy'?[rot((ex-.12)*f,-.04),rot(ex*f,-.2),rot((ex+.12)*f,-.04)]:[rot((ex-.12)*f,-.13),rot(ex*f,-.05),rot((ex+.12)*f,-.13)];st.push(mkStroke(pts,w*.6,INK,sd+37+i,.3))});
 // blink: only the plain dot eye, and only figures at s>=.9; the dots become short strokes along the eye line, same weight as the mouth
 if(LIFE.blink&&ey==='dot'&&s>=.9&&blinkAt(NOW,sd)){const dx=e2[0]-e1[0],dy=e2[1]-e1[1],l=Math.hypot(dx,dy)||1,h=J.dr*1.15;
  J.blink={w:w*.7,L:[e1,e2].map(d=>[d[0]-dx/l*h,d[1]-dy/l*h,d[0]+dx/l*h,d[1]+dy/l*h])}}
 const BR={worry:[[.14,-.30,.40,-.44],[.56,-.44,.82,-.30]],angry:[[.14,-.45,.40,-.30],[.56,-.30,.82,-.45]],raised:[[.14,-.40,.40,-.46],[.56,-.46,.82,-.40]],quiz:[[.14,-.34,.40,-.34],[.56,-.52,.82,-.44]]}[P.brows];
 if(BR)BR.forEach((b,i)=>st.push(mkStroke([rot(b[0]*f,b[1]),rot(b[2]*f,b[3])],w*.6,INK,sd+39+i,.3)));
 if(P.tears)[.28,.68].forEach((ex,i)=>st.push(mkStroke([rot(ex*f,.0),rot((ex+.015)*f,.27)],w*.5,INK,sd+43+i,.2)));
 if(P.m==='O')st.push(circS(...rot(.5*f,.52),r*.15,sd+36,INK,w*.6,1.05,-1.9));
 else{
  const e=(LIFE.mouth&&o.talk&&(P.m==='o'||P.m==='f'))?mouthEnv(NOW):-1;   // only f and o animate; u, s, w, O stay as the pose says
  const mouth=e>=0?(e<.02?[m1,m2]:[m1,rot(.5*f,.42+.2*e),m2]):P.m==='o'?[m1,rot(.5*f,.62),m2]:P.m==='s'?[m1,rot(.5*f,.62),rot(.74*f,.34)]:P.m==='u'?[rot(.28*f,.55),rot(.5*f,.4),rot(.72*f,.55)]:P.m==='w'?[rot(.26*f,.52),rot(.38*f,.44),rot(.5*f,.54),rot(.62*f,.44),rot(.74*f,.52)]:[m1,m2];
  st.push(mkStroke(mouth,w*.7,INK,sd+36,.3))}
 // effect marks (opt-in), drawn last, anchored to the head, hips or feet
 (P.fx||'').split(' ').filter(Boolean).forEach((n,i)=>{
  const sk=(pts,ww,k)=>st.push(mkStroke(pts,ww||w*.7,INK,sd+130+i*8+(k||0),.4));
  if(n==='q'||n==='x'){const qx=Hc[0]+f*r*.95,qy=Hc[1]-r*1.75,u=r*.5,Q=(a,b)=>[qx+a*u,qy+b*u];
   if(n==='q')sk([Q(-.55,-.45),Q(-.4,-.95),Q(0,-1.2),Q(.45,-.95),Q(.4,-.45),Q(0,.05),Q(0,.45)]);else sk([Q(0,-1.2),Q(0,.35)]);
   sk([Q(0,.95),Q(0,1.0)],w*.9,1)}
  if(n==='sweat'){const qx=Hc[0]-f*r*1.25,qy=Hc[1]-r*.35,u=r*.35,Q=(a,b)=>[qx+a*u,qy+b*u];sk([Q(0,-1.1),Q(.55,0),Q(.4,.6),Q(0,.85),Q(-.4,.6),Q(-.55,0),Q(0,-1.1)],w*.6)}
  if(n==='speed')[[-5,70],[-45,45],[-85,60]].forEach((q,k)=>{const yy=hy+q[0]*s,sx=x-f*80*s;sk([[sx,yy],[sx-f*q[1]*s,yy]],w*.6,k)});
  if(n==='rise'){const yf=hy+maxDrop*s;[-26,0,26].forEach((dx,k)=>sk([[x+dx*s,yf+14*s],[x+dx*s,yf+(k===1?44:34)*s]],w*.6,k))}
  if(n==='spark'){[[-f*r*1.55,-r*.9,.32],[f*r*1.7,-r*1.15,.24],[-f*r*1.1,-r*1.95,.2]].forEach((q,k)=>sparkS(Hc[0]+q[0],Hc[1]+q[1],r*q[2],INK,w*.55).forEach(z=>st.push(z)))}
  if(n==='wave'){const hnd=ha[1]<=hb[1]?ha:hb;[[14,16],[28,24]].forEach((q,k)=>sk([[hnd[0]+f*q[0]*s,hnd[1]-q[1]*s],[hnd[0]+f*(q[0]+10+k*4)*s,hnd[1]],[hnd[0]+f*q[0]*s,hnd[1]+q[1]*s]],w*.6,k))}});
 return{g:mkGroup(st),J}}
function drawFig(F,p=1,col){ink(F.g,p);if(p>.96){const B=F.J.blink;if(B){ctx.save();ctx.strokeStyle=INK;ctx.lineWidth=B.w;ctx.lineCap='round';B.L.forEach(l=>{ctx.beginPath();ctx.moveTo(l[0],l[1]);ctx.lineTo(l[2],l[3]);ctx.stroke()});ctx.restore()}else{ctx.fillStyle=INK;F.J.dots.forEach(d=>{ctx.beginPath();ctx.arc(d[0],d[1],F.J.dr,0,6.3);ctx.fill()})}}}
