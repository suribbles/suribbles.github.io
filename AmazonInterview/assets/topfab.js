// Scroll-to-top button for the case study (product) pages. Styles: .topfab in store.css
(function(){
  if(window.__totop) return; window.__totop=true;
  function start(){
    var b=document.createElement('button');
    b.type='button';b.className='topfab';b.title='Scroll to top';b.setAttribute('aria-label','Scroll to top');
    b.innerHTML='<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20V4M5 11l7-7 7 7"></path></svg>';
    b.addEventListener('click',function(){var calm=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;window.scrollTo({top:0,behavior:calm?'instant':'smooth'});});
    document.body.appendChild(b);
    function show(){b.classList.toggle('on',window.scrollY>window.innerHeight*0.8);}
    window.addEventListener('scroll',show,{passive:true});show();
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
})();
