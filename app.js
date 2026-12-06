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
/* ---------- sons (WebAudio, so depois de interacao) ---------- */
var SND=(function(){
  var ctx=null,on=true,last=0,m=null;
  try{on=localStorage.getItem('v2snd')!=='0'}catch(e){}
  function init(){try{if(ctx){if(ctx.state==='suspended')ctx.resume();return}var C=window.AudioContext||window.webkitAudioContext;if(!C)return;ctx=new C();m=ctx.createGain();m.gain.value=.6;var c=ctx.createDynamicsCompressor();m.connect(c);c.connect(ctx.destination)}catch(e){}}
  function tone(f,d,ty,v,f2,t0){var t=ctx.currentTime+(t0||0),o=ctx.createOscillator(),g=ctx.createGain();o.type=ty||'sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);
    g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(m);o.start(t);o.stop(t+d+.03)}
  var S={hover:function(){tone(2100,.05,'sine',.05,1600)},
    tick:function(){tone(950,.06,'triangle',.08,620)},
    click:function(){tone(560,.1,'triangle',.13,300);tone(1120,.05,'sine',.05)},
    open:function(){tone(280,.38,'sine',.14,980);tone(420,.4,'triangle',.06,1400,.04)},
    close:function(){tone(860,.3,'sine',.13,240)},
    select:function(){tone(660,.12,'triangle',.1);tone(990,.18,'sine',.08,0,.07)},
    on:function(){tone(620,.1,'sine',.1);tone(930,.16,'sine',.1,0,.09)},
    pop:function(){tone(260,.16,'sine',.2,90);tone(1300,.04,'sine',.04)}};
  function play(n){if(!on||!ctx||ctx.state!=='running')return;var t=performance.now();if(n==='hover'){if(t-last<80)return;last=t}try{S[n]()}catch(e){}}
  ['pointerdown','keydown','touchstart'].forEach(function(e){addEventListener(e,init,{passive:true})});
  return{play:play,isOn:function(){return on},set:function(v){on=v;try{localStorage.setItem('v2snd',v?'1':'0')}catch(e){}init();if(v)setTimeout(function(){S.on&&play('on')},30)}}
})();
var sndB=$('#snd');
function sndUi(){sndB.classList.toggle('off',!SND.isOn());sndB.setAttribute('aria-pressed',SND.isOn()?'true':'false')}
sndB.addEventListener('click',function(e){e.stopPropagation();SND.set(!SND.isOn());sndUi()});sndUi();
(function(){var HS='a,button,.cs-row,.cc,.tr,.yt-th,.rc,.slot,.fc',lh=null;
  document.addEventListener('pointerover',function(e){if(e.pointerType!=='mouse')return;var t=e.target.closest&&e.target.closest(HS);if(!t||t===lh)return;lh=t;SND.play('hover')});
  document.addEventListener('pointerout',function(e){if(e.pointerType!=='mouse')return;if(lh&&!(e.relatedTarget&&lh.contains(e.relatedTarget)))lh=null});
  document.addEventListener('click',function(e){if(e.target.closest('#snd'))return;var t=e.target.closest('a,button,.cs-row,.yt-th,.rc,.slot,.tr,.cc');SND.play(t?(t.getAttribute('data-sound')||'click'):'pop')});
})();
/* ---------- cases ---------- */
var P=[
 {s:'kawache',slug:'kawache-hamburgueria-demo',n:'Kawache',t:'sys',live:1,c:{pt:'Hamburgueria · Sistema de pedidos',en:'Burger joint · Ordering system',es:'Hamburguesería · Sistema de pedidos'},d:{pt:'Cardápio, pedido por QR de mesa e delivery, com painel da equipe: fila por etapas, balcão, PDV, mesas com QR, promoções, faturamento e impressão de ticket 80 mm.',en:'Menu, table-QR ordering and delivery, with a staff panel: stage queue, counter, POS, QR tables, promos, revenue and 80 mm ticket printing.',es:'Menú, pedido por QR de mesa y delivery, con panel del equipo: cola por etapas, mostrador, POS, mesas con QR, promos, facturación e impresión de ticket 80 mm.'}},
 {s:'porto',slug:'boteco-porto-ferreiro',u:'https://boteco-porto-ferreiro.vercel.app/unidades/porto-ferreiro/cardapio',n:'Boteco Porto Ferreiro',t:'sys',live:1,c:{pt:'Boteco · Cardápio com pedido por QR',en:'Bar & kitchen · QR table ordering',es:'Boteco · Menú con pedido por QR'},d:{pt:'Cardápio editorial em papel claro e serifa, pedido por QR da mesa, horários separados de bar e cozinha e painel da equipe com fila, mesas e faturamento.',en:'Editorial menu on paper-white serif, table-QR ordering, separate bar and kitchen hours and a staff panel with queue, tables and revenue.',es:'Menú editorial en papel claro y serif, pedido por QR de mesa, horarios separados de bar y cocina y panel del equipo con cola, mesas y facturación.'}},
 {s:'thiago',slug:'portfolio-thiago',n:'Portfólio Pessoal',k:1,p:OLD+'5-thiago.jpg',c:{pt:'Editor de vídeo · Portfólio',en:'Video editor · Portfolio',es:'Editor de video · Portafolio'},d:{pt:'Portfólio para editor de vídeo e designer: trabalhos para creators, showreel, empresas atendidas e briefing direto.',en:'Portfolio for a video editor and designer: creator work, showreel, clients served and a direct briefing form.',es:'Portafolio para editor de video y diseñador: trabajos para creators, showreel, empresas atendidas y briefing directo.'}},
 {s:'wrs',slug:'wrs-barber-previa',n:'WRS Barber',k:2,c:{pt:'Barbearia · Conceito + e-mail',en:'Barbershop · Concept + email',es:'Barbería · Concepto + email'},d:{pt:'Agendamento de ponta a ponta: horários livres lidos da Google Agenda e confirmação por email.',en:'End-to-end booking: free slots read from Google Calendar, with email confirmation.',es:'Agenda de punta a punta: horarios libres leídos de Google Calendar y confirmación por email.'}},
 {s:'petvida',slug:'pet-vida-previa',n:'Pet Vida',k:3,c:{pt:'Banho e tosa · Agenda + conceito',en:'Pet grooming · Booking + concept',es:'Peluquería canina · Agenda + concepto'},d:{pt:'Identidade azul e amarela do Instagram e agendamento em 5 passos integrado à Google Agenda.',en:'Blue and yellow brand from their Instagram, with a 5-step booking tied to Google Calendar.',es:'Identidad azul y amarilla de su Instagram y agenda en 5 pasos integrada a Google Calendar.'}},
 {s:'rockmyburger',slug:'rock-my-burger-previa',n:'Rock My Burger',k:3,c:{pt:'Hamburgueria · Cardápio digital',en:'Burger joint · Digital menu',es:'Hamburguesería · Menú digital'},d:{pt:'Cardápio com 40 itens reais, duas unidades e pedido montado direto para o WhatsApp da loja.',en:'Menu with 40 real items, two locations and the order sent straight to the store on WhatsApp.',es:'Menú con 40 ítems reales, dos sucursales y pedido enviado directo al WhatsApp de la tienda.'}},
 {s:'overspeed',slug:'overspeed-previa',n:'Overspeed',k:3,c:{pt:'Automotivo · Institucional',en:'Automotive · Institutional',es:'Automotriz · Institucional'},d:{pt:'Site de alto impacto para reprogramação de ECU e preparação de motores, com galeria.',en:'High-impact site for ECU tuning and engine prep, with a gallery.',es:'Sitio de alto impacto para reprogramación de ECU y preparación de motores, con galería.'}},
 {s:'astux',slug:'astux-previa',n:'ASTUX',k:2,c:{pt:'Estética automotiva',en:'Auto detailing',es:'Estética automotriz'},d:{pt:'Site escuro e cinematográfico com fotos reais e chamada direta para o orçamento.',en:'Dark, cinematic site with real photos and a direct call to request a quote.',es:'Sitio oscuro y cinematográfico con fotos reales y llamada directa al presupuesto.'}},
 {s:'fisionec',slug:'fisionec-previa',n:'Fisionec',k:2,c:{pt:'Clínica · Institucional',en:'Clinic · Institutional',es:'Clínica · Institucional'},d:{pt:'Site institucional para clínica de fisioterapia e núcleo de ensino, com tipografia editorial.',en:'Institutional site for a physiotherapy clinic and training school, with editorial type.',es:'Sitio institucional para clínica de fisioterapia y centro de enseñanza, con tipografía editorial.'}}
];
var D0=window.D;
D0.pt.cs_open='Abrir case';D0.pt.cs_vid='Vídeo';D0.pt.cs_live='Ao vivo';D0.pt.cs_desk='Desktop';D0.pt.cs_mob='Celular';D0.pt.cs_close='Fechar';D0.pt.cs_next='Próximo case';D0.pt.cs_ld='Carregando o site…';D0.pt.tag_sys='Sistema';D0.pt.cs_hint='Passe o mouse e clique para abrir cada case';D0.pt.snd='Som';
D0.en.cs_open='Open case';D0.en.cs_vid='Video';D0.en.cs_live='Live';D0.en.cs_desk='Desktop';D0.en.cs_mob='Mobile';D0.en.cs_close='Close';D0.en.cs_next='Next case';D0.en.cs_ld='Loading the site…';D0.en.tag_sys='System';D0.en.cs_hint='Hover and click to open each case';D0.en.snd='Sound';
D0.es.cs_open='Abrir caso';D0.es.cs_vid='Video';D0.es.cs_live='En vivo';D0.es.cs_desk='Desktop';D0.es.cs_mob='Celular';D0.es.cs_close='Cerrar';D0.es.cs_next='Próximo caso';D0.es.cs_ld='Cargando el sitio…';D0.es.tag_sys='Sistema';D0.es.cs_hint='Pasa el mouse y haz clic para abrir cada caso';D0.es.snd='Sonido';
function loadJs(slug,k0,cb){
  window.__W=window.__W||{};if(window.__W[slug])return cb();var k=0;
  (function nx(){k++;if(k>k0){window.__W[slug]=(window.__C||{})[slug];return cb()}js(OLD+'v-'+slug+'-'+k+'.js',nx)})();
}
var list=$('#cs-list'),fl=$('#cs-float'),cs=$('#case'),cur=-1,hov=-1,mode='video',dev='desk';
function pz(i){return P[i].p||(window.__PX&&window.__PX[P[i].s])||(window.__P&&window.__P[P[i].s])||''}
function urlOf(p){return p.u||(BASE+p.slug+'/')}
var csIO=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');csIO.unobserve(e.target)}})},{threshold:.15});
var rows=P.map(function(p,i){
  var r=document.createElement('button');r.className='cs-row cs-rv';r.setAttribute('data-cur',i);r.setAttribute('data-sound','open');
  r.innerHTML='<span class="cs-n">0'+(i+1)+'</span><span class="cs-nm"></span><span class="cs-c"></span><span class="cs-th"><img alt="" decoding="async"/></span><u>↗</u>';
  r.querySelector('.cs-nm').textContent=p.n;
  r.addEventListener('click',function(e){openCase(i,e.clientX||innerWidth/2,e.clientY||innerHeight/2)});
  r.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'){if(!fon){fx=tx=e.clientX;fy=ty=e.clientY;fon=true}hov=i;showFl(i)}});
  list.appendChild(r);csIO.observe(r);r.style.setProperty('--dl',(i%4*.07)+'s');
  var f=document.createElement('i');if(p.k)f.innerHTML='<video muted loop playsinline preload="none"></video>';else f.className='pan';fl.appendChild(f);return r});
