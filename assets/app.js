// Gościniec demo – small vanilla JS (progressive enhancement only)
(()=>{
const d=document,h=d.documentElement,rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
h.classList.add('js');
const $=(s,c=d)=>c.querySelector(s),$$=(s,c=d)=>[...c.querySelectorAll(s)];
// Header state
const hdr=$('.header');
if(hdr){let y=0;const f=()=>{const s=scrollY>40;if(s!==y){y=s;hdr.classList.toggle('scrolled',s)}};requestAnimationFrame(f);addEventListener('scroll',f,{passive:true});}
// Menu sheet
const setMenu=o=>{h.dataset.menu=o?'open':'';$$('.burger').forEach(b=>b.setAttribute('aria-expanded',o));if(o)setTimeout(()=>$('.sheet nav a')?.focus(),50)};
$$('[data-menu-toggle]').forEach(b=>b.addEventListener('click',()=>setMenu(h.dataset.menu!=='open')));
$$('.sheet-bg,.sheet-close,.sheet nav a').forEach(b=>b.addEventListener('click',()=>setMenu(false)));
d.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
// Reveal fallback (IntersectionObserver) when no scroll-driven animations
if(!rm&&!CSS.supports('animation-timeline: view()')){
  h.classList.add('io');
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -10% 0px'});
  $$('.reveal,.stagger').forEach(el=>io.observe(el));
}
// Counters (text in HTML is the final value; JS only animates the display)
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const el=e.target,end=parseFloat(el.dataset.count),dec=(el.dataset.count.split('.')[1]||'').length,t0=performance.now(),dur=1400;
  if(rm)return;const step=t=>{const p=Math.min(1,(t-t0)/dur),v=end*(1-Math.pow(1-p,3));el.textContent=v.toFixed(dec).replace('.',',');if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)}),{threshold:.6});
$$('[data-count]').forEach(el=>cio.observe(el));
// Score bar grow
const sb=$('.score .bar i');if(sb&&!rm){sb.style.setProperty('--p',0);new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){sb.style.setProperty('--p',1);o.disconnect()}},{threshold:.5}).observe(sb)}
// Carousels
$$('.carousel').forEach(c=>{const t=$('.track',c),prev=$('[data-prev]',c),next=$('[data-next]',c),dots=$('.dots',c);if(!t)return;const items=[...t.children];
  if(dots){dots.innerHTML=items.map(()=>'<i></i>').join('')}
  const upd=()=>{const max=t.scrollWidth-t.clientWidth;if(prev)prev.disabled=t.scrollLeft<8;if(next)next.disabled=t.scrollLeft>max-8;if(dots){const w=items[0].getBoundingClientRect().width+16;const i=Math.round(t.scrollLeft/w);$$('i',dots).forEach((x,j)=>x.classList.toggle('on',j===Math.min(i,items.length-1)))}};
  const go=dir=>t.scrollBy({left:dir*(items[0].getBoundingClientRect().width+16),behavior:rm?'auto':'smooth'});
  prev?.addEventListener('click',()=>go(-1));next?.addEventListener('click',()=>go(1));
  let raf;t.addEventListener('scroll',()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(upd)},{passive:true});requestAnimationFrame(upd);});
// Marquee pause (WCAG 2.2.2)
$$('.marquee').forEach(m=>{const b=$('.marquee-pause',m);if(rm)m.dataset.paused='';const lab=()=>b.textContent=m.hasAttribute('data-paused')?'▶ Wznów':'❚❚ Pauza';lab();b.addEventListener('click',()=>{m.toggleAttribute('data-paused');lab()})});
// Story steps
const steps=$$('.step'),imgs=$$('.story-media img'),time=$('.story-media .time');
if(steps.length){const sio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const i=steps.indexOf(e.target);steps.forEach((s,j)=>s.classList.toggle('on',i===j));imgs.forEach((im,j)=>im.classList.toggle('on',i===j));if(time)time.textContent=e.target.dataset.time||''}}),{rootMargin:'-45% 0px -45% 0px'});steps.forEach(s=>sio.observe(s))}
// Glow cards follow pointer
$$('.gcard').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--x',(e.clientX-r.left)+'px');c.style.setProperty('--y',(e.clientY-r.top)+'px')}));
// Lightbox
const lb=$('dialog.lb');if(lb){const li=$('img',lb);$$('[data-lb]').forEach(b=>b.addEventListener('click',()=>{li.src=b.dataset.lb;li.alt=$('img',b).alt;lb.showModal()}));lb.addEventListener('click',e=>{if(e.target===lb)lb.close()})}
// Hide action bar when form is visible
const form=$('#formularz'),bar=$('.actionbar');if(form&&bar){new IntersectionObserver(es=>bar.classList.toggle('hide',es[0].isIntersecting)).observe(form)}
// Stepper
$$('.stepper').forEach(s=>{const o=$('output',s),inp=$('input',s),min=+s.dataset.min||0,max=+s.dataset.max||10;$$('button',s).forEach(b=>b.addEventListener('click',()=>{let v=+o.textContent+(+b.dataset.d);v=Math.max(min,Math.min(max,v));o.textContent=v;inp.value=v;o.classList.remove('bump');void o.offsetWidth;o.classList.add('bump')}))});
// Prefill room from ?pokoj=
const pk=new URLSearchParams(location.search).get('pokoj'),sel=$('#pokoj');if(pk&&sel)sel.value=pk;
// Date min = today, departure > arrival
const a=$('#przyjazd'),dp=$('#wyjazd');if(a&&dp){const today=new Date().toISOString().slice(0,10);a.min=today;dp.min=today;a.addEventListener('change',()=>{dp.min=a.value;if(dp.value&&dp.value<=a.value)dp.value=''})}
// Mock submit (nothing is sent)
const sendBtn=$('#wyslij');if(sendBtn){sendBtn.addEventListener('click',e=>{e.preventDefault();const f=$('#formularz form');if(f&&!f.reportValidity())return;$('#formularz').classList.add('sent');$('#formularz .success h2')?.focus()})}
})();
