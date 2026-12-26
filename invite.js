{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],root=document.documentElement;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const hero=$('#hero'),cv=$('#cv'),g=cv.getContext('2d'),snd=$('#snd'),aud=$('#aud');
// ---- artwork
const JPG={sky:1},NAMES='sky far arch garden terrace pavilion dback dcrown dbed bride groom rugp lantern door bow band wingA wingB leaf p_crimson p_blush p_ivory p_pink s0 s1 s2 s3 s4 s5 j0 j1 j2 j3 j4 j5 j6 j7 j8'.split(' '),A={};
const load=k=>new Promise(r=>{const i=new Image();i.onload=()=>{A[k]=i;r()};i.onerror=()=>r();i.src='a/'+k+(JPG[k]?'.jpg':'.webp')});
const TAU=Math.PI*2,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),L=(a,b,t)=>a+(b-a)*t,P=(t,a,b)=>cl((t-a)/(b-a)),io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,sm=x=>x*x*(3-2*x);
const H=n=>{const s=Math.sin(n*127.1+11.7)*43758.5453;return s-Math.floor(s)},PK=['p_crimson','p_blush','p_ivory','p_pink'];
let c=g,u=.36,W=390,HH=800,ox=0,oy=0,Wd=1080,Hd=1920,dpr=1;
const im=(k,x,y,w,h)=>{const i=A[k];if(i)c.drawImage(i,x,y,w,h)};
const flipX=(k,x,y,w,h)=>{im(k,x,y,w,h);for(const m of Wd>1500?[-1,1]:[-1,1]){c.save();c.translate(m<0?2*x:2*(x+w),0);c.scale(-1,1);im(k,x,y,w,h);c.restore()}};
function size(){W=hero.clientWidth;HH=hero.clientHeight;dpr=Math.min(devicePixelRatio||1,W>900?1.5:2.4);u=Math.min(W/1080,HH/1760);Wd=W/u;Hd=HH/u;ox=(Wd-1080)/2;oy=Hd>1920?(Hd-1920)*.42:(Hd-1920)*.5;
 cv.width=Math.round(W*dpr);cv.height=Math.round(HH*dpr);root.style.setProperty('--u',u);root.style.setProperty('--oy',Math.max(0,oy)*u+'px');bg=null}
// ---- the garden world, a slow walk through the arch
const CF=.928,FY=1000;let bg=null,fgc=null,DY=130;
const OP=new Path2D('M 293.8 1445 L 293.8 976 C 293.8 806 390 670 540 637 C 690 670 786 806 786 976 L 786 1445 Z');
const T=(cam,D,dy,f)=>{const s=(D-CF)/(D-cam);c.save();c.translate(540,FY+dy);c.scale(s,s);c.translate(-540,-FY);f(s);c.restore()};
const sky=()=>im('sky',-ox-30,-oy-20,Wd+60,Hd+60);
const veil=a=>{if(a<=0)return;const q=c.createRadialGradient(540,540,40,540,540,600);q.addColorStop(0,`rgba(255,247,230,${.8*a})`);q.addColorStop(.6,`rgba(255,243,222,${.5*a})`);q.addColorStop(1,'rgba(255,240,214,0)');c.fillStyle=q;c.fillRect(-60,-60,1200,1300)};
const terrace=()=>{c.fillStyle='#fdf1e2';c.fillRect(-1500,1880,4100,900);flipX('terrace',-120,1100,1320,792);im('rugp',90,1500,900,315)};
const glow=(x,y,r,a)=>{const q=c.createRadialGradient(x,y,2,x,y,r);q.addColorStop(0,`rgba(255,214,120,${a})`);q.addColorStop(1,'rgba(255,200,100,0)');c.fillStyle=q;c.fillRect(x-r,y-r,2*r,2*r)};
let sway=1;
function people(t){const FL=1546,sc=.60,x=548-450*sc,y=FL-24-1078*sc;for(const[a,b,r,e]of[[548,FL-14,260,.5],[300,FL-2,215,.5],[812,FL-2,150,.5]]){const q=c.createRadialGradient(a,b,0,a,b,r);q.addColorStop(0,`rgba(74,26,20,${e})`);q.addColorStop(1,'rgba(74,26,20,0)');c.save();c.translate(0,b);c.scale(1,.08);c.translate(0,-b);c.fillStyle=q;c.fillRect(a-r,b-r,2*r,2*r);c.restore()}
 im('dback',x,y,900*sc,1130*sc);for(let i=0;i<9;i++){const I=A['j'+i];if(!I)continue;c.save();c.translate(x+(382+i*17)*sc,y+165*sc);c.rotate((Math.sin(t*1.25+i*.5)*.0075+Math.sin(t*.7+i)*.003)*sway);c.drawImage(I,-12,0,24,I.height*sc);c.restore()}im('dcrown',x,y,540,240);
 const bh=572,bw=bh*1000/1490,gh=580,gw=gh*1100/2246;c.save();c.translate(0,FL+3);c.scale(1,1+Math.sin(t*1.6)*.002);im('bride',92,-bh,bw,bh);c.restore();c.save();c.translate(0,FL+2);c.scale(1,1+Math.sin(t*1.6+1.4)*.002);im('groom',690,-gh,gw,gh);c.restore();im('dbed',x-36,FL-136,612,145);
 for(const m of[-1,1]){const lx=540+m*318,ly=1748;glow(lx,ly-52,170,.44+.10*Math.sin(t*9+m)+.05*Math.sin(t*23+m));im('lantern',lx-56,ly-190,112,200)}}
