// Runs first, before anything is drawn. The page's security policy forbids inline scripts, so this lives in a file.
(function(){var h=document.documentElement,s=0;try{s=sessionStorage.getItem("dd.spl");}catch(e){}if(s)h.classList.add("nospl");else h.style.background="#1786b8";})();
/* Images: data-fb = what replaces a missing picture ("" its emoji as text, "e"/"remo" the emoji in an element of that class);
   data-ld = class given to the parent once the picture is there. (load and error don't bubble, hence the capture.) */
document.addEventListener("error",function(ev){var i=ev.target;if(!i||i.tagName!=="IMG"||i.dataset.fb===undefined)return;
  var c=i.dataset.fb,x=i.dataset.e||"🏅";if(!c)return i.replaceWith(document.createTextNode(x));
  var n=document.createElement(c==="remo"?"span":"div");n.className=c;n.textContent=x;i.replaceWith(n);},true);
document.addEventListener("load",function(ev){var i=ev.target;if(i&&i.tagName==="IMG"&&i.dataset.ld&&i.parentNode)i.parentNode.classList.add(i.dataset.ld);},true);
