document.documentElement.classList.add('js');
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
/* Vết mực đối xứng: mỗi bài có một "seed" nên luôn ra cùng một hình */
const PAL={indigo:'52,50,168',rose:'224,53,111',sun:'247,168,27',sea:'18,165,148'};
function rng(a){return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function make(seed,cols){const r=rng(seed),B=[],D=[];
 cols.forEach((c,i)=>{for(let k=0;k<4;k++)B.push({c,x:.015+(k%2?.2:0)+r()*.15,y:.16+.68*(i+.5+(r()-.5)*1.7)/cols.length,r:.055+r()*.085,h:Array.from({length:8},(_,j)=>[j+2,(r()*.34)/(1+j*.32),r()*6.28,(r()-.5)*.5])});
 for(let k=0;k<16;k++)D.push({c,x:.04+r()*.42,y:.08+r()*.84,r:.0015+r()*r()*.012})});return{B,D}}
function paint(cv,s,t,mx){const d=Math.min(devicePixelRatio||1,1.75),w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;
 if(cv.width!==(w*d|0)||cv.height!==(h*d|0)){cv.width=w*d|0;cv.height=h*d|0}
 const g=cv.getContext('2d'),u=cv.dataset.live!==undefined?Math.min(Math.max(w*.6,360),h*1.15):Math.min(w*.95,h*1.04),cx=w*(+cv.dataset.cx||.5);g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);g.globalCompositeOperation='multiply';
 for(const m of[1,-1]){g.setTransform(d*m,0,0,d,cx*d,(h/2-u*.4)*d);
  for(const b of s.B)for(let l=0;l<4;l++){g.fillStyle=`rgba(${PAL[b.c]},.15)`;g.beginPath();const R=b.r*u*(.72+l*.14)*(1+mx*.12);
   for(let i=0;i<=84;i++){const a=i/84*6.2832;let q=1;for(const[k,A,p,v]of b.h)q+=A*Math.sin(k*a+p+t*v+l*.16);const X=b.x*u+Math.cos(a)*R*q,Y=b.y*u*.8+Math.sin(a)*R*q*1.12;i?g.lineTo(X,Y):g.moveTo(X,Y)}g.fill();if(l==3){g.strokeStyle=`rgba(${PAL[b.c]},.35)`;g.lineWidth=1.2;g.stroke()}}
  for(const b of s.D){g.fillStyle=`rgba(${PAL[b.c]},.75)`;g.beginPath();g.arc(b.x*u,b.y*u*.8,b.r*u,0,7);g.fill()}}
 g.setTransform(1,0,0,1,0,0)}
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
$$('canvas[data-seed]').forEach(cv=>{let s=make(+cv.dataset.seed,cv.dataset.c.split(',')),m=0,tm=0;
 const draw=t=>paint(cv,s,t,m);draw(0);new ResizeObserver(()=>draw(0)).observe(cv);
 if(cv.dataset.live!==undefined){let on=true;new IntersectionObserver(e=>on=e[0].isIntersecting).observe(cv);
  addEventListener('pointermove',e=>tm=1-2*Math.abs(e.clientX/innerWidth-.5));
  const fresh=()=>{s=make(Math.random()*1e9|0,cv.dataset.c.split(','));if(still)draw(0)};cv.onclick=fresh;const b=document.querySelector('[data-fresh]');if(b)b.onclick=fresh;
  let last=0;const loop=n=>{if(on&&!document.hidden&&n-last>30){last=n;m+=(tm-m)*.05;draw(n/1000)}requestAnimationFrame(loop)};if(!still)requestAnimationFrame(loop)}});
/* Tab */
$$('[data-tabs]').forEach(g=>{const b=$$('[role=tab]',g),p=$$('.panel',g),go=i=>{b.forEach((x,j)=>{x.setAttribute('aria-selected',j==i);x.tabIndex=j==i?0:-1});p.forEach((x,j)=>x.classList.toggle('on',j==i))};
 b.forEach((x,i)=>{x.onclick=()=>go(i);x.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const n=(i+d+b.length)%b.length;go(n);b[n].focus()}}});go(0)});
/* Phóng to ảnh */
const dl=document.createElement('dialog');dl.innerHTML='<img alt=""><button class="btn o">Đóng</button>';document.body.append(dl);dl.onclick=e=>{if(e.target.tagName!=='IMG')dl.close()};
$$('figure button').forEach(b=>b.onclick=()=>{const i=b.querySelector('img'),o=dl.querySelector('img');o.src=i.src;o.alt=i.alt;dl.showModal()});
/* Thanh so sánh, đèn tín hiệu */
$$('.cmp input').forEach(i=>i.oninput=()=>i.parentNode.style.setProperty('--x',i.value+'%'));
const out=document.querySelector('[data-score]');$$('.q').forEach(q=>$$('button',q).forEach((b,i)=>b.onclick=()=>{if(q.dataset.done)return;q.dataset.done=1;const ok=i==q.dataset.a;b.classList.add(ok?'ok':'no');$$('button',q)[q.dataset.a].classList.add('ok');q.dataset.ok=ok?1:'';const n=$$('.q[data-done]').length;out.textContent=`Đúng ${$$('.q[data-ok="1"]').length}/${n} câu đã trả lời`}));
