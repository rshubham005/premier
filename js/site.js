// Shared by every page: menu, header and scroll-in motion
{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,root=document.documentElement,$=q=>document.querySelector(q);
// things that move as they scroll into view
if(!calm&&'IntersectionObserver'in window){root.classList.add('js');
 const seen=new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');x.target.querySelectorAll('.draw').forEach(s=>s.classList.add('in'));seen.unobserve(x.target)}}),{threshold:.2});
 document.querySelectorAll('[data-in],[data-see],[data-draw]').forEach(e=>seen.observe(e))}
else document.querySelectorAll('[data-see]').forEach(e=>e.classList.add('in'));
// header slides away going down, comes back going up
const head=document.querySelector('header');let last=scrollY;
addEventListener('scroll',()=>{const y=scrollY,d=y-last;if(Math.abs(d)<6)return;head.classList.toggle('up',d>0&&y>260&&!head.querySelector('nav.open')&&!head.contains(document.activeElement));head.classList.toggle('off',y>20);last=y},{passive:true});
// menus
const sub=o=>{$('#submenu').hidden=!o;$('#subbtn').setAttribute('aria-expanded',o)},menu=o=>{$('#nav').classList.toggle('open',o);$('#burger').setAttribute('aria-expanded',o)};
$('#subbtn').onclick=()=>sub($('#submenu').hidden);
$('#burger').onclick=()=>menu(!$('#nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('.sub')||e.target.closest('a'))sub(false);if(e.target.closest('nav a'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){sub(false);menu(false)}});
}
