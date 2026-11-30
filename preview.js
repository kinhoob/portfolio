/* CTA da navbar: "Solicitar uma prévia do meu site" abre o WhatsApp com mensagem pronta */
(function(){
var NUM='5581983656583';
var X={
 pt:{l:'Solicitar uma prévia do meu site',s:'Prévia',m:'Oi Marco! Vi seu portfólio e quero uma prévia do site do meu negócio. Meu negócio é: '},
 en:{l:'Request a preview of my site',s:'Preview',m:'Hi Marco! I saw your portfolio and I would like a preview of a website for my business. My business is: '},
 es:{l:'Solicitar una vista previa de mi sitio',s:'Muestra',m:'¡Hola Marco! Vi tu portafolio y quiero una vista previa del sitio de mi negocio. Mi negocio es: '}
};
if(typeof T!=='undefined'){['pt','en','es'].forEach(function(k){if(T[k]){T[k].nav_cta=X[k].l;T[k].nav_cta_s=X[k].s;}});}
function lang(){try{var l=localStorage.getItem('md-lang');return X[l]?l:'pt'}catch(e){return 'pt'}}
function href(){return 'https://wa.me/'+NUM+'?text='+encodeURIComponent(X[lang()].m);}
var ICON='<svg viewBox="0 0 24 24"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.8 14.07c-.25.69-1.44 1.32-1.98 1.37-.5.05-.97.23-3.27-.68-2.77-1.09-4.54-3.93-4.68-4.11-.14-.18-1.12-1.49-1.12-2.84s.71-2.02.96-2.29c.25-.27.55-.34.73-.34h.52c.17 0 .39-.06.61.46.23.54.77 1.89.84 2.03.07.14.11.3.02.48-.09.18-.14.3-.27.46-.14.16-.29.35-.41.47-.14.14-.28.29-.12.57.16.27.71 1.17 1.53 1.9 1.05.93 1.94 1.22 2.21 1.36.27.14.43.11.59-.07.16-.18.68-.79.86-1.07.18-.27.36-.23.61-.14.25.09 1.59.75 1.86.89.27.14.45.2.52.32.07.11.07.66-.18 1.35z"/></svg>';
function mk(){var a=document.createElement('a');a.className='nav-cta';a.target='_blank';a.rel='noopener';a.href=href();var x=X[lang()];
a.innerHTML=ICON+'<span class="cta-l lang-el" data-key="nav_cta">'+x.l+'</span><span class="cta-s lang-el" data-key="nav_cta_s">'+x.s+'</span>';
['click','mouseenter','focus','touchstart'].forEach(function(ev){a.addEventListener(ev,function(){a.href=href();},{passive:true});});return a;}
var ctrl=document.querySelector('.nav-ctrl'),links=document.getElementById('nav-links');
if(ctrl)ctrl.insertBefore(mk(),ctrl.firstChild);
if(links){var li=document.createElement('li');li.className='nav-cta-li';li.appendChild(mk());links.appendChild(li);}
document.querySelectorAll('.nav-cta').forEach(function(a){a.querySelector('.cta-l').textContent=X[lang()].l;a.querySelector('.cta-s').textContent=X[lang()].s;});
document.querySelectorAll('[data-lang-switch]').forEach(function(x){x.addEventListener('click',function(){setTimeout(function(){document.querySelectorAll('.nav-cta').forEach(function(a){a.href=href()})},1600);});});
})();

/* Traducao completa: textos extras, placeholders, titulo e data-lang (usado pela vitrine) */
(function(){
var E={
 pt:{in_port:'Portfólio',in_sub:'Desenvolvedor Full Stack · Sites que vendem',avail_sub:'Respondo em até 24h',f_email:'Email',ph_email:'seu@email.com',ph_msg:'Conte sobre o seu projeto...',doc_title:'Marco Davi — Desenvolvedor Full Stack'},
 en:{in_port:'Portfolio',in_sub:'Full Stack Developer · Websites that sell',avail_sub:'I reply within 24h',f_email:'Email',ph_email:'you@email.com',ph_msg:'Tell me about your project...',doc_title:'Marco Davi — Full Stack Developer'},
 es:{in_port:'Portafolio',in_sub:'Desarrollador Full Stack · Sitios que venden',avail_sub:'Respondo en hasta 24h',f_email:'Correo',ph_email:'tu@correo.com',ph_msg:'Cuéntame sobre tu proyecto...',doc_title:'Marco Davi — Desarrollador Full Stack'}
};
['pt','en','es'].forEach(function(k){if(T[k])Object.assign(T[k],E[k]);});
function ph(l){var t=T[l]||T.pt,a=document.getElementById('f-email'),b=document.getElementById('f-msg');
 if(a)a.placeholder=t.ph_email;if(b)b.placeholder=t.ph_msg;document.title=t.doc_title;}
var _f=finishLang;
finishLang=function(l){_f(l);document.documentElement.setAttribute('data-lang',l);ph(l);};
renderText(lang);finishLang(lang);
})();
