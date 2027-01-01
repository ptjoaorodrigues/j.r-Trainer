/* J.R Trainer V9 Premium — accessible global light/dark switch */
(function(){
 "use strict";
 var KEY="jr-v9-theme";
 function valid(v){return v==="dark"?"dark":"light"}
 function apply(theme){
  theme=valid(theme);
  document.documentElement.setAttribute("data-theme",theme);
  document.documentElement.style.colorScheme=theme;
  try{localStorage.setItem(KEY,theme)}catch(e){}
  var btn=document.querySelector(".theme-toggle");
  if(btn){var dark=theme==="dark";btn.setAttribute("aria-label",dark?"Ativar tema claro":"Ativar tema escuro");btn.setAttribute("aria-pressed",String(dark));btn.innerHTML=(dark?"☀":"☾")+'<span class="theme-toggle-label">'+(dark?"Tema claro":"Tema escuro")+"</span>";}
 }
 function addToggle(){
  var host=document.querySelector(".top, header.top, body>header, header");
  if(!host||host.querySelector(".theme-toggle"))return;
  var btn=document.createElement("button");
  btn.type="button";btn.className="theme-toggle";btn.addEventListener("click",function(){
   apply(document.documentElement.getAttribute("data-theme")==="dark"?"light":"dark");
  });
  host.appendChild(btn);apply(document.documentElement.getAttribute("data-theme")||"light");
 }
 var initial="light";
 try{initial=valid(localStorage.getItem(KEY)||"light")}catch(e){}
 apply(initial);
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",addToggle,{once:true});else addToggle();
 var observer=new MutationObserver(function(){if(!document.querySelector(".theme-toggle"))addToggle()});
 observer.observe(document.documentElement,{childList:true,subtree:true});
})();
