/* Vitrine de projetos: roda de cards com vídeo, lista e links */
(function(){
const BASE='https://kinhoob.github.io/';
const P=[
 {s:'wrs',slug:'wrs-barber-previa',n:'WRS Barber',
  c:{pt:'Barbearia · Agendamento completo',en:'Barbershop · Full booking flow',es:'Barbería · Agenda completa'},
  d:{pt:'Agendamento de ponta a ponta: horários livres lidos da Google Agenda e confirmação por email.',en:'End-to-end booking: free slots read from Google Calendar, with email confirmation.',es:'Agenda de punta a punta: horarios libres leídos de Google Calendar y confirmación por email.'}},
 {s:'petvida',slug:'pet-vida-previa',n:'Pet Vida',
  c:{pt:'Banho e tosa · Agendamento completo',en:'Pet grooming · Full booking flow',es:'Peluquería canina · Agenda completa'},
  d:{pt:'Identidade azul e amarela do Instagram e agendamento em 5 passos integrado à Google Agenda.',en:'Blue and yellow brand from their Instagram, with a 5-step booking tied to Google Calendar.',es:'Identidad azul y amarilla de su Instagram y agenda en 5 pasos integrada a Google Calendar.'}},
 {s:'rockmyburger',slug:'rock-my-burger-previa',n:'Rock My Burger',
  c:{pt:'Hamburgueria · Cardápio digital',en:'Burger joint · Digital menu',es:'Hamburguesería · Menú digital'},
  d:{pt:'Cardápio com 40 itens reais, duas unidades e pedido montado direto para o WhatsApp da loja.',en:'Menu with 40 real items, two locations and the order sent straight to the store on WhatsApp.',es:'Menú con 40 ítems reales, dos sucursales y pedido enviado directo al WhatsApp de la tienda.'}},
 {s:'template',slug:'template-cardapio',n:'Template Cardápio',repo:'template-cardapio',
  c:{pt:'Template · Cardápio digital',en:'Template · Digital menu',es:'Plantilla · Menú digital'},
  d:{pt:'Base reutilizável (marca fictícia Brasa Burger): categorias, carrinho e pedido pelo WhatsApp, sem backend.',en:'Reusable base (fictional Brasa Burger brand): categories, cart and WhatsApp ordering, no backend.',es:'Base reutilizable (marca ficticia Brasa Burger): categorías, carrito y pedido por WhatsApp, sin backend.'}},
 {s:'fisionec',slug:'fisionec-previa',n:'Fisionec',
  c:{pt:'Clínica · Institucional',en:'Clinic · Institutional',es:'Clínica · Institucional'},
  d:{pt:'Site institucional para clínica de fisioterapia e núcleo de ensino, com tipografia editorial.',en:'Institutional site for a physiotherapy clinic and training school, with editorial type.',es:'Sitio institucional para clínica de fisioterapia y centro de enseñanza, con tipografía editorial.'}},
 {s:'overspeed',slug:'overspeed-previa',n:'Overspeed',
  c:{pt:'Automotivo · Institucional',en:'Automotive · Institutional',es:'Automotriz · Institucional'},
  d:{pt:'Site de alto impacto para reprogramação de ECU e preparação de motores, com galeria.',en:'High-impact site for ECU tuning and engine prep, with a gallery.',es:'Sitio de alto impacto para reprogramación de ECU y preparación de motores, con galería.'}},
 {s:'astux',slug:'astux-previa',n:'ASTUX',
  c:{pt:'Estética automotiva',en:'Auto detailing',es:'Estética automotriz'},
  d:{pt:'Site escuro e cinematográfico com fotos reais e chamada direta para o orçamento.',en:'Dark, cinematic site with real photos and a direct call to request a quote.',es:'Sitio oscuro y cinematográfico con fotos reales y llamada directa al presupuesto.'}}
];
const T={
 pt:{label:'Projetos',title:'Sites em movimento',note:'Conceitos de demonstração feitos como proposta para negócios locais. Não são projetos aprovados por clientes; marcas e fotos pertencem aos respectivos negócios.',tag:'Conceito',site:'Ver site',gh:'GitHub',of:'de',prev:'Anterior',next:'Próximo'},
 en:{label:'Projects',title:'Sites in motion',note:'Demo concepts made as proposals for local businesses. Not client-approved projects; brands and photos belong to their respective businesses.',tag:'Concept',site:'View site',gh:'GitHub',of:'of',prev:'Previous',next:'Next'},
 es:{label:'Proyectos',title:'Sitios en movimiento',note:'Conceptos de demostración hechos como propuesta para negocios locales. No son proyectos aprobados por clientes; marcas y fotos pertenecen a sus negocios.',tag:'Concepto',site:'Ver sitio',gh:'GitHub',of:'de',prev:'Anterior',next:'Siguiente'}
};
const root=document.getElementById('projects'); if(!root) return;
const lang=()=>{const l=document.documentElement.getAttribute('data-lang');return T[l]?l:'pt'};
const arrow='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>';
root.innerHTML=`<div class="container">
 <div class="sh rev"><div class="sl" id="wk-l"></div><div class="h1" id="wk-t"></div><p class="wk-note" id="wk-n"></p></div>
 <div class="wk">
  <div class="wk-stage" id="wk-stage" tabindex="0" role="group" aria-roledescription="carousel"></div>
  <div class="wk-info" id="wk-info">
   <div class="wk-idx" id="wk-i"></div><div class="wk-name" id="wk-name"></div><div class="wk-cat" id="wk-cat"></div><p class="wk-desc" id="wk-desc"></p>
   <div class="wk-btns"><a class="wk-btn p" id="wk-site" target="_blank" rel="noopener"></a><a class="wk-btn s" id="wk-gh" target="_blank" rel="noopener"></a></div>
   <div class="wk-list" id="wk-list"></div>
   <div class="wk-nav"><button class="wk-arrow" id="wk-prev" aria-label="prev"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg></button><button class="wk-arrow" id="wk-next" aria-label="next"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg></button></div>
  </div>
 </div></div>`;
const $=id=>document.getElementById(id);
const stage=$('wk-stage'),info=$('wk-info'),list=$('wk-list');
const cards=P.map((p,i)=>{
  const el=document.createElement('div');el.className='wk-card';el.setAttribute('role','button');el.setAttribute('aria-label',p.n);
  el.innerHTML='<img alt="" decoding="async"/><video muted loop playsinline preload="none"></video><span class="wk-tag"></span>';
  el.addEventListener('click',()=>{ if(moved) return; go(i)});
  stage.appendChild(el);return el;});
P.forEach((p,i)=>{const b=document.createElement('button');b.className='wk-li';b.innerHTML=`<span>0${i+1}</span>${p.n}`;b.onclick=()=>go(i);list.appendChild(b)});
let cur=0,moved=false;
function loadJs(slug,cb){ if(window.__W&&window.__W[slug]) return cb(); const s=document.createElement('script');s.src='media/'+slug+'.js';s.onload=cb;document.head.appendChild(s);}
function setPosters(){
  const s=document.createElement('script');s.src='media/posters.js';
  s.onload=()=>cards.forEach((c,i)=>{c.querySelector('img').src=window.__P[P[i].s]});document.head.appendChild(s);
}
function place(){
  cards.forEach((c,i)=>{
    let o=i-cur; const n=P.length; if(o>n/2)o-=n; if(o<-n/2)o+=n;
    const a=Math.abs(o); const mobile=innerWidth<=900;
    const ty=o*(mobile?46:58), rot=o*-4, sc=Math.max(.6,1-a*.12);
    c.style.transform=`translate(-50%,-50%) translateY(${ty}%) rotate(${rot}deg) scale(${sc})`;
    c.style.opacity=a===0?1:(a===1?.45:0);
    c.style.filter=a===0?'none':'blur(2px) brightness(.7)';
    c.style.zIndex=10-a; c.style.pointerEvents=a>1?'none':'auto';
    c.setAttribute('aria-hidden',a?'true':'false');
    const v=c.querySelector('video');
    if(a===0){ activate(c,i);} else { v.pause(); }
  });
}
function activate(c,i){
  const v=c.querySelector('video');
  const play=()=>{ if(i!==cur) return; v.play().then(()=>c.classList.add('ready')).catch(()=>{}); };
  if(v.src){ play(); return; }
  loadJs(P[i].s,()=>{ if(!v.src){v.src=window.__W[P[i].s];} v.addEventListener('loadeddata',play,{once:true}); v.load(); });
}
function text(){
  const L=lang(),t=T[L],p=P[cur];
  $('wk-l').textContent=t.label;$('wk-t').textContent=t.title;$('wk-n').textContent=t.note;
  cards.forEach(c=>c.querySelector('.wk-tag').textContent=t.tag);
  $('wk-i').innerHTML=`<b>0${cur+1}</b> ${t.of} 0${P.length}`;
  $('wk-name').textContent=p.n;$('wk-cat').textContent=p.c[L];$('wk-desc').textContent=p.d[L];
  $('wk-site').innerHTML=t.site+' '+arrow;$('wk-site').href=BASE+p.slug+'/';
  $('wk-gh').textContent=t.gh;$('wk-gh').href='https://github.com/kinhoob/'+p.slug;
  $('wk-prev').setAttribute('aria-label',t.prev);$('wk-next').setAttribute('aria-label',t.next);
  [...list.children].forEach((b,i)=>b.classList.toggle('on',i===cur));
}
function go(i){
  const n=P.length;i=((i%n)+n)%n; if(i===cur) return;
  cur=i; info.classList.add('swap'); setTimeout(()=>{text();info.classList.remove('swap')},260); place();
}
$('wk-prev').onclick=()=>go(cur-1);$('wk-next').onclick=()=>go(cur+1);
stage.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();go(cur+1)}if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();go(cur-1)}});
// arrastar
let sy=null,sx=null;
stage.addEventListener('pointerdown',e=>{sy=e.clientY;sx=e.clientX;moved=false;stage.classList.add('drag')});
addEventListener('pointerup',e=>{ if(sy===null) return; const dy=e.clientY-sy,dx=e.clientX-sx; stage.classList.remove('drag');
  const d=Math.abs(dy)>=Math.abs(dx)?dy:dx; if(Math.abs(d)>45){moved=true;go(cur+(d<0?1:-1));setTimeout(()=>moved=false,50)} sy=null;});
// inclinação leve com o mouse
stage.addEventListener('pointermove',e=>{ if(e.pointerType!=='mouse'||sy!==null) return; const r=stage.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  stage.style.setProperty('--rx',(-y*4)+'deg');stage.style.setProperty('--ry',(x*6)+'deg');});
new MutationObserver(text).observe(document.documentElement,{attributes:true,attributeFilter:['data-lang']});
addEventListener('resize',place);
// só toca vídeo quando a seção está visível
new IntersectionObserver(es=>es.forEach(en=>{const v=cards[cur].querySelector('video'); if(en.isIntersecting){ if(v.src) v.play().catch(()=>{}); else activate(cards[cur],cur);} else v.pause();}),{threshold:.15}).observe(root);
setPosters();text();place();
})();