function fillPosters(){rows.forEach(function(r,i){var u=pz(i);if(u){r.querySelector('img').src=u;fl.children[i].style.backgroundImage='url("'+u+'")'}})}
js(OLD+'posters2.js',function(){js('px.js?v=1',fillPosters)});
list.addEventListener('pointerleave',function(){hov=-1;fon=false;fl.classList.remove('on');[].forEach.call(fl.querySelectorAll('video'),function(v){v.pause()})});
var fx=0,fy=0,tx=0,ty=0,frot=0,fon=false;
function flVid(i){var c=fl.children[i],v=c.querySelector('video'),p=P[i];if(!v)return;
  var play=function(){if(hov!==i)return;v.play().then(function(){c.classList.add('ready')}).catch(function(){})};
  if(v.src){play();return}
  loadJs(p.s,p.k,function(){var u=window.__W[p.s];if(!u)return;v.src=u;v.addEventListener('loadeddata',play,{once:true});v.load()})}
function showFl(i){[].forEach.call(fl.children,function(c,k){c.classList.toggle('on',k===i);var v=c.querySelector('video');if(v&&k!==i)v.pause()});fl.classList.add('on');flVid(i)}
if(matchMedia('(pointer:fine)').matches){
  list.addEventListener('pointermove',function(e){tx=e.clientX;ty=e.clientY});
  (function f(){var dx=tx-fx;fx+=dx*.14;fy+=(ty-fy)*.14;frot+=((Math.max(-12,Math.min(12,dx*.18)))-frot)*.15;
    fl.style.transform='translate('+(fx).toFixed(1)+'px,'+(fy).toFixed(1)+'px) translate(34px,-50%) rotate('+frot.toFixed(2)+'deg)';requestAnimationFrame(f)})();
}
/* case overlay */
var cV=$('#cf-view'),cInfo=$('#cs-info'),cStage=$('.cf'),cTag=$('#cs-tag'),lastF=null,ifr=null,vdo=null;
function tagOf(p){return p.t==='sys'?window.D[lang].tag_sys:window.D[lang].tag}
function textCase(){
  if(cur<0)return;var D=window.D[lang],p=P[cur],n=P.length,nx=P[(cur+1)%n];
  $('#cs-idx').innerHTML='<b>0'+(cur+1)+'</b> '+D.of+' 0'+n;
  $('#cs-name').textContent=p.n;$('#cs-cat').textContent=p.c[lang];$('#cs-desc').textContent=p.d[lang];cTag.textContent=tagOf(p);
  var s=$('#cs-site');s.innerHTML=D.visit+' <i>↗</i>';s.href=urlOf(p);
  $('#cf-url').textContent=urlOf(p).replace(/^https?:\/\//,'');
  $('#cs-nx').innerHTML='<small>'+D.cs_next+'</small><b>'+nx.n+'</b><i>→</i>';
  $('[data-m=video]').textContent=D.cs_vid;$('[data-m=live]').textContent=D.cs_live;$('[data-d=desk]').textContent=D.cs_desk;$('[data-d=mob]').textContent=D.cs_mob;
  $('#cs-x').setAttribute('aria-label',D.cs_close);
  $('#cs-ld').textContent=D.cs_ld;
}
function fit(){
  if(!ifr)return;var w=cV.clientWidth,h=cV.clientHeight,fw,fh,sc,wr=$('#cf-live');
  if(dev==='desk'){fw=1280;sc=w/fw;fh=h/sc;wr.style.cssText='left:0;top:0;width:'+w+'px;height:'+h+'px;border-radius:0';ifr.style.cssText='width:'+fw+'px;height:'+fh+'px;transform:scale('+sc+')'}
  else{fw=390;fh=844;sc=Math.min((w-24)/fw,(h-24)/fh);var pw=fw*sc,ph=fh*sc;wr.style.cssText='left:'+((w-pw)/2)+'px;top:'+((h-ph)/2)+'px;width:'+pw+'px;height:'+ph+'px;border-radius:'+(28*sc+6)+'px';ifr.style.cssText='width:'+fw+'px;height:'+fh+'px;transform:scale('+sc+')'}
}
addEventListener('resize',fit);
function setMode(m){
  var p=P[cur];if(m==='video'&&!p.k)m='live';mode=m;
  $$('[data-m]').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-m')===m);if(b.getAttribute('data-m')==='video')b.style.display=p.k?'':'none'});
  $$('[data-d]').forEach(function(b){b.disabled=m!=='live';b.classList.toggle('on',b.getAttribute('data-d')===dev&&m==='live')});
  cV.setAttribute('data-mode',m);cV.setAttribute('data-dev',dev);
  var lv=$('#cf-live'),vb=$('#cf-vid');ifr=null;lv.innerHTML='';vb.innerHTML='';
  if(m==='video'){
    var u=pz(cur);vb.innerHTML=(u?'<img alt="" src="'+u+'"/>':'')+'<video muted loop playsinline preload="auto"></video>';var v=vb.querySelector('video');vdo=v;var i0=cur;
    loadJs(p.s,p.k,function(){if(cur!==i0||!window.__W[p.s])return;v.src=window.__W[p.s];v.addEventListener('loadeddata',function(){v.classList.add('ready');v.play().catch(function(){})},{once:true});v.load()});
  }else{
    vdo=null;ifr=document.createElement('iframe');ifr.className='cf-if';ifr.title=p.n;ifr.setAttribute('loading','eager');ifr.setAttribute('referrerpolicy','no-referrer');ifr.src=urlOf(p);
    ifr.addEventListener('load',function(){cV.classList.add('loaded')});cV.classList.remove('loaded');lv.appendChild(ifr);fit();
  }
}
function openCase(i,x,y){
  var first=cur<0&&!cs.classList.contains('open');cur=i;lastF=document.activeElement;
  if(x!=null)cs.style.setProperty('--ox',x+'px'),cs.style.setProperty('--oy',y+'px');
  textCase();dev='desk';setMode(P[i].k?'video':'live');
  cs.removeAttribute('inert');cs.setAttribute('aria-hidden','false');cs.classList.add('open');h.classList.add('lock');
  if(first||true){cs.scrollTop=0}
  setTimeout(function(){$('#cs-x').focus({preventScroll:true})},60);
}
function swapCase(d){var n=P.length,i=((cur+d)%n+n)%n;cs.classList.add('swap');SND.play('select');
  setTimeout(function(){cur=i;textCase();dev='desk';setMode(P[i].k?'video':'live');cs.scrollTop=0;cs.classList.remove('swap')},260)}
function closeCase(){if(!cs.classList.contains('open'))return;cs.classList.remove('open');cs.setAttribute('aria-hidden','true');cs.setAttribute('inert','');h.classList.remove('lock');SND.play('close');
  var v=cV.querySelector('video');if(v)v.pause();setTimeout(function(){if(!cs.classList.contains('open')){$('#cf-live').innerHTML='';$('#cf-vid').innerHTML='';ifr=null;cur=-1}},700);if(lastF&&lastF.focus)lastF.focus({preventScroll:true})}
$('#cs-x').addEventListener('click',closeCase);
$('#cs-nx').addEventListener('click',function(){swapCase(1)});$('#cs-pv').addEventListener('click',function(){swapCase(-1)});$('#cs-nt').addEventListener('click',function(){swapCase(1)});
$$('[data-m]').forEach(function(b){b.addEventListener('click',function(){SND.play('select');setMode(b.getAttribute('data-m'))})});
$$('[data-d]').forEach(function(b){b.addEventListener('click',function(){if(b.disabled)return;SND.play('select');dev=b.getAttribute('data-d');setMode('live')})});
document.addEventListener('keydown',function(e){if(!cs.classList.contains('open'))return;if(e.key==='Escape')closeCase();else if(e.key==='ArrowRight')swapCase(1);else if(e.key==='ArrowLeft')swapCase(-1);
  else if(e.key==='Tab'){var f=$$('button:not([disabled]):not([style*="display: none"]),a[href]',cs).filter(function(x){return x.offsetParent});if(!f.length)return;var a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
var tsx=null;cs.addEventListener('touchstart',function(e){tsx=e.touches[0].clientX},{passive:true});
cs.addEventListener('touchend',function(e){if(tsx===null||e.target.closest('.cf-view'))return;var d=e.changedTouches[0].clientX-tsx;tsx=null;if(Math.abs(d)>70)swapCase(d<0?1:-1)},{passive:true});
function text(){var D=window.D[lang];rows.forEach(function(r,i){r.querySelector('.cs-c').textContent=P[i].c[lang]});$('#cs-hint').textContent=D.cs_hint;textCase();$('#snd').setAttribute('title',D.snd)}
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
function mkSw(sel,o,p,n){var s=new Swiper(sel,Object.assign({speed:550,grabCursor:true,spaceBetween:14,watchOverflow:true,slidesPerView:'auto'},o));$(p).onclick=function(){s.slidePrev()};$(n).onclick=function(){s.slideNext()};swps.push(s);s.on('slideChange',function(){SND.play('tick')});return s}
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
var rvSel='.sh,.tr,.hero-btns,.sub,.avail,.note,.sub-h,.mo-wrap,#yt-sw,#rl-sw,#ch-cards>*,#ig-cards>*,.sw-nav,footer>*,.hero-r .photo-wrap';
  $$(rvSel).forEach(function(el){el.classList.add('rv');var sib=el.parentNode.querySelectorAll(':scope>.rv'),i=[].indexOf.call(sib,el);el.style.setProperty('--dl',(Math.max(0,i)%5*.09)+'s');rvIO.observe(el)});
  /* particulas ao clicar */
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&Element.prototype.animate){
    document.addEventListener('click',function(e){if(e.target.closest('a,button,input,select,textarea,label,iframe,.swiper-pagination,.cs,.case'))return;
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
applyLang(lang);text();
/* ---------- interatividade extra ---------- */
(function(){
  var fine=matchMedia('(pointer:fine)').matches,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  /* cursor customizado */
  if(fine&&!rm){
    var dot=document.createElement('div'),ring=document.createElement('div');dot.id='cur-d';ring.id='cur';ring.innerHTML='<span></span>';
    document.body.appendChild(ring);document.body.appendChild(dot);h.classList.add('has-cur');
    var mx=-100,my=-100,rx=-100,ry=-100,lab=ring.firstChild;
    addEventListener('pointermove',function(e){mx=e.clientX;my=e.clientY;dot.style.transform='translate('+mx+'px,'+my+'px)';h.classList.remove('cur-off')},{passive:true});
    (function f(){rx+=(mx-rx)*.18;ry+=(my-ry)*.18;ring.style.transform='translate('+rx.toFixed(1)+'px,'+ry.toFixed(1)+'px)';requestAnimationFrame(f)})();
    var LB=[['.cs-row','cs_open'],['.yt-th','play'],['.rc','reel'],['.sw','drag'],['.slot.has','drag']];
    document.addEventListener('pointerover',function(e){var t=e.target;if(!t.closest)return;
      if(t.closest('.cf-live,iframe')){h.classList.add('cur-off');return}h.classList.remove('cur-off');
      var st='',txt='';
      if(t.closest('.cs-row')){st='view';txt=window.D[lang].cs_open}
      else if(t.closest('.yt-th')){st='view';txt='Play'}
      else if(t.closest('.rc')){st='view';txt=window.D[lang].reel}
      else if(t.closest('.sw')){st='drag';txt='‹ ›'}
      else if(t.closest('a,button,.cc,.tr')){st='link'}
      ring.setAttribute('data-s',st);lab.textContent=txt});
    document.addEventListener('pointerdown',function(){ring.classList.add('dn')});addEventListener('pointerup',function(){ring.classList.remove('dn')});
    document.documentElement.addEventListener('mouseleave',function(){h.classList.add('cur-off')});
  }
  if(rm)return;
  /* tilt + spotlight */
  if(fine){
    var TS='.yc,.rc,.cc,.slot.has,.tr';
    document.addEventListener('pointermove',function(e){var t=e.target.closest&&e.target.closest(TS);if(!t)return;var r=t.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;
      t.style.setProperty('--mx',(px*100)+'%');t.style.setProperty('--my',(py*100)+'%');
      if(t.classList.contains('tr'))return;
      t.style.transform='perspective(800px) rotateX('+((.5-py)*7).toFixed(2)+'deg) rotateY('+((px-.5)*9).toFixed(2)+'deg) translateY(-4px)'});
    document.addEventListener('pointerout',function(e){var t=e.target.closest&&e.target.closest(TS);if(!t||t.contains(e.relatedTarget))return;t.style.transform=''});
    /* botoes magneticos */
    var MS='.btn,.cta,.wk-arrow,.theme,#snd,#totop,.fab';
    document.addEventListener('pointermove',function(e){var t=e.target.closest&&e.target.closest(MS);if(!t)return;var r=t.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);t.style.translate=(dx*.22).toFixed(1)+'px '+(dy*.3).toFixed(1)+'px'});
    document.addEventListener('pointerout',function(e){var t=e.target.closest&&e.target.closest(MS);if(t&&!t.contains(e.relatedTarget))t.style.translate=''});
    /* hero: foto inclina com o mouse */
    var pw=$('.photo-wrap'),hero=$('.hero');
    if(pw&&hero){var tx=0,ty=0,cx=0,cy=0;hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect();tx=(e.clientX-r.left)/r.width-.5;ty=(e.clientY-r.top)/r.height-.5});
      hero.addEventListener('pointerleave',function(){tx=ty=0});
      (function f(){cx+=(tx-cx)*.08;cy+=(ty-cy)*.08;pw.style.transform='perspective(1000px) rotateY('+(cx*14).toFixed(2)+'deg) rotateX('+(-cy*12).toFixed(2)+'deg)';
        var im=pw.querySelector('.photo-frame img');if(im)im.style.transform='translate('+(cx*-16).toFixed(1)+'px,'+(cy*-12).toFixed(1)+'px) scale(1.06)';
        var bg=pw.querySelector('.photo-bg');if(bg)bg.style.translate=(cx*28).toFixed(1)+'px '+(cy*22).toFixed(1)+'px';requestAnimationFrame(f)})()}
  }
  /* titulos de secao: letras sobem em mascara */
  function split(el){if(el.getAttribute('data-sp')==='1')return;var tx=el.textContent;el.textContent='';var i=0;
    tx.split(' ').forEach(function(w,wi){var ws=document.createElement('span');ws.className='w';[].forEach.call(w,function(c){var s=document.createElement('span');s.className='ch';s.textContent=c;s.style.setProperty('--ci',i++);ws.appendChild(s)});el.appendChild(ws);if(wi<tx.split(' ').length-1)el.appendChild(document.createTextNode(' '))});el.setAttribute('data-sp','1')}
  function splitAll(){$$('.sh h2').forEach(function(el){el.removeAttribute('data-sp');split(el)})}
  document.addEventListener('langchange',function(){setTimeout(splitAll,0)});setTimeout(splitAll,0);
  /* scroll: progresso por elemento (--p) */
  var sp=$$('.sh,.mo-wrap,.cs,#yt-sw,#rl-sw'),tk=0;
  function onS(){tk=0;var vh=innerHeight;sp.forEach(function(el){var r=el.getBoundingClientRect(),p=1-Math.min(1,Math.max(0,(r.top+r.height*.2)/(vh*1.0)));el.style.setProperty('--p',p.toFixed(3))});
    var hr=$('.hero'),y=Math.min(1,scrollY/(innerHeight*.9));if(hr){hr.style.setProperty('--hp',y.toFixed(3))}}
  addEventListener('scroll',function(){if(!tk)tk=requestAnimationFrame(onS)},{passive:true});addEventListener('resize',onS);onS();
})();

})();
