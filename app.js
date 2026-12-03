window.ED={"yt": [["dcgpoEVViNM", "PRIMEIRA COMPRA DA CASA", "Casa Clutch", 106925], ["fAV0r9yumKs", "FIZEMOS A MAQUIAGEM DA KIKA!", "Casa Clutch", 6429], ["fMrR6aI4x40", "UM CEGO, UM SURDO E UM MUDO FAZENDO PASTEL", "Casa Clutch", 6132], ["S9YK_6tsb9M", "O QUE DÁ PRA COMPRAR NA BRAZ COM R$200?", "Santana", 1082], ["ANrPaqlfLFg", "ESPECIAL COM REX: DA MENINGITE AO SKATE, A HISTÓRIA DE SUPERAÇÃO DE AMORINHA", "Rex", 537], ["lXB8Dn48W6s", "ELE NUNCA TINHA ANDADO DE SKATE… DEU MUITO ERRADO", "Casa Clutch", 2392], ["lAgpa49zraI", "A NOITE DO PASTEL SAIU DO CONTROLE!", "Casa Clutch", 2280], ["dDlQF7OR0OY", "O SANTANA SE MACHUCOU JOGANDO FUTEBOL!", "Casa Clutch", 1123], ["XeOziSjtG4A", "15 MINUTOS PRA MONTAR UM FIT NA DECATHLON", "Santana", 471], ["fuHm0X7tbSQ", "PERDER NA SINUCA NUNCA DOEU TANTO! #SINUCACHALLENGE", "Casa Clutch", 294]], "reels": [["Db1qw8qRnNk", "Rex", "@rex_z77", "rex_z77"], ["Dczj-TvMhn4", "JP Victor", "@jpvictorzx", "jpvictorzx"], ["DdPuYkUS9FW", "Casa Clutch", "@casa.clutch", "casa.clutch"], ["Dcy5_BAp-Ic", "Juan Milioni", "@juanmilioni", "juanmilioni"], ["Dc_na-RpHoE", "Juan Milioni", "@juanmilioni", "juanmilioni"]], "ch": [["eusourex", "Rex", "@eusourex", "219 mil", "https://yt3.googleusercontent.com/UTwikH_TuyY7-zEhHEr8d16idXaw7ebhXYo3XcGZ0NhXMOgGaI2U6DFQfkLkR_8-AxBkDsXMdA=s160-c-k-c0x00ffffff-no-rj"], ["_manosan", "Santana", "@_manosan", "17,8 mil", "https://yt3.googleusercontent.com/UR_Ospfe4eFTbLwhU63Rj7CC7Hqla3ZJqkyceBwy0lbNnX0es4y_K1NbtFlgq9r3X7OcOOl61Q=s160-c-k-c0x00ffffff-no-rj"], ["CasaClutch", "Casa Clutch", "@CasaClutch", "16,2 mil", "https://yt3.googleusercontent.com/fsQJ1UtWrV2FJfHR5yaG_9ceXGtA-KHgGbzJjV6IPuljDzNIp8k3hsNEpub0JSb5P9L5uGri=s160-c-k-c0x00ffffff-no-rj"]], "ig": [["rex_z77", "Rex", "@rex_z77", "1,8 milhão"], ["jpvictorzx", "JP Victor", "@jpvictorzx", "995 mil"], ["casa.clutch", "Casa Clutch", "@casa.clutch", "37,7 mil"], ["juanmilioni", "Juan Milioni", "@juanmilioni", "67,7 mil"]]};
(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var h=document.documentElement,OLD='https://kinhoob.github.io/portfolio/media/',BASE='https://kinhoob.github.io/';
var NUM='5581983656583';
function js(src,cb){var s=document.createElement('script');s.src=src;s.onload=cb;s.onerror=cb;document.head.appendChild(s)}
/* ---------- loader ---------- */
(function(){
  var ld=$('#loader');if(h.classList.contains('seen'))return;
  var n=$('#ld-n'),f=$('#ld-fill'),t0=null,T=1700,done=false;
  function fin(){if(done)return;done=true;try{sessionStorage.setItem('v2intro','1')}catch(e){}ld.classList.add('out');h.classList.add('seen')}
  function tick(ts){if(t0===null)t0=ts;var p=Math.min((ts-t0)/T,1),e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;n.textContent=Math.round(e*100);f.style.transform='scaleX('+e+')';if(p<1)requestAnimationFrame(tick);else setTimeout(fin,200)}
  requestAnimationFrame(tick);setTimeout(fin,4000);
})();
/* ---------- i18n + theme ---------- */
window.D.pt.bdg='Dev · Edição · Motion';window.D.pt.exp='Anos de<br/>experiência';window.D.pt.avail_sub='Respondo em até 24h';
window.D.en.bdg='Dev · Editing · Motion';window.D.en.exp='Years of<br/>experience';window.D.en.avail_sub='I reply within 24h';
window.D.es.bdg='Dev · Edición · Motion';window.D.es.exp='Años de<br/>experiencia';window.D.es.avail_sub='Respondo en 24h';
var lang=h.getAttribute('data-lang');if(!window.D[lang])lang='pt';
function applyLang(l,anim){
  if(anim&&l!==lang){var cv=$('#lang-cover'),lb=$('#lang-cover-label');lb.textContent=l.toUpperCase();cv.classList.remove('out');cv.classList.add('in');
    setTimeout(function(){applyLang(l)},480);setTimeout(function(){cv.classList.remove('in');cv.classList.add('out')},640);setTimeout(function(){cv.classList.remove('out')},1300);return}
  lang=l;h.setAttribute('data-lang',l);h.lang=l==='pt'?'pt-BR':l;try{localStorage.setItem('v2lang',l)}catch(e){}
  var D=window.D[l];
  $$('[data-i]').forEach(function(el){var k=el.getAttribute('data-i');if(D[k]!=null)el.innerHTML=D[k]});
  $$('#lang button').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-l')===l)});
  var href='https://wa.me/'+NUM+'?text='+encodeURIComponent(D.wa);
  $$('.wa').forEach(function(a){a.href=href});
  document.dispatchEvent(new Event('langchange'));
}
$('#lang').addEventListener('click',function(e){var b=e.target.closest('button');if(b)applyLang(b.getAttribute('data-l'),true)});
$('#theme').addEventListener('click',function(){var t=h.getAttribute('data-theme')==='dark'?'light':'dark';h.setAttribute('data-theme',t);try{localStorage.setItem('v2theme',t)}catch(e){}
  var m=document.querySelector('meta[name=theme-color]');if(m)m.content=t==='dark'?'#0a0908':'#f3f1eb'});
/* ---------- dev carousel (igual ao v1) ---------- */
var P=[
 {s:'thiago',slug:'portfolio-thiago',n:'Thiago Alves',k:0,v:OLD+'6-thiago-s.mp4',p:OLD+'5-thiago.jpg',c:{pt:'Editor de vídeo · Portfólio',en:'Video editor · Portfolio',es:'Editor de video · Portafolio'},d:{pt:'Portfólio para editor de vídeo e designer: trabalhos para creators, showreel, empresas atendidas e briefing direto.',en:'Portfolio for a video editor and designer: creator work, showreel, clients served and a direct briefing form.',es:'Portafolio para editor de video y diseñador: trabajos para creators, showreel, empresas atendidas y briefing directo.'}},
 {s:'wrs',slug:'wrs-barber-previa',n:'WRS Barber',k:2,c:{pt:'Barbearia · Conceito + e-mail',en:'Barbershop · Concept + email',es:'Barbería · Concepto + email'},d:{pt:'Agendamento de ponta a ponta: horários livres lidos da Google Agenda e confirmação por email.',en:'End-to-end booking: free slots read from Google Calendar, with email confirmation.',es:'Agenda de punta a punta: horarios libres leídos de Google Calendar y confirmación por email.'}},
 {s:'petvida',slug:'pet-vida-previa',n:'Pet Vida',k:3,c:{pt:'Banho e tosa · Agenda + conceito',en:'Pet grooming · Booking + concept',es:'Peluquería canina · Agenda + concepto'},d:{pt:'Identidade azul e amarela do Instagram e agendamento em 5 passos integrado à Google Agenda.',en:'Blue and yellow brand from their Instagram, with a 5-step booking tied to Google Calendar.',es:'Identidad azul y amarilla de su Instagram y agenda en 5 pasos integrada a Google Calendar.'}},
 {s:'rockmyburger',slug:'rock-my-burger-previa',n:'Rock My Burger',k:3,c:{pt:'Hamburgueria · Cardápio digital',en:'Burger joint · Digital menu',es:'Hamburguesería · Menú digital'},d:{pt:'Cardápio com 40 itens reais, duas unidades e pedido montado direto para o WhatsApp da loja.',en:'Menu with 40 real items, two locations and the order sent straight to the store on WhatsApp.',es:'Menú con 40 ítems reales, dos sucursales y pedido enviado directo al WhatsApp de la tienda.'}},
 {s:'overspeed',slug:'overspeed-previa',n:'Overspeed',k:3,c:{pt:'Automotivo · Institucional',en:'Automotive · Institutional',es:'Automotriz · Institucional'},d:{pt:'Site de alto impacto para reprogramação de ECU e preparação de motores, com galeria.',en:'High-impact site for ECU tuning and engine prep, with a gallery.',es:'Sitio de alto impacto para reprogramación de ECU y preparación de motores, con galería.'}},
 {s:'astux',slug:'astux-previa',n:'ASTUX',k:2,c:{pt:'Estética automotiva',en:'Auto detailing',es:'Estética automotriz'},d:{pt:'Site escuro e cinematográfico com fotos reais e chamada direta para o orçamento.',en:'Dark, cinematic site with real photos and a direct call to request a quote.',es:'Sitio oscuro y cinematográfico con fotos reales y llamada directa al presupuesto.'}},
 {s:'fisionec',slug:'fisionec-previa',n:'Fisionec',k:2,c:{pt:'Clínica · Institucional',en:'Clinic · Institutional',es:'Clínica · Institucional'},d:{pt:'Site institucional para clínica de fisioterapia e núcleo de ensino, com tipografia editorial.',en:'Institutional site for a physiotherapy clinic and training school, with editorial type.',es:'Sitio institucional para clínica de fisioterapia y centro de enseñanza, con tipografía editorial.'}}
];
var stage=$('#wk-stage'),info=$('#wk-info'),list=$('#wk-list'),cur=0,moved=false,vis=false;
var cards=P.map(function(p,i){
  var el=document.createElement('div');el.className='wk-card';el.setAttribute('role','button');el.setAttribute('aria-label',p.n);
  el.innerHTML='<img alt="" decoding="async"/><video muted loop playsinline preload="none"></video><span class="wk-tag"></span>';
  el.addEventListener('click',function(){if(moved)return;go(i)});stage.appendChild(el);return el;});
P.forEach(function(p,i){var b=document.createElement('button');b.className='wk-li';b.innerHTML='<span>0'+(i+1)+'</span>'+p.n;b.onclick=function(){go(i)};list.appendChild(b)});
function loadJs(slug,k0,cb){
  window.__W=window.__W||{};if(window.__W[slug])return cb();var k=0;
  (function nx(){k++;if(k>k0){window.__W[slug]=(window.__C||{})[slug];return cb()}js(OLD+'v-'+slug+'-'+k+'.js',nx)})();
}
js(OLD+'posters2.js',function(){cards.forEach(function(c,i){if(P[i].p)c.querySelector('img').src=P[i].p;else if(window.__P)c.querySelector('img').src=window.__P[P[i].s]})});
function activate(c,i){
  var v=c.querySelector('video');
  var play=function(){if(i!==cur||!vis)return;v.play().then(function(){c.classList.add('ready')}).catch(function(){})};
  if(v.src){play();return}
  if(P[i].v){v.src=P[i].v;v.addEventListener('loadeddata',play,{once:true});v.load();return}
  loadJs(P[i].s,P[i].k,function(){if(!v.src&&window.__W[P[i].s])v.src=window.__W[P[i].s];v.addEventListener('loadeddata',play,{once:true});v.load()});
}
function place(){
  cards.forEach(function(c,i){
    var o=i-cur,n=P.length;if(o>n/2)o-=n;if(o<-n/2)o+=n;
    var a=Math.abs(o),mobile=innerWidth<=900,ty=o*(mobile?46:58),rot=o*-4,sc=Math.max(.6,1-a*.12);
    c.style.transform='translate(-50%,-50%) translateY('+ty+'%) rotate('+rot+'deg) scale('+sc+')';
    c.style.opacity=a===0?1:(a===1?.45:0);c.style.filter=a===0?'none':'blur(2px) brightness(.7)';
    c.style.zIndex=10-a;c.style.pointerEvents=a>1?'none':'auto';
    var v=c.querySelector('video');if(a===0){activate(c,i)}else{v.pause()}
  });
}
function text(){
  var D=window.D[lang],p=P[cur];
  cards.forEach(function(c){c.querySelector('.wk-tag').textContent=D.tag});
  $('#wk-i').innerHTML='<b>0'+(cur+1)+'</b> '+D.of+' 0'+P.length;
  $('#wk-name').textContent=p.n;$('#wk-cat').textContent=p.c[lang];$('#wk-desc').textContent=p.d[lang];
  var s=$('#wk-site');s.innerHTML=D.visit+' <i>↗</i>';s.href=BASE+p.slug+'/';
  [].forEach.call(list.children,function(b,i){b.classList.toggle('on',i===cur)});
}
function go(i){var n=P.length;i=((i%n)+n)%n;if(i===cur)return;cur=i;info.classList.add('swap');setTimeout(function(){text();info.classList.remove('swap')},260);place()}
$('#wk-prev').onclick=function(){go(cur-1)};$('#wk-next').onclick=function(){go(cur+1)};
stage.addEventListener('keydown',function(e){if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();go(cur+1)}if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();go(cur-1)}});
var sy=null,sx=null;
stage.addEventListener('pointerdown',function(e){sy=e.clientY;sx=e.clientX;moved=false;stage.classList.add('drag')});
addEventListener('pointerup',function(e){if(sy===null)return;var dy=e.clientY-sy,dx=e.clientX-sx;stage.classList.remove('drag');var d=Math.abs(dy)>=Math.abs(dx)?dy:dx;if(Math.abs(d)>45){moved=true;go(cur+(d<0?1:-1));setTimeout(function(){moved=false},50)}sy=null});
addEventListener('resize',place);
new IntersectionObserver(function(es){es.forEach(function(en){vis=en.isIntersecting;var v=cards[cur].querySelector('video');if(vis){if(v.src)v.play().catch(function(){});else activate(cards[cur],cur)}else v.pause()})},{threshold:.25}).observe(stage);
document.addEventListener('langchange',text);
/* ---------- edição + motion ---------- */
var ico='<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3"/><polygon points="10,9 16,12 10,15"/></svg>';
var autoIO=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting)v.play().catch(function(){});else v.pause()})},{threshold:.5});
function slot(d,ratio){
  var el=document.createElement('div');el.className='slot rv '+ratio;
  var M=window.__MEDIA&&d.m&&window.__MEDIA[d.m];
  if(!M&&d.f){var B='https://kinhoob.github.io/portfolio/media/';M={v:B+d.f+'.mp4',p:B+d.f+'.jpg'}}
  if(M){
    el.className+=' has';el.innerHTML='<video muted loop playsinline autoplay preload="metadata" poster="'+M.p+'" src="'+M.v+'"></video>';
    var v=$('video',el);autoIO.observe(v);
  }else{el.innerHTML='<div class="ph2">'+ico+'<b data-i="soon">'+window.D[lang].soon+'</b></div>'}
  return el;
}
function loadMedia(cb){var i=0;(function nx(){if(i>=4){try{(new Function((window.__MD||[]).join('')))()}catch(e){}return cb()}js('md'+(i++)+'.js',nx)})()}
var ED=window.ED,swps=[];
function fmtN(n){return n.toLocaleString(lang==='en'?'en-US':lang==='es'?'es-ES':'pt-BR')}
function mkSw(sel,o,p,n){var s=new Swiper(sel,Object.assign({speed:550,grabCursor:true,spaceBetween:14,watchOverflow:true,slidesPerView:'auto'},o));$(p).onclick=function(){s.slidePrev()};$(n).onclick=function(){s.slideNext()};swps.push(s);return s}
$('#yt-sw').addEventListener('click',function(e){var t=e.target.closest('.yt-th');if(!t||t.classList.contains('on'))return;t.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+t.getAttribute('data-id')+'?autoplay=1&mute=1&rel=0&playsinline=1" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';t.classList.add('on')});
function moMute(){$$('#mo-sw video').forEach(function(v){v.muted=true;v.defaultMuted=true;v.volume=0})}
$('#mo-sw').addEventListener('click',function(){moMute()});
['pointerup','transitionend','touchend'].forEach(function(t){$('#mo-sw').addEventListener(t,function(e){if(t!=='pointerup')return;setTimeout(function(){var any=$$('#mo-sw video').some(function(v){return!v.muted});if(!any)return;var on=$$('#mo-sw .swiper-slide-active video')[0];$$('#mo-sw video').forEach(function(v){if(v!==on)v.muted=true})},700)})});
if('IntersectionObserver' in window)new IntersectionObserver(function(es){es.forEach(function(x){if(!x.isIntersecting)moMute()})},{threshold:.1}).observe($('#mo-sw'));
document.addEventListener('visibilitychange',function(){if(document.hidden)moMute()});
setTimeout(moMute,1500);
function buildEd(){
  var yw=$('#yt-wrap');
  ED.yt.forEach(function(v){
    var sl=document.createElement('div');sl.className='swiper-slide yt-s';
    sl.innerHTML='<div class="yc"><div class="yt-th" data-id="'+v[0]+'"><img src="https://i.ytimg.com/vi/'+v[0]+'/hqdefault.jpg" alt="" loading="lazy"/><span class="pl"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span></div><div class="yt-m"><b></b><span class="yt-c"></span></div></div>';
    sl.querySelector('b').textContent=v[1];sl.setAttribute('data-v',v[3]);sl.querySelector('.yt-c').setAttribute('data-c',v[2]);
    yw.appendChild(sl)});
  var rw=$('#rl-wrap');
  ED.reels.forEach(function(r,i){
    var sl=document.createElement('div');sl.className='swiper-slide rl-s';
    var im=(window.RLP&&window.RLP[i+1])||('https://kinhoob.github.io/barbosaedit/assets/instagram/'+r[3]+'.jpg');
    sl.innerHTML='<a class="rc cv" href="https://www.instagram.com/reel/'+r[0]+'/" target="_blank" rel="noopener"><img class="rc-bg" src="'+im+'" alt="" loading="lazy"/><span class="rc-n">0'+(i+1)+'</span><div class="rc-t"><b>'+r[1]+'</b><em>'+r[2]+'</em><i data-t="reel"></i></div></a>';
    rw.appendChild(sl)});
  $('#ch-cards').innerHTML=ED.ch.map(function(c){return '<a class="cc" href="https://www.youtube.com/@'+c[0]+'" target="_blank" rel="noopener"><img src="'+c[4]+'" alt="" loading="lazy" referrerpolicy="no-referrer"/><div><b>'+c[1]+'</b><em>'+c[2]+'</em></div><strong>'+c[3]+' <span data-t="subs"></span></strong><i>↗</i></a>'}).join('');
  $('#ig-cards').innerHTML=ED.ig.map(function(c){return '<a class="cc" href="https://www.instagram.com/'+c[0]+'/" target="_blank" rel="noopener"><img src="https://kinhoob.github.io/barbosaedit/assets/instagram/'+c[0]+'.jpg" alt="" loading="lazy" referrerpolicy="no-referrer"/><div><b>'+c[1]+'</b><em>'+c[2]+'</em></div><strong>'+c[3]+' <span data-t="flw"></span></strong><i>↗</i></a>'}).join('');
  mkSw('#yt-sw',{loop:true,slidesPerView:1.15,breakpoints:{600:{slidesPerView:2.1},980:{slidesPerView:3}}},'#yt-prev','#yt-next');
  mkSw('#rl-sw',{rewind:true,slidesPerView:2.2,breakpoints:{600:{slidesPerView:3.2},980:{slidesPerView:4.4}}},'#rl-prev','#rl-next');
  tr();
}
function tr(){var D=window.D[lang];$$('[data-t]').forEach(function(e){e.textContent=D[e.getAttribute('data-t')]});
  $$('.yt-s').forEach(function(s){s.querySelector('.yt-c').textContent=s.querySelector('.yt-c').getAttribute('data-c')+' · '+fmtN(+s.getAttribute('data-v'))+' '+D.views})}
