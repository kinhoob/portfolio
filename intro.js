(function(){
  var h=document.documentElement,el=document.getElementById('intro');
  if(!el){h.classList.remove('intro-lock');return;}
  if(!h.classList.contains('intro-lock')){el.remove();return;}
  var num=document.getElementById('in-num'),fill=document.getElementById('in-fill');
  var done=false;
  function finish(){
    if(done)return;done=true;
    try{sessionStorage.setItem('introSeen','1')}catch(e){}
    el.classList.add('out');
    setTimeout(function(){h.classList.remove('intro-lock')},550);
    setTimeout(function(){el.remove()},1400);
  }
  var T=2000,t0=null;
  function ease(x){return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}
  function tick(ts){
    if(t0===null)t0=ts;
    var p=Math.min((ts-t0)/T,1),e=ease(p);
    num.textContent=Math.round(e*100);
    fill.style.transform='scaleX('+e+')';
    if(p<1)requestAnimationFrame(tick);else setTimeout(finish,250);
  }
  requestAnimationFrame(tick);
  setTimeout(finish,5000);
})();