const pav=cam=>{flipX('pavilion',-60,-14,1200,1950);if(cam<CF-.0008||Hd>1900)for(const y0 of[-14,1936]){c.save();c.translate(0,2*y0);c.scale(1,-1);flipX('pavilion',-60,-14,1200,1950);c.restore()}};
function door(o){ // two carved leaves, hinged left and right
 const x0=329,w=211,y0=772,h=656;c.save();c.clip(OP);
 if(o<.999){c.save();c.translate(0,-o*190);c.fillStyle='#14503c';c.fillRect(280,600,520,180);c.translate(540,776);for(let i=0;i<19;i++){c.save();c.rotate(-Math.PI/2+i/18*Math.PI);c.fillStyle=i%2?'#d9a850':'#9c1230';c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-13,-50,-12,-100,0,-140);c.bezierCurveTo(12,-100,13,-50,0,0);c.fill();c.restore()}c.fillStyle='#fbeedd';c.beginPath();c.arc(0,0,30,Math.PI,TAU);c.fill();c.fillStyle='#d9a850';c.fillRect(-270,-5,540,10);c.restore()}
 const th=o*1.50,co=Math.cos(th),si=Math.sin(th),I=A.door;if(I&&co>.02){const n=o>0?22:1;for(const m of[0,1]){c.save();if(m){c.translate(1080,0);c.scale(-1,1)}for(let i=0;i<n;i++){const f=i/n,z=1+si*.30*(f+.5/n),X=x0+w*f*co*(1+si*.18*f),X2=x0+w*(f+1/n)*co*(1+si*.18*(f+1/n)),yy=1100+(y0-1100)*z;c.drawImage(I,f*I.width,0,I.width/n,I.height,X,yy,X2-X+.8,h*z)}if(o>0){c.fillStyle=`rgba(4,20,14,${.5*si})`;c.fillRect(x0,y0-150,w*co*1.2,h+320)}c.restore()}}c.restore()}
function world(t,cam,o){const dy=o.dy,so=1/(1-cam),portal=so<4.6;
 sky();if(portal)T(cam,5,dy,()=>{flipX('far',-210,470,1500,900);c.fillStyle='#86a062';c.fillRect(-2200,1366,5500,900)});
 if(!(o.door<=0)){c.save();if(portal){c.translate(540,FY+dy);c.scale(so,so);c.translate(-540,-FY);c.clip(OP);c.translate(540,FY);c.scale(1/so,1/so);c.translate(-540,-FY-dy);sky()}
 T(cam,5,dy,()=>flipX('far',-210,520,1500,900));veil(o.veil);T(cam,2.7,dy,terrace);T(cam,2.6,dy,()=>people(t));T(cam,2.4,dy,()=>pav(cam));c.restore()}
 if(cam<.80){c.save();c.translate(540,FY+dy);c.scale(so,so);c.translate(-540,-FY);const q=o.part;
  if(q<1&&o.door>0){c.save();c.clip(OP);for(let i=0;i<17;i++){const sd=i<8.5?-1:1,I=A['s'+(i*5%6)],x=326+i*26.7,tx=sd<0?300+i*3:780-(16-i)*3;if(!I)continue;c.save();c.translate(L(x,tx,io(q)),660);c.rotate(Math.sin(t*1.1+i*.6)*.012+sd*Math.sin(q*3.14)*.10);c.drawImage(I,-19,0,38,760);c.restore()}c.restore()}
  if(o.door<1)door(o.door);im('arch',30,330,1020,1088);c.restore();
  if(cam<.66){const s2=.93/(.93-Math.min(cam,.80));c.save();c.translate(540,FY+dy);c.scale(s2,s2);c.translate(-540,-FY);flipX('garden',-210,1290,1500,1000);c.restore()}}}