document.addEventListener('langchange',function(){if(ED)tr()});
loadMedia(function(){
  var mt=$('#mo-track');
  [{m:'motion-1',r:'h'},{m:'eras-1',r:'v'},{f:'motion-v6b',r:'v'},{f:'eras-v2',r:'v'}].forEach(function(d){var sl=document.createElement('div');sl.className='swiper-slide mo-s';var el=slot(d,d.r);el.classList.remove('rv');sl.appendChild(el);mt.appendChild(sl)});
  mkSw('#mo-sw',{loop:true,spaceBetween:16,on:{slideChange:function(){moMute()}}},'#mo-prev','#mo-next');
  buildEd();
});
/* ---------- nav, topo, reveal, glow, contadores ---------- */
var links=$('#links');
$('#burger').addEventListener('click',function(){links.classList.toggle('open')});
links.addEventListener('click',function(e){if(e.target.tagName==='A')links.classList.remove('open')});
var tt=$('#totop');addEventListener('scroll',function(){tt.classList.toggle('show',scrollY>700)},{passive:true});
tt.addEventListener('click',function(){scrollTo({top:0,behavior:'smooth'})});
var rvIO=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');rvIO.unobserve(e.target)}})},{threshold:.12});
var rvSel='.sh,.tr,.hero-btns,.sub,.avail,.wk,.note,.sub-h,.mo-wrap,#yt-sw,#rl-sw,#ch-cards>*,#ig-cards>*,.sw-nav,footer>*,.hero-r .photo-wrap';
  $$(rvSel).forEach(function(el){el.classList.add('rv');var sib=el.parentNode.querySelectorAll(':scope>.rv'),i=[].indexOf.call(sib,el);el.style.setProperty('--dl',(Math.max(0,i)%5*.09)+'s');rvIO.observe(el)});
  /* particulas ao clicar */
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&Element.prototype.animate){
    document.addEventListener('click',function(e){if(e.target.closest('a,button,input,select,textarea,label,iframe,.swiper-pagination,.wk-stage'))return;
      var n=22+Math.floor(Math.random()*8),i;
      for(i=0;i<n;i++){var p=document.createElement('i'),an=Math.random()*6.283,d=30+Math.random()*80,sz=2+Math.random()*5,dur=700+Math.random()*700;
        p.className='pt'+(Math.random()>.55?' d':'');p.setAttribute('aria-hidden','true');p.style.left=e.clientX+'px';p.style.top=e.clientY+'px';p.style.width=p.style.height=sz+'px';
        if(Math.random()>.7)p.style.background='#f0d9a8';
        var dx=Math.cos(an)*d,dy=Math.sin(an)*d;
        p.animate([{transform:'translate(0,0) scale(1) rotate(0deg)',opacity:1},{transform:'translate('+dx*.8+'px,'+dy*.8+'px) scale(.9) rotate('+(Math.random()*180)+'deg)',opacity:1,offset:.55},{transform:'translate('+dx+'px,'+(dy+22)+'px) scale(0) rotate('+(Math.random()*360)+'deg)',opacity:0}],{duration:dur,easing:'cubic-bezier(.15,.8,.3,1)'}).onfinish=(function(q){return function(){q.remove()}})(p);
        document.body.appendChild(p)}})}
  /* barra de progresso */
  (function(){var sp=$('#sp'),tk=0;function u(){tk=0;var m=document.documentElement.scrollHeight-innerHeight;sp.style.transform='scaleX('+(m>0?Math.min(1,Math.max(0,scrollY/m)):0).toFixed(4)+')'}
    addEventListener('scroll',function(){if(!tk)tk=requestAnimationFrame(u)},{passive:true});addEventListener('resize',u);u()})();
