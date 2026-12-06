/* Tell the embedded chart pages (charts/*.html) to follow the site's dark mode. */
(function(){function t(){return document.documentElement.classList.contains("dark-mode")?"dark":"light"}
function send(){document.querySelectorAll("iframe.cs-embed").forEach(function(f){try{f.contentWindow.postMessage({netraTheme:t()},"*")}catch(e){}})}
new MutationObserver(send).observe(document.documentElement,{attributes:true,attributeFilter:["class"]});
window.addEventListener("message",function(e){if(e.data&&e.data.netraEmbedReady)send()});
document.querySelectorAll("iframe.cs-embed").forEach(function(f){f.addEventListener("load",send)});send()})();