function ribbon(t,q){ // q: seconds since the tap, <0 = still tied
 const y=1010+DY,fall=Math.max(0,q-.55),d=fall*fall*1500,b=q<0?1+Math.sin(t*2)*.012:1,un=q<0?0:cl(q/.55);
 for(const m of[-1,1]){c.save();const sl=Math.max(0,q-.35);c.translate(540+m*(sl*sl*300),y+sl*sl*900);c.rotate(m*sl*.9);c.scale(m,1);c.globalAlpha=cl(1.5-sl*.9);im('band',0,-19,226,40);c.restore()}
 c.save();c.translate(540+Math.sin(fall*5)*50,y+d+un*16);c.rotate(Math.sin(fall*4)*.55+(q<0?Math.sin(t*1.4)*.018:0));const lo=1-.42*io(un);c.scale(b*lo,b*(1+.10*io(un)));c.globalAlpha=cl(2.4-q*1.0);im('bow',-128,-86,256,293);c.restore();c.globalAlpha=1}
const cen=(k,x,y,s,r,a,sy)=>{const i=A[k];if(!i||a<=0||s<=0)return;c.save();c.translate(x,y);c.rotate(r);c.scale(1,sy);c.globalAlpha=a;const h=s*i.height/i.width;c.drawImage(i,-s/2,-h/2,s,h);c.restore()};
const bursts=[];const burst=(x,y,n,R)=>{if(!calm)bursts.push({t:now(),x,y,n,R,k:Math.random()*99})};
function air(t,n){for(let i=0;i<n;i++){const v=.05+H(i)*.05,y=((t*v+H(i+50))%1.15)*(Hd+250)-oy-150,x=H(i+90)*(Wd+160)-ox-80+Math.sin(t*(.5+H(i+7)*.6)+i)*70;if(y<900&&Math.abs(x-540)<430)continue;cen(PK[i%4],x,y,16+H(i+21)*24,t*(.5+H(i+5))+i,.95,.25+.75*Math.abs(Math.cos(t*(1.4+H(i+3)*1.6)+i*2)))}
 for(let b=bursts.length;b--;){const B=bursts[b],d=t-B.t;if(d>2.8){bursts.splice(b,1);continue}for(let i=0;i<B.n;i++){const a=H(i+B.k)*TAU,v=.3+H(i+31)*.9,e=1-Math.exp(-d*2.6);cen(PK[i%4],B.x+Math.cos(a)*B.R*v*e,B.y+Math.sin(a)*B.R*v*e*.8+d*d*110,18+H(i+9)*28,a+d*3*(H(i)-.5),cl(1.6-d*.6),.3+.7*Math.abs(Math.cos(d*4+i)))}}}
function fly(t,k,x,y,s,r){const f=.25+.75*Math.abs(Math.sin(t*9)),i=A[k];if(!i)return;c.save();c.translate(x,y);c.rotate(r);for(const m of[-1,1]){c.save();c.scale(m*f,1);c.drawImage(i,0,-s*.69,s,s*1.25);c.restore()}c.fillStyle='#2a1410';c.beginPath();c.ellipse(0,s*.06,s*.045,s*.3,0,0,TAU);c.fill();c.restore()}
const now=()=>performance.now()/1000;let tap=null,done=false,seen=true,named=false;
function base(ctx){c=ctx;c.setTransform(dpr*u,0,0,dpr*u,dpr*u*ox,dpr*u*oy)}
function cache(){ // once the walk ends only the living parts are redrawn
 const mk=()=>{const k=document.createElement('canvas');k.width=cv.width;k.height=cv.height;return k};bg=mk();fgc=mk();base(bg.getContext('2d'));sky();T(CF,5,0,()=>flipX('far',-210,520,1500,900));veil(1);terrace();base(fgc.getContext('2d'));pav(CF);base(g)}
function frame(){const t=now(),q=tap===null?-1:t-tap;base(g);
 if(done){if(!bg)cache();g.setTransform(1,0,0,1,0,0);g.drawImage(bg,0,0);base(g);people(t);g.setTransform(1,0,0,1,0,0);g.drawImage(fgc,0,0);base(g);fly(t,'wingB',560+Math.sin(t*.5)*190,860+Math.cos(t*.8)*50,34,Math.sin(t)*.4);air(t,12)}
 else{const e=P(q,3.0,7.4),z=Math.exp(Math.log(13.889)*sm(e)),cam=Math.min(CF,1-1/z),dy=DY*(1-sm(P(q,2.8,5.4)));
  world(t,cam,{dy,door:q<0?0:io(P(q,1.15,3.0)),part:P(q,2.3,4.4),veil:P(q,5.8,7.2)});if(q<2.6)ribbon(t,q);
  if(q<4)fly(t,'wingA',300+Math.sin(t*.6)*230,760+Math.cos(t*.9)*70+DY,42,.3+Math.sin(t)*.3);air(t,18);
  if(q>6.7&&!named){named=true;hero.classList.add('in');root.classList.remove('shut')}
  if(e>=1)done=true}}
