(function(){
"use strict";
const menu=document.querySelector(".menu-toggle"),nav=document.getElementById("home3-nav");
if(menu&&nav){const close=()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.textContent="Menu ☰"};menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.textContent=open?"Close ×":"Menu ☰"});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",close));document.addEventListener("keydown",e=>{if(e.key==="Escape")close()})}
const filters=Array.from(document.querySelectorAll("[data-visit-filter]")),cards=Array.from(document.querySelectorAll("[data-visit-area]"));
filters.forEach(button=>button.addEventListener("click",()=>{const key=button.dataset.visitFilter;filters.forEach(b=>b.setAttribute("aria-pressed",String(b===button)));cards.forEach(c=>c.hidden=key!=="all"&&c.dataset.visitArea!==key)}));
document.querySelectorAll("[data-video]").forEach(link=>link.addEventListener("click",event=>{if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;const id=link.dataset.video;if(!/^[A-Za-z0-9_-]{11}$/.test(id))return;event.preventDefault();const frame=document.createElement("iframe");frame.src="https://www.youtube-nocookie.com/embed/"+id+"?autoplay=1&rel=0";frame.title=link.getAttribute("aria-label")||"Patient feedback";frame.allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen";frame.referrerPolicy="strict-origin-when-cross-origin";frame.allowFullscreen=true;link.replaceWith(frame);frame.focus()}));
const dialog=document.querySelector(".gallery-dialog");if(dialog&&typeof dialog.showModal==="function"){const image=dialog.querySelector("img"),caption=dialog.querySelector("p");let previous=null;document.querySelectorAll("[data-gallery]").forEach(a=>a.addEventListener("click",e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();previous=a;image.src=a.href;image.alt=a.querySelector("img")?.alt||"Professional photograph";caption.textContent=image.alt;dialog.showModal()}));dialog.querySelector(".gallery-close").addEventListener("click",()=>dialog.close());dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener("close",()=>{image.removeAttribute("src");if(previous)previous.focus()})}
})();
/* Independent specialty filter and day-based chamber planner. */
(function(){
  "use strict";
  const row=document.querySelector(".care-filter-row"),buttons=Array.from(document.querySelectorAll("[data-care-filter]")),cards=Array.from(document.querySelectorAll("[data-care-group]")),count=document.querySelector(".care-count");
  if(row&&buttons.length&&cards.length){
    row.hidden=false;
    const selectCare=button=>{
      const key=button.dataset.careFilter;
      const grid=row.parentElement.querySelector(".bento-care-grid");
      if(grid)grid.dataset.careView=key==="all"?"all":"filtered";
      buttons.forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
      let visible=0;
      cards.forEach(card=>{card.hidden=key!=="all"&&card.dataset.careGroup!==key;if(!card.hidden)visible++});
      if(count)count.textContent=visible+" "+(visible===1?"area":"areas")+" of care";
    };
    buttons.forEach(b=>b.addEventListener("click",()=>selectCare(b)));
    selectCare(buttons[0]);
  }
  const dayControls=document.querySelector(".planner-day-buttons"),dayButtons=Array.from(document.querySelectorAll("[data-plan-day]")),panels=Array.from(document.querySelectorAll("[data-plan-panel]"));
  if(dayControls&&dayButtons.length&&panels.length){
    dayControls.hidden=false;
    const chooseDay=button=>{
      dayButtons.forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
      panels.forEach(panel=>panel.hidden=panel.dataset.planPanel!==button.dataset.planDay);
    };
    dayButtons.forEach(b=>b.addEventListener("click",()=>chooseDay(b)));
    chooseDay(dayButtons[0]);
  }
})();
