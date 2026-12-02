/* PREVIEW ONLY — remove on netra.news, where the site sets html.dark-mode itself.
   Adds html.dark-mode when the viewer's system or the host asks for dark. */
(function(){
  var h=document.documentElement;
  var mq=window.matchMedia&&matchMedia('(prefers-color-scheme: dark)');
  function set(){
    var t=h.getAttribute('data-theme');
    var dark=t?t==='dark':!!(mq&&mq.matches);
    h.classList.toggle('dark-mode',dark);
  }
  set();
  if(mq&&mq.addEventListener)mq.addEventListener('change',set);
  new MutationObserver(set).observe(h,{attributes:true,attributeFilter:['data-theme']});
})();
