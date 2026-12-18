// Quote page: the three step request form
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],form=$('#form');
// ---- Edit the quote form choices here ----
const SERVICES={Residential:['Regular clean','Deep clean','End of lease (bond) clean','Move-in clean','Something else'],
 Commercial:['Office','Retail','Medical','Strata','Something else']};
const CHOICES={type:['Residential','Commercial'],bedrooms:['1','2','3','4','5+'],bathrooms:['1','2','3','4+'],
 often:['Weekly','Fortnightly','Monthly','One-off'],size:['Under 100 m²','100–300 m²','300–800 m²','Over 800 m²','Not sure'],
 coften:['Daily','2–3 times a week','Weekly','Fortnightly','One-off'],time:['Morning','Afternoon','Any']};
const LABELS=[['type','Property'],['service','Type of clean'],['suburb','Suburb or postcode'],['bedrooms','Bedrooms'],['bathrooms','Bathrooms'],['often','How often'],['size','Approximate size'],['coften','How often'],['notes','Notes'],['date','Preferred date'],['time','Preferred time'],['name','Name'],['phone','Mobile'],['email','Email']];
let step=0,sent=false;
const radios=(n,list)=>{$(`[data-radio=${n}]`).innerHTML=list.map((v,i)=>`<label><input type="radio" id="${n}-${i}" name="${n}" value="${v}"><span>${v}</span></label>`).join('')};
Object.entries(CHOICES).forEach(([n,l])=>radios(n,l));
const val=n=>(new FormData(form).get(n)||'').trim();
const oneOff=()=>/Deep|lease|Move/.test(val('service'));
const pad=n=>String(n).padStart(2,'0'),now=()=>{const d=new Date();return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`};
let shown='';
const sync=()=>{const t=val('type');
 if(t!==shown){shown=t;if(t)radios('service',SERVICES[t])}
 $('#svc').hidden=!t;$('#quote').classList.toggle('com',t==='Commercial');
 $$('[data-for]').forEach(e=>e.hidden=e.dataset.for!==t);
 $('#often').hidden=oneOff()};
const show=n=>{$('.panel').style.setProperty('--dir',n<step?-1:1);step=n;$$('[data-step]').forEach(e=>e.hidden=+e.dataset.step!==n);
 $$('.steps li').forEach((l,i)=>{l.className=i===n?'on':i<n?'done':'';i===n?l.setAttribute('aria-current','step'):l.removeAttribute('aria-current')});
 $('#back').hidden=!n;$('#next').textContent=n<2?'Continue':'Request my quote'};
const mark=(box,msg)=>{box.querySelector('.err').textContent=msg;const i=box.querySelector('input:not([type=radio])');if(i)msg?i.setAttribute('aria-invalid','true'):i.removeAttribute('aria-invalid')};
const ok={phone:v=>/^(\+?61|0)[2-478]\d{8}$/.test(v.replace(/[\s().-]/g,'')),email:v=>/^\S+@\S+\.\S{2,}$/.test(v)};
const bad=box=>{const n=box.dataset.req,v=val(n);return !v||(ok[n]&&!ok[n](v))};
const check=()=>{let first=null;$$(`[data-step="${step}"] [data-req]`).forEach(b=>{if(!b.getClientRects().length)return;const x=bad(b);mark(b,x?b.dataset.msg:'');if(x&&!first)first=b});
 if(step===2){const d=$('#date'),late=d.value&&d.value<now()||d.validity.badInput,b=$('[data-date]');mark(b,late?'Choose today or a later date.':'');if(late)first=b}
 if(first)first.querySelector('input').focus();return !first};
const top=()=>$(innerWidth>860?'#quote':'.panel').scrollIntoView();
// The request is only shown on screen for now. Connect an email or form service here before launch.
const finish=()=>{sent=true;const t=val('type');const skip=t==='Residential'?['size','coften']:['bedrooms','bathrooms','often'];if(oneOff())skip.push('often');
 $('#thanks').textContent=`Thanks, ${val('name').split(/\s+/)[0]}.`;
 $('#sum').replaceChildren(...LABELS.filter(([n])=>val(n)&&!skip.includes(n)).map(([n,l])=>{const r=document.createElement('div'),a=document.createElement('dt'),b=document.createElement('dd');a.textContent=l;
  b.textContent=n==='date'?new Date(val(n)+'T00:00').toLocaleDateString('en-AU',{weekday:'long',day:'numeric',month:'long',year:'numeric'}):val(n);r.append(a,b);return r}));
 form.hidden=true;$('#done').hidden=false};
form.addEventListener('submit',e=>{e.preventDefault();if(!check())return;if(step<2){show(step+1);top()}else{finish();top();$('#done').focus({preventScroll:true})}});
$('#back').onclick=()=>{show(step-1);top()};
$('#edit').onclick=()=>{sent=false;$('#done').hidden=true;form.hidden=false;show(0);top()};
form.addEventListener('input',e=>{sync();const b=e.target.closest('[data-req],[data-date]');if(b)mark(b,'')});
// links such as quote.html?type=Residential&service=Deep%20clean open with those choices made
const choose=p=>{const t=p.get('type'),v=p.get('service');if(!SERVICES[t])return;form.elements.type.value=t;sync();if(SERVICES[t].includes(v))form.elements.service.value=v};
document.addEventListener('click',e=>{const l=e.target.closest('a[href^="quote.html?"]');if(!l||sent||e.metaKey||e.ctrlKey)return;e.preventDefault();choose(new URL(l.href).searchParams);show(0);top()});
$('#date').min=now();form.elements.type.value='Residential';sync();choose(new URLSearchParams(location.search));show(0);
}