let raf=0;function loop(){raf=0;if(!seen||document.hidden)return;frame();if(!calm)raf=requestAnimationFrame(loop)}
const wake=()=>{if(!raf)raf=requestAnimationFrame(loop)};
// ---- opening
let fid=0;const fade=(to,ms)=>{const a=aud.volume,s=performance.now(),id=++fid;const f=()=>{if(id!==fid)return;const k=cl((performance.now()-s)/ms);aud.volume=L(a,to,k);if(k<1)setTimeout(f,50)};f()};
const play=()=>{const p=aud.play();if(p)p.then(()=>{snd.classList.remove('mute');snd.setAttribute('aria-label','Turn music off')}).catch(()=>{snd.classList.add('mute');snd.setAttribute('aria-label','Turn music on')})};
function open(){if(tap!==null||!root.classList.contains('ready'))return;tap=now();root.classList.add('opened');try{aud.volume=.05;play();fade(.7,2500)}catch(e){}burst(540,1010+DY,40,420);
 if(calm){done=true;named=true;hero.classList.add('in');root.classList.remove('shut')}wake()}
$('#tie').onclick=open;cv.onclick=open;
snd.onclick=()=>{if(aud.paused){aud.volume=.7;play()}else{aud.pause();snd.classList.add('mute');snd.setAttribute('aria-label','Turn music on')}};
document.addEventListener('visibilitychange',()=>{if(document.hidden){snd.dataset.was=aud.paused?'':'1';aud.pause()}else{if(snd.dataset.was)play();wake()}});
// the song never stops by itself: anything but the guest's own tap on the speaker is picked up again
aud.addEventListener('pause',()=>setTimeout(()=>{if(aud.paused&&!document.hidden&&tap!==null&&!snd.classList.contains('mute'))play()},350));
// ---- three vows
let said=0;$$('#vow button').forEach((b,i)=>b.onclick=()=>{if(b.classList.contains('said'))return;b.classList.add('said');b.setAttribute('aria-label','Qubool hai');said++;const r=b.getBoundingClientRect(),h=hero.getBoundingClientRect();burst((r.left+r.width/2-h.left)/u-ox,(r.top+r.height/2-h.top)/u-oy,18,240);
 if(said==3){setTimeout(()=>{burst(540,940,70,680);sway=5;setTimeout(()=>sway=1,2600)},450);$('#vowt').textContent='Qubool hai, qubool hai, qubool hai'}});
// ---- royal scroll
const roll=$('.roll'),paper=$('.paper'),inn=$('.inn');let rolled=false;
const fitRoll=()=>{const h=inn.offsetHeight;roll.style.minHeight=h+roll.offsetWidth*.10+'px';if(rolled)paper.style.height=h+'px'};
// ---- appear on scroll
const see=(els,f,o)=>{if(!('IntersectionObserver'in window)){els.forEach(f);return}const w=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){w.unobserve(e.target);f(e.target)}}),o);els.forEach(e=>w.observe(e))};
see($$('.rv'),e=>e.classList.add('on'),{threshold:.2});
see([roll],()=>{setTimeout(()=>{rolled=true;roll.classList.add('open');fitRoll()},250)},{rootMargin:'0px 0px -38% 0px'});
see([$('#v3')],e=>e.classList.add('lit'),{threshold:.35});
new IntersectionObserver(es=>{seen=es[0].isIntersecting;if(seen)wake()}).observe(hero);
// ---- qawwali night: tap the daf, the lamps light and the mehfil plays
const qs=$('#qs'),mh=$('#mh'),qp=$('#qplay'),dys=$$('#dys button'),BT=.75,B0=.30,q9={on:false,near:false,k:0,ck:0,last:0,beat:-1,raf:0,arm:-9,clap:-9,hit:-9,lit:0,taps:0,slow:null};// the song runs at 80 beats a minute
const PWR=/* one shader bends the painting softly around each joint */`precision highp float;varying vec2 v;uniform sampler2D t,m;uniform float a[9];const vec2 S=vec2(1814.,1150.);
vec2 R(vec2 p,vec2 c,float r){vec2 d=p-c;float s=sin(-r),o=cos(r);return vec2(d.x*o-d.y*s,d.x*s+d.y*o)-d;}
void main(){vec2 p=v*S;vec2 q=vec2(v.x,clamp(v.y,.004,.996)/3.);vec3 A=texture2D(m,q).rgb,B=texture2D(m,q+vec2(0.,1./3.)).rgb,C=texture2D(m,q+vec2(0.,2./3.)).rgb;
vec2 d=A.r*R(p,vec2(1085.,450.),a[0])+A.g*R(p,vec2(1350.,262.),a[1])+A.b*R(p,vec2(880.,412.),a[2])+B.r*vec2(-a[3],a[3])+B.g*R(p,vec2(185.,745.),a[4])+B.b*R(p,vec2(342.,520.),a[5])+C.r*R(p,vec2(1512.,540.),a[6])-C.g*vec2(a[7],-a[7]*.25)+C.b*vec2(a[8],a[8]*.35);
gl_FragColor=texture2D(t,(p+d)/S);}`;
let G9=null;function gl9(){const cv=$('#qc'),x=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false});if(!x)return;const get=u=>new Promise((r,e)=>{const i=new Image();i.onload=()=>r(i);i.onerror=e;i.src=u});
 Promise.all([get('a/qawwals.webp'),get('a/qmove.png')]).then(([t,m])=>{const sh=(k,s)=>{const o=x.createShader(k);x.shaderSource(o,s);x.compileShader(o);x.attachShader(pr,o)},pr=x.createProgram();sh(x.VERTEX_SHADER,'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}');sh(x.FRAGMENT_SHADER,PWR);x.linkProgram(pr);if(!x.getProgramParameter(pr,x.LINK_STATUS))return;x.useProgram(pr);
  x.bindBuffer(x.ARRAY_BUFFER,x.createBuffer());x.bufferData(x.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),x.STATIC_DRAW);const lp=x.getAttribLocation(pr,'p');x.enableVertexAttribArray(lp);x.vertexAttribPointer(lp,2,x.FLOAT,false,0,0);
  [t,m].forEach((im,i)=>{x.activeTexture(x.TEXTURE0+i);x.bindTexture(x.TEXTURE_2D,x.createTexture());x.pixelStorei(x.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!i);x.texImage2D(x.TEXTURE_2D,0,x.RGBA,x.RGBA,x.UNSIGNED_BYTE,im);for(const[a,b]of[[x.TEXTURE_WRAP_S,x.CLAMP_TO_EDGE],[x.TEXTURE_WRAP_T,x.CLAMP_TO_EDGE],[x.TEXTURE_MIN_FILTER,x.LINEAR],[x.TEXTURE_MAG_FILTER,x.LINEAR]])x.texParameteri(x.TEXTURE_2D,a,b)});
  x.uniform1i(x.getUniformLocation(pr,'t'),0);x.uniform1i(x.getUniformLocation(pr,'m'),1);const ua=x.getUniformLocation(pr,'a[0]')||x.getUniformLocation(pr,'a');G9=v=>{x.viewport(0,0,cv.width,cv.height);x.uniform1fv(ua,v);x.drawArrays(x.TRIANGLE_STRIP,0,4)};G9(new Float32Array(9));qs.classList.add('gl3');qwake();
  cv.addEventListener('webglcontextlost',()=>{G9=null;qs.classList.remove('gl3')})}).catch(()=>{})}
