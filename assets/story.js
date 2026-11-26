// Variant C: chapter state, menu, IO fallback for lines. Small and passive.
(()=>{const d=document,h=d.documentElement,$$=(s)=>[...d.querySelectorAll(s)];h.classList.add('js');
const setMenu=o=>{h.dataset.menu=o?'open':'';$$('[data-menu-toggle]').forEach(b=>b.setAttribute('aria-expanded',o))};
$$('[data-menu-toggle]').forEach(b=>b.addEventListener('click',()=>setMenu(h.dataset.menu!=='open')));
$$('.sheet-bg,.sheet-close,.sheet nav a,.sheet-actions a').forEach(b=>b.addEventListener('click',()=>setMenu(false)));
d.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
const segs=$$('.segs a'),ids=segs.map(a=>a.dataset.ch);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const i=ids.indexOf(e.target.id);segs.forEach((a,j)=>{a.classList.toggle('done',j<i);if(j===i)a.setAttribute('aria-current','step');else a.removeAttribute('aria-current')})}),{rootMargin:'-50% 0px -50% 0px'});
ids.forEach(id=>{const el=d.getElementById(id);el&&io.observe(el)});
if(h.classList.contains('io')){const lio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');lio.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});$$('.ln').forEach(l=>lio.observe(l))}
const a=d.getElementById('od'),b=d.getElementById('do');if(a&&b){const t=new Date().toISOString().slice(0,10);a.min=t;b.min=t;a.addEventListener('change',()=>{b.min=a.value})}
})();
