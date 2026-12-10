(function(){
  var nav=document.getElementById('nav');
  function onScroll(){nav.classList.toggle('is-stuck',window.scrollY>24)}
  onScroll();window.addEventListener('scroll',onScroll,{passive:true});
  var els=document.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches){
    els.forEach(function(e){e.classList.add('in')});return;
  }
  document.documentElement.classList.add('js');
  var io=new IntersectionObserver(function(es){
    es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}});
  },{rootMargin:'0px 0px -8% 0px',threshold:.08});
  els.forEach(function(e,i){io.observe(e)});
})();