const pose=(B,k,t)=>{const s=Math.sin,PI=Math.PI,D=PI/180,e=(x,c)=>x<0||x>c?0:s(PI*x/c)**.6,f=B-Math.floor(B),th=t-q9.hit,tc=t-q9.clap,ta=t-q9.arm,lift=th<.16?0:th<.5?s((th-.16)/.34*PI)*.7:f<.12?0:s(Math.min(1,(f-.12)/.88)*PI),dn=Math.max(Math.exp(-f*5),th<1?Math.exp(-th*6):0),c=((B+1)%2+2)%2,cd=Math.min(c,2-c),fast=tc<1.25?Math.abs(s(tc*PI*3.2))**5:0,cl9=Math.max(Math.exp(-cd*cd/.035),fast),A=e(ta,2.6),mx=(a,b)=>a+(b-a)*A;
 const v=[mx(3.4*s(B*PI/8)+1.1*s(B*PI/2),-4.9),mx(7*s(B*PI/4+.6),8*s(ta*9)),mx(2.6*s(B*PI/4),-3)+.9*dn,0,0,2.0*s(B*PI/2)+1.7*dn,-2.6*s(B*PI/4+.4)-1.2*dn].map(x=>x*k*D);
 const w=q9.slow||v.slice();for(const i of[0,1,2,5,6])w[i]+=(v[i]-w[i])*.3;q9.slow=w; // keeps the pose soft when the song comes round again
 return[w[0],w[1],w[2],k*(3+4*dn),k*D*(-8.5*lift),w[5],w[6],k*(26*cl9-7),k*(20*cl9-7)]};
