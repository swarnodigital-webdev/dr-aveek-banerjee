/* Accessible, manually controlled, touch-friendly photo carousel. */
(function(){
  'use strict';
  document.querySelectorAll('[data-home-clinical]').forEach(function(root){
    const track=root.querySelector('[data-hc-track]');
    const slides=Array.from(track.querySelectorAll('.hc-slide'));
    const controls=root.querySelector('[data-hc-controls]');
    const thumbs=Array.from(root.querySelectorAll('[data-hc-slide]'));
    const count=root.querySelector('[data-hc-count]');
    const prev=root.querySelector('[data-hc-prev]');
    const next=root.querySelector('[data-hc-next]');
    if(!track||!slides.length||thumbs.length!==slides.length||!controls||!count||!prev||!next)return;
    let active=0,queued=false;
    const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
    function format(n){return String(n).padStart(2,'0');}
    function render(i){
      if(i===active&&count.textContent===format(i+1)+' / '+format(slides.length))return;
      active=i;
      count.textContent=format(i+1)+' / '+format(slides.length);
      thumbs.forEach(function(button,index){button.setAttribute('aria-pressed',String(index===i));});
    }
    function go(i){
      const target=(i+slides.length)%slides.length;
      track.scrollTo({left:slides[target].offsetLeft-slides[0].offsetLeft,behavior:motion.matches?'auto':'smooth'});
      render(target);
    }
    function sync(){
      if(queued)return;
      queued=true;
      requestAnimationFrame(function(){
        queued=false;
        const width=track.clientWidth;
        if(width>0)render(Math.max(0,Math.min(slides.length-1,Math.round(track.scrollLeft/width))));
      });
    }
    prev.addEventListener('click',function(){go(active-1);});
    next.addEventListener('click',function(){go(active+1);});
    thumbs.forEach(function(button,index){button.addEventListener('click',function(){go(index);});});
    track.addEventListener('scroll',sync,{passive:true});
    track.addEventListener('keydown',function(event){
      if(event.target!==track)return;
      if(event.key==='ArrowLeft'){event.preventDefault();go(active-1);}
      else if(event.key==='ArrowRight'){event.preventDefault();go(active+1);}
      else if(event.key==='Home'){event.preventDefault();go(0);}
      else if(event.key==='End'){event.preventDefault();go(slides.length-1);}
    });
    controls.hidden=false;
    root.classList.add('is-enhanced');
    sync();
  });
})();
