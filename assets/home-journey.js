/* Keyboard-accessible, user-controlled specialty navigator. No autoplay. */
(function(){
  function initSpecialties(){
    const studio=document.querySelector('[data-care-studio]');
    if(!studio)return;
    const tabs=Array.from(studio.querySelectorAll('[data-care-tab]'));
    const panels=Array.from(studio.querySelectorAll('[data-care-panel]'));
    const nav=studio.querySelector('.care-tablist');
    if(tabs.length!==3||panels.length!==3||!nav)return;
    nav.setAttribute('role','tablist');
    tabs.forEach(tab=>{tab.setAttribute('role','tab');tab.setAttribute('aria-controls','care-'+tab.dataset.careTab)});
    panels.forEach(panel=>{panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby','tab-'+panel.dataset.carePanel)});
    function activate(key,focus){
      const current=tabs.find(tab=>tab.dataset.careTab===key);if(!current)return;
      tabs.forEach(tab=>{const active=tab===current;tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1});
      panels.forEach(panel=>{panel.hidden=panel.dataset.carePanel!==key});
      if(focus)current.focus({preventScroll:true});
    }
    function fromHash(){const key=location.hash.replace(/^#care-/,'');if(tabs.some(tab=>tab.dataset.careTab===key))activate(key,false)}
    tabs.forEach((tab,index)=>{tab.addEventListener('click',e=>{e.preventDefault();activate(tab.dataset.careTab,false)});tab.addEventListener('keydown',e=>{let next=index;if(e.key==='ArrowRight'||e.key==='ArrowDown')next=(index+1)%tabs.length;else if(e.key==='ArrowLeft'||e.key==='ArrowUp')next=(index+tabs.length-1)%tabs.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=tabs.length-1;else if(e.key===' '||e.key==='Enter'){e.preventDefault();activate(tab.dataset.careTab,false);return}else return;e.preventDefault();activate(tabs[next].dataset.careTab,true)})});
    document.querySelectorAll('[data-care-shortcut]').forEach(link=>link.addEventListener('click',e=>{e.preventDefault();activate(link.dataset.careShortcut,false);document.getElementById('care-journey').scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})}));
    studio.classList.add('is-enhanced');activate('obstetrics',false);fromHash();window.addEventListener('hashchange',fromHash);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initSpecialties);else initSpecialties();
})();

/* Click-to-play hospital videos and a locally filtered chamber directory. */
(function(){
  function initPatientSections(){
    document.querySelectorAll('[data-patient-video]').forEach(link=>{
      link.addEventListener('click',event=>{
        if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
        const id=link.dataset.patientVideo;
        if(!/^[A-Za-z0-9_-]{11}$/.test(id))return;
        event.preventDefault();
        const frame=document.createElement('iframe');
        frame.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0';
        frame.title=link.getAttribute('aria-label')||'Patient testimonial video';
        frame.allow='accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';
        frame.referrerPolicy='strict-origin-when-cross-origin';
        frame.allowFullscreen=true;
        link.replaceWith(frame);frame.focus();
      });
    });
    const finder=document.querySelector('.visit-finder');if(!finder)return;
    const filters=Array.from(finder.querySelectorAll('[data-visit-filter]'));
    const cards=Array.from(finder.querySelectorAll('[data-visit-area]'));
    function filter(key){
      filters.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.visitFilter===key)));
      cards.forEach(card=>card.hidden=key!=='all'&&card.dataset.visitArea!==key);
    }
    filters.forEach(button=>button.addEventListener('click',()=>filter(button.dataset.visitFilter)));
    filter('Kalyani');
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initPatientSections);else initPatientSections();
})();