const petal9=(n,X,Y,sp)=>{if(calm)return;const b=qs.getBoundingClientRect();for(let i=0;i<n&&qs.querySelectorAll('.pq').length<70;i++){const p=new Image(),z=12+Math.random()*16,a=Math.random()*TAU,v=sp*(.35+Math.random()*.75),x=X*b.width,y=Y*b.height,dx=Math.cos(a)*v,dy=Math.sin(a)*v*.7-sp*.35;p.src='a/'+PK[i%4]+'.webp';p.alt='';p.className='pq';p.style.width=z+'px';qs.append(p);const r=Math.random()*360,T9=(q,w,o)=>({transform:`translate(${x+dx*q}px,${y+w}px) rotate(${r+q*420}deg) scaleY(${.35+Math.abs(Math.cos(q*7+r))*.65})`,opacity:o});p.animate([T9(0,0,1),T9(.55,dy,1),T9(.85,dy+b.height*.22,1),T9(1,dy+b.height*.55,0)],{duration:1900+Math.random()*1300,easing:'cubic-bezier(.15,.6,.5,1)'}).onfinish=()=>p.remove()}};
const ring9=()=>{if(calm)return;const r=document.createElement('span');r.className='rip';mh.append(r);r.animate([{transform:'scale(.8)',opacity:.9},{transform:'scale(3.1)',opacity:0}],{duration:1100,easing:'ease-out'}).onfinish=()=>r.remove()};
// ---- praise in gold, as a mehfil answers its singers
let wn=0;const wah=(X,Y)=>{const b=qs.getBoundingClientRect(),i=wn++%3,w=Math.min(b.width,860)*[.27,.40,.34][i],e=document.createElementNS('http://www.w3.org/2000/svg','svg'),u=document.createElementNS('http://www.w3.org/2000/svg','use'),vb=$('#wah'+i).getAttribute('viewBox').split(' ');u.setAttribute('href','#wah'+i);e.append(u);e.setAttribute('class','wah');e.setAttribute('aria-hidden','true');e.style.width=w+'px';e.style.height=w*vb[3]/vb[2]+'px';e.style.left=cl(X*b.width-w/2,8,b.width-w-8)+'px';e.style.top=Y*b.height+'px';qs.append(e);
 e.animate([{transform:'translateY(24px) scale(.4)',opacity:0},{transform:'translateY(-6px) scale(1.08)',opacity:1,offset:.18},{transform:'translateY(-14px) scale(1)',opacity:1,offset:.7},{transform:'translateY(-46px) scale(1)',opacity:0}],{duration:calm?2600:2100,easing:'ease-out'}).onfinish=()=>e.remove()};
// ---- fireworks above the fort
const fk=[],fc=$('#qf');let fx=null;const FC=['#ffd98a','#ff5f7f','#fff3cf','#8fe0b4','#ffb24a'];
const rocket=(X,Y,d)=>{if(!calm)fk.push({t:-d,X,Y,c:FC[Math.random()*5|0],c2:FC[Math.random()*5|0],s:Math.random()*99,n:46})};
function sparks(dt){const D9=Math.min(devicePixelRatio||1,2),w=fc.offsetWidth,h=fc.offsetHeight;if(!fx)fx=fc.getContext('2d');if(fc.width!==Math.round(w*D9)||fc.height!==Math.round(h*D9)){fc.width=Math.round(w*D9);fc.height=Math.round(h*D9)}
 fx.setTransform(D9,0,0,D9,0,0);fx.clearRect(0,0,w,h);if(!fk.length)return;fx.globalCompositeOperation='lighter';const R=Math.min(w,900);
 for(let i=fk.length;i--;){const f=fk[i];f.t+=dt;if(f.t<0)continue;const x=f.X*w,y=f.Y*h,up=.7;if(f.t<up){const k=1-(1-f.t/up)**2;fx.strokeStyle='#ffdf9a';fx.lineWidth=2.2;fx.globalAlpha=.9;fx.beginPath();fx.moveTo(x,L(h,y,k));fx.lineTo(x,L(h,y,Math.max(0,k-.09)));fx.stroke();continue}
  const q=f.t-up;if(q>2.1){fk.splice(i,1);continue}const e=1-Math.exp(-q*3.2);if(q<.18){const z=fx.createRadialGradient(x,y,0,x,y,R*.16);z.addColorStop(0,'#fff6d8');z.addColorStop(1,'rgba(255,200,110,0)');fx.globalAlpha=1-q/.18;fx.fillStyle=z;fx.fillRect(x-R*.16,y-R*.16,R*.32,R*.32)}
  for(let p=0;p<f.n;p++){const a=p/f.n*TAU*2+H(p+f.s)*.2,v=(p<f.n/2?.19:.115)*(.86+H(p+f.s+9)*.26)*R,px=x+Math.cos(a)*v*e,py=y+Math.sin(a)*v*e+q*q*R*.022,e0=1-Math.exp(-Math.max(0,q-.07)*3.2);fx.globalAlpha=cl(1.5-q*.75)*(q>1&&(p+(q*22|0))%3==0?.25:1);fx.strokeStyle=p<f.n/2?f.c:f.c2;fx.lineWidth=2;fx.lineCap='round';fx.beginPath();fx.moveTo(x+Math.cos(a)*v*e0,y+Math.sin(a)*v*e0+q*q*R*.020);fx.lineTo(px,py);fx.stroke()}}
 fx.globalAlpha=1;fx.globalCompositeOperation='source-over'}