var cIO=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;cIO.unobserve(e.target);var b=e.target,t=+b.getAttribute('data-n'),s=b.getAttribute('data-s'),t0=null;
  (function tk(ts){if(t0===null)t0=ts;var p=Math.min((ts-t0)/1200,1);b.textContent=Math.round(t*(1-Math.pow(1-p,3)))+(p>=1?s:'');if(p<1)requestAnimationFrame(tk)})(performance.now())})},{threshold:.6});
$$('[data-n]').forEach(function(b){cIO.observe(b)});
var g=$('#glow');if(matchMedia('(pointer:fine)').matches){addEventListener('pointermove',function(e){g.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)'},{passive:true})}else g.style.display='none';
(function(){var rs=[$('#r1'),$('#r2')],mq=$('.mq'),x=[0,0],sk=0,ly=scrollY,vis=true;rs.forEach(function(r){r.innerHTML=r.innerHTML+r.innerHTML+r.innerHTML});
  new IntersectionObserver(function(es){vis=es[0].isIntersecting},{rootMargin:'100px'}).observe(mq);
  addEventListener('scroll',function(){sk=Math.max(-10,Math.min(10,(scrollY-ly)*.15));ly=scrollY},{passive:true});
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  (function f(){if(vis){var w=rs.map(function(r){return r.scrollWidth/3});x[0]-=1.4+Math.abs(sk)*3;x[1]+=1.4+Math.abs(sk)*3;if(x[0]<=-w[0])x[0]+=w[0];if(x[1]>=0)x[1]-=w[1];
    rs[0].style.transform='translateX('+x[0]+'px) skewX('+sk*2+'deg)';rs[1].style.transform='translateX('+x[1]+'px) skewX('+sk*2+'deg)';sk*=.92}requestAnimationFrame(f)})();
})();
(function(){var fs=[].slice.call(document.querySelectorAll('.fc'));if(!fs.length||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  var P=fs.map(function(){var r=Math.random;return{a:[r()*6.28,r()*6.28,r()*6.28,r()*6.28],f:[.25+r()*.35,.2+r()*.35,.5+r()*.4,.45+r()*.4]}});
  fs.forEach(function(e){e.style.animation='none'});
  var t0=performance.now();(function f(n){var t=(n-t0)/1000,A=innerWidth<900?13:26;
    fs.forEach(function(e,i){var p=P[i],x=A*(.65*Math.sin(t*p.f[0]+p.a[0])+.35*Math.sin(t*p.f[2]+p.a[2])),y=A*(.65*Math.sin(t*p.f[1]+p.a[1])+.35*Math.sin(t*p.f[3]+p.a[3])),rot=2.5*Math.sin(t*p.f[0]*.8+p.a[1]);
      e.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px) rotate('+rot.toFixed(1)+'deg)'});
    requestAnimationFrame(f)})(t0);
})();
applyLang(lang);place();text();
})();
