const T={
 fa:{cardT:'کارت طراح',nm:'نام',fc:'تخصص',em:'ایمیل',work:'نمونه‌کارها',price:'هزینه‌ها',about:'درباره من',contact:'تماس',lang:'EN',admin:'مدیریت',hot:'لپ‌تاپ را باز کنید',scroll:'↓',workT:'نمونه‌کارها روی لپ‌تاپ',priceT:'خدمات و هزینه‌ها',aboutT:'درباره من',skills:'مهارت‌ها',awards:'افتخارات شطرنج',certs:'گواهینامه‌ها',contactT:'بیایید با هم کار کنیم',ext:'مشاهده در تب جدید ↗',view:'مشاهده',ig:'اینستاگرام',igw:'اینستاگرام طراحی وب'},
 en:{cardT:'DESIGNER CARD',nm:'NAME',fc:'FOCUS',em:'EMAIL',work:'Work',price:'Pricing',about:'About',contact:'Contact',lang:'فا',admin:'Admin',hot:'open the laptop',scroll:'↓ scroll',workT:'Projects on the laptop',priceT:'Services & pricing',aboutT:'About me',skills:'Skills',awards:'Awards',certs:'Certificates',contactT:'Get in touch',ext:'Open in a new tab ↗',view:'View',ig:'Instagram',igw:'Web-design Instagram'}};
let lang=localStorage.lang||'fa',D=null,cur=0;
const $=id=>document.getElementById(id),esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const L=v=>v&&typeof v==='object'?v[lang]??'':v;
async function boot(){
  try{D=await (await fetch('/content.json',{cache:'no-store'})).json()}catch(e){document.body.innerHTML='<p style="padding:40px">content.json not found</p>';return}
  render();
  $('lang').onclick=()=>{lang=lang==='fa'?'en':'fa';localStorage.lang=lang;render()};
  $('hot').onclick=()=>$('work').scrollIntoView();
  const lp=$('laptop'),io=new IntersectionObserver(e=>{if(e[0].isIntersecting){lp.classList.add('open');if(!$('scr').src)show(cur);io.disconnect()}},{threshold:.3});io.observe(lp);
}
function show(i){cur=i;const p=D.projects[i];if(!p)return;$('scr').src=p.url;$('ext').href=p.url;tabs()}
function tabs(){$('tabs').innerHTML=D.projects.map((p,i)=>`<button class="${i===cur?'on':''}" data-i="${i}">${esc(L(p.title))}</button>`).join('');
  $('tabs').querySelectorAll('button').forEach(b=>b.onclick=()=>show(+b.dataset.i))}
function render(){
  const t=T[lang];document.documentElement.lang=lang;document.documentElement.dir=lang==='fa'?'rtl':'ltr';document.title=L(D.name)+' — '+L(D.role);
  $('navL').innerHTML='<a class="brand" href="#top"><img src="/logo.png" alt="MB"></a>'+[['work',t.work],['price',t.price],['about',t.about],['contact',t.contact]].map(([i,x])=>`<a class="pill" href="#${i}">${x}</a>`).join('');
  $('lang').textContent=t.lang;$('adm').textContent=t.admin;
  $('wm').textContent=L(D.wordmark);$('hotT').textContent=t.hot;$('scrollT').textContent=t.scroll;
  $('workT').textContent=t.workT;$('priceT').textContent=t.priceT;$('aboutT').textContent=t.aboutT;$('skillsT').textContent=t.skills;$('awardsT').textContent=t.awards;$('certsT').textContent=t.certs;$('contactT').textContent=t.contactT;$('ext').textContent=t.ext;
  $('prices').innerHTML=D.services.map(s=>`<article class="card"><h4>${esc(L(s.title))}</h4><p>${esc(L(s.desc))}</p><div class="price">${esc(L(s.price))}</div><div class="unit">${esc(L(s.unit))}</div></article>`).join('');
  $('intro').textContent=L(D.intro);$('about2').textContent=L(D.about);
  $('skills').innerHTML=D.skills.map(s=>`<div><b>${esc(L(s.category))}</b>${s.items.map(i=>`<span class="chip">${esc(i)}</span>`).join('')}</div>`).join('');
  $('awards').innerHTML=D.awards.map(a=>`<li>${esc(L(a))}</li>`).join('');
  $('certs').innerHTML=D.certificates.map(c=>`<li>${esc(L(c.title))} · ${esc(c.date)}<a href="${encodeURI(c.file)}" target="_blank">${t.view}</a></li>`).join('');
  $('links').innerHTML=[['mailto:'+D.email,D.email],['tel:'+D.phone,D.phone],[D.github,'GitHub'],[D.instagram,t.ig],[D.instagramWeb,t.igw]].filter(l=>l[0]&&!l[0].endsWith(':')).map(([h,x])=>`<a href="${esc(h)}" target="_blank" rel="noreferrer">${esc(x)}</a>`).join('');
  $('copy').textContent='© '+new Date().getFullYear()+' '+L(D.name);
  $('cT').textContent=t.cardT;$('cY').textContent=new Date().getFullYear();$('cR').textContent=L(D.role);$('k1').textContent=t.nm;$('v1').textContent=L(D.name);$('k2').textContent=t.fc;$('v2').textContent=L(D.focus);$('v3').textContent='@'+(D.instagramWeb||'').split('/').filter(Boolean).pop();$('k4').textContent=t.em;$('v4').textContent=D.email;
  tabs();
}
boot();