const show=()=>{const n=innerWidth>800?9:7;for(let i=0;i<n;i++)rocket(.12+.76*((i*.618)%1),.10+H(i+wn)*.34,i*.33);petal9(44,.5,.1,300)};
const glow9=$('.qs .gl');
function q9f(ts){q9.raf=0;if(!q9.near||document.hidden)return;const dt=Math.min(.05,(ts-q9.last)/1000||0);q9.last=ts;q9.k+=((q9.on?1:0)-q9.k)*Math.min(1,dt*3);
 if(!aud.paused&&aud.readyState>2){const e=aud.currentTime-B0-(q9.ck+dt);q9.ck=Math.abs(e)>.25?aud.currentTime-B0:q9.ck+dt+e*.12}else q9.ck+=dt;
 const B=q9.ck/BT,n=Math.floor(B);if(q9.on){if(n!==q9.beat){q9.beat=n;if(n%2===0)ring9();if(n%4===0)petal9(5,.1+Math.random()*.8,.05,60)}glow9.style.opacity=.78+.22*Math.exp(-(B-n)*4)}
 if(G9)G9(new Float32Array(pose(B,q9.on?q9.k:Math.max(q9.k,.16),ts/1000)));sparks(dt);q9.raf=requestAnimationFrame(q9f)}
const qwake=()=>{if(!q9.raf&&!calm)q9.raf=requestAnimationFrame(q9f)},T0=()=>performance.now()/1000,say9=t=>{$('#qsay').textContent=t};
const dum=()=>{if(snd.classList.contains('mute'))return;hit9=hit9||new Audio('a/daf.mp3');const h=hit9.cloneNode();h.volume=.7;h.play().catch(()=>{})};let hit9=null;
q9.start=()=>{if(q9.on)return;q9.on=true;q9.beat=-1;qs.classList.add('on');ring9();petal9(34,.24,.62,260);$('#daf').setAttribute('aria-label','Play the daf along');qp.textContent='Shower rose petals';if(!aud.paused)fade(.95,900);qwake()};
const lamp=b=>{if(b){if(b.classList.contains('lit9'))return;b.classList.add('lit9');q9.lit++;b.setAttribute('aria-label','Lamp is lit')}
 if(q9.lit<7)say9(q9.lit?['','One lamp is lit','Two lamps are lit','Three lamps are lit','Four lamps are lit','Five lamps are lit','Just one more lamp'][q9.lit]:'Tap the daf and light the seven lamps');else if(b){say9('Mehfil Mubarak!');show();wah(.5,.02)}};
