// O’DONNELL has eight letters and the portfolio has eight sections, so each letter opens one.
// Every project after that is a single screen.
{
const $=id=>document.getElementById(id), C=window.CASES, room=$('room');
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches, small=()=>matchMedia('(max-width:860px),(max-aspect-ratio:1/1)').matches;
const curly=s=>s.replace(/(\w)'(\w)/g,'$1’$2').replace(/(\w)'(?=\s|$)/g,'$1’');

// ---------- pages ----------
const PAGES=[
 {id:'home',c:['#fff','#000'],next:'See Pop-Tarts'},
 {id:'poptarts',tab:'Pop-Tarts',c:['#6B35C9','#fff'],h:['Fuel','your crazy.'],drop:['Audience','Medium','Year']},
 {id:'barracuda',tab:'Barracuda',c:['#0A1E45','#fff'],tall:1,h:['A hole-in-one is good.','A hole in your security isn’t.'],more:[['Results','21.5K impressions, 512 clicks, 2.38% click-through rate']],drop:['Context','Audience']},
 {id:'craftsman',tab:'Craftsman',c:['#C8101A','#fff'],h:['Not just a brand.','It’s a lifestyle.']},
 {id:'carlsberg',tab:'Carlsberg',c:['#1463B8','#fff'],tall:1,h:['Cloud your','judgement.']},
 {id:'life-goes-on',tab:'Life goes On',c:['#000','#fff'],tall:1,h:['Life','goes On.']},
 {id:'tcu',tab:'TCU',c:['#F6C3B0','#2B0B4E'],parts:[['adobe-max-flyer','Adobe MAX',['Los Angeles,','inside a logo.']],['london-promo','London',['London,','three ways.']],['prssa-ad-club-brochure','Brochure',['TCU,','folded in three.']]]},
 {id:'writing',tab:'Writing',c:['#fff','#000'],list:[['casa-feature','Magazine feature'],['crisis-statements','Crisis statements'],['poptarts-research','Research'],['vibe-ad','Ad copy'],['vibe-press-release','Press release'],['vibe-media-pitch','Media pitch'],['vibe-speech','Speech']]},
 {id:'about',tab:'About',c:['#0C5147','#fff'],next:'Back to the start'},
 {id:'resume',c:['#0C5147','#fff'],hidden:1},
];
const byId=id=>PAGES.find(p=>p.id===id), SHOWN=PAGES.filter(p=>!p.hidden);
const parsed={}; // text, facts and pictures come straight from the write-ups in cases.js
function read(k){ if(parsed[k]) return parsed[k]; const d=new DOMParser().parseFromString(C[k].html,'text/html');
  const imgs=[...d.querySelectorAll('figure')].map(f=>{ const i=f.querySelector('img'), alt=f.closest('.alternates'); let t=(f.querySelector('figcaption')?.textContent||'').replace(/\s*·\s*/g,'. ').replace(/\.?\s*Alternate$/,''); return {src:i.getAttribute('src'),alt:i.alt,cap:curly(t)+(alt?(t?'. ':'')+(k==='barracuda'?'An alternate that never ran.':'An alternate.'):'')}; });
  return parsed[k]={copy:[...d.querySelectorAll('.campaign-copy > p')].map(p=>`<p>${curly(p.innerHTML)}</p>`).join(''),facts:[...d.querySelectorAll('.meta > div')].map(x=>[x.querySelector('dt').textContent,curly(x.querySelector('dd').innerHTML)]),imgs}; }
const state={part:0,pic:0,read:0,open:0};
// fx: which part of the picture a closed strip shows (0 left, 1 right). fy: height of the crop.
const STRIPS=[
 {l:'O’',id:'poptarts',img:'poptarts-surf',fx:.52,fy:50,z:'1.42;50% 84%',oy:28,oz:1.001,say:'I made three ads in my dorm room and sent them to Pop-Tarts in an Instagram DM. They wrote back “These are masterpieces” and ran all three.'},
 {l:'D',id:'barracuda',img:'barracuda-hole',fx:.68,fy:62,oy:72,say:'Golf jokes that sell cybersecurity to small businesses. I wrote them during my internship, and Barracuda put $5,000 behind the finals.'},
 {l:'O',id:'craftsman',img:'craftsman-livingroom',fx:.6,fy:50,z:'1.45;60% 10%',oz:1.45,say:'Tool chests built to outlast the garage, so I moved them into the rest of the house.'},
 {l:'N',id:'carlsberg',img:'carlsberg-cloud',fx:.5,fy:22,oy:26,say:'One cloud, three words and a logo. I kept it that simple on purpose.'},
 {l:'N',id:'life-goes-on',img:'kd-bury',fx:.47,fy:52,z:'1.4;48% 74%',oy:46,oz:1.02,say:'A passion project with no client. I imagined Kevin Durant, the Slim Reaper, leaving Nike for On, then set the whole thing at a funeral.'},
 {l:'E',id:'tcu',img:'stco-london-flyer',fx:.74,fy:52,z:'1.3;74% 74%',oy:36,say:'Two trip flyers and a brochure for the Strategic Communication program: Adobe MAX, London and three folds.'},
 {l:'L',id:'writing',img:'casa-painting',fx:.5,fy:50,c:['#1D3BFF','#fff'],say:'A magazine feature, a press release, a pitch, a speech, some ad copy and what to say when it all goes wrong.',go:'Read it'},
 {l:'L',id:'about',img:'me-barcelona',fx:.5,fy:62,say:'I grew up at sea level in Easton, Maryland, and spent my summers coaching junior golf.',go:'Meet me'},
];

function work(p){
  const part=p.parts&&p.parts[state.part], d=read(part?part[0]:p.id), h=part?part[2]:p.h, im=d.imgs[state.pic]||d.imgs[0], f=d.facts.filter(x=>!p.drop?.includes(x[0])).concat(p.more||[]);
  return `<div class="in"><div class="say"><div>${part?`<div class="subs">${p.parts.map((x,i)=>`<button type="button" data-part="${i}" aria-pressed="${i===state.part}">${x[1]}</button>`).join('')}</div><br>`:''}<h1>${h.map(x=>`<span>${x}</span>`).join(' ')}</h1></div>
  <div class="tell"><div class="copy">${d.copy}</div><dl class="facts">${f.map(x=>`<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl></div></div>
  <div class="show"><button type="button" class="big" aria-label="See the ad full size"><img src="${im.src}" alt="${im.alt}"></button>
  ${d.imgs.length>1||im.cap?`<div class="under"><p>${im.cap}</p>${d.imgs.length>1?`<div class="thumbs">${d.imgs.map((x,i)=>`<button type="button" data-pic="${i}" aria-pressed="${i===state.pic}" aria-label="${x.alt}"><img src="${x.src}" alt=""></button>`).join('')}</div>`:''}</div>`:''}</div></div>`;
}
const VIEW={
 home:()=>`<div class="top"><h1><span class="sr">Casey O’Donnell</span><span aria-hidden="true">CASEY</span></h1><p class="loud">I write and design ads that put brands where they don’t belong.</p><p class="who">I’m a Strategic Communication major at TCU, graduating in May 2027 and looking for a creative job in advertising. Pick a letter to see the work.</p></div>
  <div class="strips">${STRIPS.map((x,i)=>{ const p=byId(x.id), k=x.c||p.c, z=(x.z||'1;50% 50%').split(';'); return `<a class="strip${i===state.open?' open':''}" href="#${x.id}" style="--c:${k[0]};--t:${k[1]};--fx:${x.fx}">
   <span class="pic"><img src="img/${x.img}.webp" alt="" style="--fy:${x.fy}%;--oy:${x.oy??x.fy}%;--z:${z[0]};--oz:${x.oz||1};transform-origin:${z[1]}"></span><span class="info"><b>${p.tab}</b><span>${x.say}</span><i>${x.go||'See the work'}</i></span><span class="name">${p.tab}</span><span class="letter" aria-hidden="true">${x.l}</span></a>`; }).join('')}</div>`,
 writing:p=>`<div class="in"><div class="left"><h1 class="t">Words, too.</h1><div><div class="copy" style="margin-bottom:2.4vh"><p>A good ad is mostly a good sentence, so I write everything else too: features, press releases, pitches, speeches and what you say when it all goes wrong.</p></div>
  <ul class="list">${p.list.map((x,i)=>`<li><button type="button" data-read="${i}" aria-pressed="${i===state.read}">${curly(C[x[0]].name)}<span>${x[1]}</span></button></li>`).join('')}</ul></div></div><article class="sheet" tabindex="0">${curly2(C[p.list[state.read][0]].html)}</article></div>`,
 about:()=>`<div class="in"><div class="say"><h1><span>I grew up</span> <span>at sea level.</span></h1><div><div class="copy">
  <p>Easton, Maryland, is a small town on the Chesapeake Bay. I spent my summers there coaching junior golf, and it taught me what still drives my work: keep the message simple, make it memorable and know who you’re talking to.</p>
  <p>I’m a Strategic Communication major at TCU, minoring in General Business and graduating in May 2027. Last summer I was a corporate marketing intern at Barracuda Networks. On campus I’m TCU’s Head Dutchman, leading 25+ students and working with TCU Athletics Marketing on game days.</p>
  <p>I’m looking for brand and campaign roles where the work is fun to make and hard to scroll past.</p></div>
  <p class="links" style="margin-top:3vh"><a href="mailto:caseyodonnell18@icloud.com">caseyodonnell18@icloud.com</a><a href="#resume">Résumé</a><a href="https://www.linkedin.com/in/casey-o-donnell" target="_blank" rel="noopener">LinkedIn</a><a href="https://fwtx.com/news/tcu-students-pop-tarts-pitch-turns-into-brand-collab/" target="_blank" rel="noopener">Fort Worth Magazine</a></p></div></div>
  <div class="snaps">${[['golf','Golf','Casey teeing off by the water'],['cowtown','Cowtown Marathon','Casey with a finisher medal'],['barcelona','Barcelona','Casey at the Sagrada Família'],['triathlon','Ironman 70.3','Casey on the run leg of a triathlon']].map(x=>`<figure><img src="img/me-${x[0]}.webp" alt="${x[2]}"><figcaption>${x[1]}</figcaption></figure>`).join('')}</div></div>`,
 resume:()=>`<div class="in"><div class="left"><h1 class="t">Résumé.</h1><p class="links"><a href="Casey_ODonnell_Resume.pdf" target="_blank">Open the PDF</a><a href="#about">Back to About</a></p></div><article class="sheet" tabindex="0">${curly2(C.resume.html.replace(/<p class="pdf">.*?<\/p>/s,''))}</article></div>`,
};
function curly2(h){ return h.replace(/>([^<]+)</g,(m,t)=>'>'+curly(t)+'<'); }
const markup=p=>(VIEW[p.id]||work)(p);

function build(p){
  const e=document.createElement('section'), [bg,ink]=p.c; e.className='page '+(VIEW[p.id]?({home:'home',about:'about',writing:'words',resume:'words'})[p.id]:'work'+(p.tall||(p.parts&&state.part===1)?' tallads':' wideads'));
  e.style.setProperty('--bg',bg); e.style.setProperty('--ink',ink); e.innerHTML=markup(p); return e;
}
// Headlines grow to fill whatever room the copy leaves
function fit(e,p){
  if(p.id==='home'){ e.querySelectorAll('.strip').forEach(x=>x.style.setProperty('--ih',x.querySelector('.info').offsetHeight+'px')); return 0; }
  const h=e.querySelector('.in h1'); if(!h) return 0; const box=e.querySelector('.in'), W=innerWidth, H=innerHeight, m=small();
  const set=v=>e.style.setProperty('--h',v+'px'), wide=()=>{ const r=document.createRange(); r.selectNodeContents(h); return r.getBoundingClientRect().width; };
  const room=h.parentElement.clientWidth||W; let lo=26,hi=Math.min(W*.17,m?W*.17:H*.27); const ok=()=>h.scrollWidth<=room+1&&(m||box.scrollHeight<=H+1);
  for(let i=0;i<9;i++){ const v=(lo+hi)/2; set(v); ok()?lo=v:hi=v; } set(lo); return lo;
}
let cur=null, base=null, moving=false;
function mount(p,point){
  const e=build(p); room.append(e); fit(e,p);
  const old=base; base=e; cur=p;
  const s=document.body.style; s.setProperty('--bg',p.c[0]); s.setProperty('--ink',p.c[1]);
  document.querySelectorAll('#tabs a').forEach(a=>{ const on=a.hash==='#'+p.id||(p.id==='resume'&&a.hash==='#about'); on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'); if(on&&small()) a.parentElement.scrollTo({left:a.offsetLeft-60,behavior:'smooth'}); });
  const i=SHOWN.indexOf(p), n=SHOWN[(i+1)%SHOWN.length], b=$('next'); b.href='#'+(i<0?'about':n.id); b.textContent=i<0?'Back to About':p.next||'Next: '+n.tab;
  $('hint').textContent=''; document.querySelector('.foot').hidden=p.id==='home';
  if(old&&point&&!calm){ moving=true; const b=point.box, r=b?0:Math.hypot(Math.max(point.x,innerWidth-point.x),Math.max(point.y,innerHeight-point.y)); e.animate(b?[{clipPath:`inset(${b.top}px ${innerWidth-b.right}px ${innerHeight-b.bottom}px ${b.left}px)`},{clipPath:'inset(0px)'}]:[{clipPath:`circle(0px at ${point.x}px ${point.y}px)`},{clipPath:`circle(${r}px at ${point.x}px ${point.y}px)`}],{duration:720,easing:'cubic-bezier(.65,0,.15,1)'}).finished.then(()=>{ old.remove(); moving=false; }); }
  else old?.remove();
}
const redraw=()=>{ const y=base.scrollTop; mount(cur); base.scrollTop=y; };

room.addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return;
  if(b.dataset.pic!=null){ state.pic=+b.dataset.pic; { const l=base, d=read(cur.parts?cur.parts[state.part][0]:cur.id).imgs[state.pic], i=l.querySelector('.big img'); i.src=d.src; i.alt=d.alt; l.querySelector('.under p').textContent=d.cap; l.querySelectorAll('[data-pic]').forEach((x,j)=>x.setAttribute('aria-pressed',j===state.pic)); } }
  else if(b.dataset.part!=null){ state.part=+b.dataset.part; state.pic=0; redraw(); base.querySelector(`[data-part="${state.part}"]`).focus({preventScroll:true}); }
  else if(b.dataset.read!=null){ state.read=+b.dataset.read; redraw(); if(small()) base.querySelector('.sheet').scrollIntoView({behavior:'smooth'}); else base.querySelector(`[data-read="${state.read}"]`).focus({preventScroll:true}); }
  else if(b.classList.contains('big')){ const i=b.querySelector('img'), g=$('box').querySelector('img'); g.src=i.src; g.alt=i.alt; $('box').showModal(); } });
$('unbox').onclick=()=>$('box').close(); $('box').onclick=e=>{ if(e.target===$('box')||e.target.tagName==='IMG') $('box').close(); };

// ---------- moving between pages ----------
$('tabs').innerHTML=SHOWN.filter(p=>p.tab).map(p=>`<a href="#${p.id}">${p.tab}</a>`).join('');
let from=null; addEventListener('click',e=>{ if(e.target.closest('a[href^="#"]')) { const s=e.target.closest('.strip'), r=s&&s.getBoundingClientRect(); from=r?{box:r}:e.clientX||e.clientY?{x:e.clientX,y:e.clientY}:{x:innerWidth/2,y:innerHeight/2}; } },true);
function route(){ let id=decodeURIComponent(location.hash.slice(1))||'home', p=byId(id); state.part=state.pic=state.read=0; if(cur&&cur.id!=='home'){ const n=STRIPS.findIndex(x=>x.id===cur.id); if(n>=0) state.open=n; }
  if(!p){ const t=byId('tcu'), w=byId('writing'), a=t.parts.findIndex(x=>x[0]===id), b=w.list.findIndex(x=>x[0]===id); if(a>=0){ state.part=a; p=t; } else if(b>=0){ state.read=b; p=w; } else p=PAGES[0]; }
  document.title=(p.tab?p.tab+', ':'')+'Casey O’Donnell'; mount(p,base&&(from||{x:innerWidth/2,y:innerHeight/2})); from=null; }
addEventListener('hashchange',route);
function turn(d){ if(moving||$('box').open) return; const i=SHOWN.indexOf(cur); if(i<0) return; const n=i+d; if(n<0||n>=SHOWN.length) return; from={x:innerWidth/2,y:d>0?innerHeight:0}; location.hash=SHOWN[n].id; }
addEventListener('keydown',e=>{ if(e.metaKey||e.ctrlKey||e.altKey||e.target.closest?.('.sheet')) return; if(['ArrowRight','PageDown'].includes(e.key)) turn(1); if(['ArrowLeft','PageUp'].includes(e.key)) turn(-1); });
// One flick of the wheel turns one page, unless there is something under the cursor to read
let sum=0, lastW=0, locked=0; addEventListener('wheel',e=>{ const now=performance.now(), sh=e.target.closest?.('.sheet'); if(small()||(sh&&sh.scrollHeight>sh.clientHeight+2)) return; const t=base, up=e.deltaY<0; if(up?t.scrollTop>1:t.scrollTop+t.clientHeight<t.scrollHeight-1) return;
  if(now-lastW>180) sum=0; const quiet=now-lastW; lastW=now; if(now<locked){ if(quiet<120) locked=Math.max(locked,now+130); return; } sum+=e.deltaY; if(Math.abs(sum)>70){ const d=sum>0?1:-1; sum=0; locked=now+950; turn(d); } },{passive:true});
let rz; addEventListener('resize',()=>{ clearTimeout(rz); rz=setTimeout(()=>{ if(innerWidth!==rz.w) redraw(); },120); });

// Pointing at (or tabbing to) a letter opens it. A tap opens it first, a second tap goes in.
function openStrip(a){ if(!a||a.classList.contains('open')) return; for(const x of a.parentElement.children) x.classList.toggle('open',x===a); state.open=[...a.parentElement.children].indexOf(a); }
room.addEventListener('pointerover',e=>{ if(e.pointerType==='mouse') openStrip(e.target.closest('.strip')); });
room.addEventListener('focusin',e=>{ if(e.target.matches('.strip:focus-visible')) openStrip(e.target); });
room.addEventListener('click',e=>{ const a=e.target.closest('.strip'); if(a&&!a.classList.contains('open')){ e.preventDefault(); openStrip(a); } });
document.fonts.ready.then(route);
window.PG=SHOWN.map(p=>p.id);
}
