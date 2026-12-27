// Starts the opening film (#spl in index.html).
(function(){var d=document.getElementById("spl");if(!d||document.documentElement.classList.contains("nospl"))return;window.SPL0=performance.now();
 var v=document.getElementById("splv");if(matchMedia("(prefers-reduced-motion: reduce)").matches){window.SPLSTILL=1;return;}
 v.addEventListener("playing",function(){d.classList.add("play");},{once:true});try{var q=v.play();if(q&&q.catch)q.catch(function(){window.SPLSTILL=1;});}catch(e){window.SPLSTILL=1;}
})();