const next=()=>lamp(dys.find(b=>!b.classList.contains('lit9')));
const beat9=()=>{q9.start();q9.hit=T0();dum();ring9();petal9(8,.22,.62,190);next();if(q9.lit>6&&++q9.taps%8===0)show()};
$('#daf').onclick=e=>{e.stopPropagation();beat9()};
mh.onclick=e=>{const b=mh.getBoundingClientRect(),x=(e.clientX-b.left)/b.width;q9.start();if(x<.30){q9.hit=T0();ring9();wah(.2,.24)}else if(x<.72){q9.arm=T0();wah(.46,.06);petal9(16,.47,.34,260)}else{q9.clap=T0();wah(.82,.26);petal9(10,.84,.62,200)}};
dys.forEach(b=>b.onclick=()=>{q9.start();lamp(b);const r=b.getBoundingClientRect(),h=qs.getBoundingClientRect();petal9(5,(r.left+r.width/2-h.left)/h.width,(r.top-h.top)/h.height,90)});
qp.onclick=()=>{if(!q9.on){beat9();return}petal9(22,.15,.02,240);petal9(22,.85,.02,240);q9.clap=T0();if(++q9.pt%2)wah(.5,.12)};q9.pt=0;
$$('.qs .ln2').forEach((l,i)=>l.onclick=()=>{q9.start();petal9(10,i?.93:.07,.86,170);rocket(i?.8:.2,.2,0)});
addEventListener('scroll',()=>{if(!q9.near||calm)return;const r=qs.getBoundingClientRect();qs.style.setProperty('--py',(cl((r.top+r.height/2)/innerHeight,0,1)-.5)*-26+'px')},{passive:true});
if('IntersectionObserver'in window)new IntersectionObserver(es=>{q9.near=es[0].isIntersecting;if(q9.near){if(!q9.got){q9.got=1;if(!calm)gl9()}qwake()}},{rootMargin:'300px 0px'}).observe(qs);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)qwake()});
function qsky(){fc.style.height=Math.max(300,qs.offsetTop+qs.offsetHeight*.62)+'px';const s=$('#qst'),d=Math.min(devicePixelRatio||1,2),x=s.getContext('2d');s.width=s.offsetWidth*d;s.height=s.offsetHeight*d;for(let i=0;i<120;i++){x.fillStyle=`rgba(255,243,214,${.2+H(i+31)*.6})`;x.beginPath();x.arc(H(i+800)*s.width,H(i+900)*s.height,(.5+H(i+13)*1.1)*d,0,TAU);x.fill()}}
// ---- countdown to 5 Feb 2027, 6 pm in Pakistan
const when=Date.UTC(2027,1,5,13,0,0),two=n=>String(n).padStart(2,'0');
const tick=()=>{let s=Math.max(0,Math.floor((when-Date.now())/1000));$('#cd').textContent=Math.floor(s/86400);$('#ch').textContent=two(Math.floor(s/3600)%24);$('#cm').textContent=two(Math.floor(s/60)%60);$('#cs').textContent=two(s%60);if(!s)$('#cdt').textContent='The day is here, Alhamdulillah'};tick();setInterval(tick,1000);
// ---- venue: tilt, stars, string lights
const v3=$('#v3'),car=$('#car'),road=$('#road');let drag=0;
const onScroll=()=>{const h=innerHeight,r=v3.getBoundingClientRect(),p=cl((r.top+r.height/2)/h,-.2,1.2);v3.style.setProperty('--ry',(calm?0:(p-.5)*22+drag)+'deg');const q=road.getBoundingClientRect(),k=cl((h-q.top)/(h+q.height*.4));car.style.transform=`translateX(${L(-car.offsetWidth*1.05,road.offsetWidth*.5-car.offsetWidth*.5,calm?1:io(cl(k*1.25)))}px)`};
addEventListener('scroll',onScroll,{passive:true});v3.addEventListener('pointermove',e=>{const r=v3.getBoundingClientRect();drag=((e.clientX-r.left)/r.width-.5)*14;onScroll()});v3.addEventListener('pointerleave',()=>{drag=0;onScroll()});
function lights(){const s=$('#stars'),l=$('#lights'),d=Math.min(devicePixelRatio||1,2);for(const k of[s,l]){k.width=k.offsetWidth*d;k.height=k.offsetHeight*d}let x=s.getContext('2d');for(let i=0;i<110;i++){x.fillStyle=`rgba(255,240,214,${.25+H(i)*.65})`;x.beginPath();x.arc(H(i+600)*s.width,H(i+700)*s.height,(.6+H(i+3)*1.1)*d,0,TAU);x.fill()}
 x=l.getContext('2d');const w=l.width,n=Math.max(2,Math.round(l.offsetWidth/260));for(let r=0;r<2;r++){const y=u=>(r?18:6)*d+Math.abs(Math.sin(u*Math.PI*(n+r*.5)))*(r?56:78)*d;x.strokeStyle='rgba(255,220,160,.4)';x.lineWidth=1.4*d;x.beginPath();for(let i=0;i<=160;i++)x.lineTo(i/160*w,y(i/160));x.stroke();const m=n*7;for(let i=0;i<=m;i++){const X=i/m*w,Y=y(i/m)+4*d,q=x.createRadialGradient(X,Y,0,X,Y,11*d);q.addColorStop(0,'#fff4c8');q.addColorStop(.25,'rgba(255,206,110,.75)');q.addColorStop(1,'rgba(255,190,90,0)');x.fillStyle=q;x.fillRect(X-11*d,Y-11*d,22*d,22*d)}}}
// ---- copy, replay
$('#copy').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText('+923009686495');b.textContent='Number copied'}catch(x){b.textContent='0300 9686495'}setTimeout(()=>b.textContent='Copy number',2200)};
$('#again').onclick=()=>{scrollTo({top:0,behavior:calm?'auto':'smooth'});setTimeout(()=>{tap=null;done=named=false;said=0;hero.classList.remove('in');root.classList.remove('opened');root.classList.add('shut');$$('#vow button').forEach(b=>b.classList.remove('said'));$('#vowt').textContent='Tap the three roses';scrollTo(0,0);wake()},calm?0:1100)};
if(!calm)for(let i=0;i<9;i++){const p=new Image();p.src='a/'+PK[i%4]+'.webp';p.alt='';p.className='pt';p.style.cssText=`left:${H(i)*100}%;--x:${(H(i+5)-.5)*180}px;--r:${H(i+9)*900}deg;animation-duration:${9+H(i+2)*8}s;animation-delay:${-H(i+4)*14}s`;$('#end').append(p)}
// ---- start
let rw=0;addEventListener('resize',()=>{if(innerWidth!==rw||Math.abs(hero.clientHeight-HH)>90){rw=innerWidth;size();lights();qsky();fitRoll();onScroll();wake();if(calm)frame()}});
rw=innerWidth;size();lights();qsky();onScroll();
load('sky').then(()=>{});Promise.all(NAMES.map(k=>load(k).then(()=>{if('sky far arch garden door bow band'.includes(k)&&!raf)wake()}))).then(ready);const slow=setTimeout(ready,15000);function ready(){clearTimeout(slow);if(root.classList.contains('ready'))return bg=null;root.classList.add('ready');$('#hint').textContent='Tap the ribbon to open';bg=null;wake()}
(document.fonts?document.fonts.ready:Promise.resolve()).then(()=>{fitRoll();lights()});
}
