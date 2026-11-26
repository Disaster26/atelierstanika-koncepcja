// menu, nagłówek, karuzele, mapy
(function(){
  var b=document.body,hdr=document.querySelector('header'),burger=document.querySelector('.burger');
  burger.addEventListener('click',function(){
    var o=b.classList.toggle('menu-otwarte');
    burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Zamknij menu':'Otwórz menu');
  });
  document.querySelectorAll('#menu a').forEach(function(a){a.addEventListener('click',function(){b.classList.remove('menu-otwarte');burger.setAttribute('aria-expanded','false');});});
  var cien=function(){hdr.classList.toggle('cien',scrollY>8);};
  addEventListener('scroll',cien,{passive:true});cien();

  // przeciąganie myszą
  document.querySelectorAll('.karuzela').forEach(function(k){
    var start=0,sl=0,wcisk=false,ruch=false;
    k.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;wcisk=true;ruch=false;start=e.clientX;sl=k.scrollLeft;});
    addEventListener('pointermove',function(e){if(!wcisk)return;var d=e.clientX-start;if(Math.abs(d)>5){ruch=true;k.classList.add('ciagnie');}k.scrollLeft=sl-d;});
    addEventListener('pointerup',function(){if(!wcisk)return;wcisk=false;k.classList.remove('ciagnie');});
    k.addEventListener('click',function(e){if(ruch){e.preventDefault();e.stopPropagation();ruch=false;}},true);
    k.addEventListener('dragstart',function(e){e.preventDefault();});
  });
  document.querySelectorAll('.strzalki button').forEach(function(btn){
    btn.addEventListener('click',function(){var k=document.getElementById(btn.dataset.cel),el=k.firstElementChild;k.scrollBy({left:(el.offsetWidth+24)*btn.dataset.kier,behavior:'smooth'});});
  });

  // mapy Google przy przewinięciu
  var mapy=document.querySelectorAll('[data-mapa]');
  var wstaw=function(m){if(m.firstChild)return;var f=document.createElement('iframe');f.loading='lazy';f.title='Mapa: '+m.dataset.mapa;f.referrerPolicy='no-referrer-when-downgrade';f.src='https://www.google.com/maps?q='+encodeURIComponent(m.dataset.mapa)+'&output=embed';m.appendChild(f);};
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(w){w.forEach(function(x){if(x.isIntersecting){wstaw(x.target);io.unobserve(x.target);}});},{rootMargin:'300px'});mapy.forEach(function(m){io.observe(m);});}
  else mapy.forEach(wstaw);
  var r=document.getElementById('rok');if(r)r.textContent=new Date().getFullYear();
})();
