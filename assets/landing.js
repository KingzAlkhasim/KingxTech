// Idea chips fill the prompt box. Everything else on the page works without JavaScript.
(function(){
  var box=document.getElementById("idea");if(!box)return;
  document.querySelectorAll("[data-idea]").forEach(function(b){
    b.addEventListener("click",function(){box.value=b.getAttribute("data-idea");box.focus()});
  });
})();

// Theme switch: Light, Dark or Auto (follows the phone). Saved on this device only.
(function(){
  var root=document.documentElement,mq=matchMedia("(prefers-color-scheme: dark)");
  function cookie(){var m=document.cookie.match(/(?:^|;\s*)kx-theme=([a-z]+)/);return m?m[1]:""}
  function saved(){var c=cookie();if(c==="light"||c==="dark"||c==="auto")return c;try{var t=localStorage.getItem("kx-theme");return t==="light"||t==="dark"?t:"auto"}catch(e){return"auto"}}
  function dark(){var s=saved();return s==="dark"||(s==="auto"&&mq.matches)}
  function paint(){
    var s=saved();
    if(s==="auto")root.removeAttribute("data-theme");else root.setAttribute("data-theme",s);
    document.querySelectorAll("[data-theme-set]").forEach(function(b){b.setAttribute("aria-pressed",String(b.getAttribute("data-theme-set")===s))});
    var bar=dark()?"#141B3A":"#EDE9FE";
    document.querySelectorAll('meta[name="theme-color"]').forEach(function(m){m.setAttribute("content",bar)});
  }
  function set(s){
    // One cookie on .kingxtech.name.ng so the app (sign-in, dashboard) shows the same theme.
    try{if(/(^|\.)kingxtech\.name\.ng$/.test(location.hostname))document.cookie="kx-theme="+s+"; Domain=.kingxtech.name.ng; Path=/; Max-Age=31536000; SameSite=Lax; Secure"}catch(e){}
    try{if(s==="auto")localStorage.removeItem("kx-theme");else localStorage.setItem("kx-theme",s)}catch(e){}paint()}
  document.querySelectorAll("[data-theme-set]").forEach(function(b){b.addEventListener("click",function(){set(b.getAttribute("data-theme-set"))})});
  document.querySelectorAll("[data-theme-toggle]").forEach(function(b){b.addEventListener("click",function(){set(dark()?"light":"dark")})});
  mq.addEventListener("change",paint);paint();
})();

// Desktop dropdowns: open on hover (mouse) or click/tap, close on Escape or outside click.
(function(){
  var dds=[].slice.call(document.querySelectorAll(".dd"));if(!dds.length)return;
  function closeAll(except){dds.forEach(function(d){if(d!==except){d.classList.remove("open");d.querySelector(".dd-b").setAttribute("aria-expanded","false")}})}
  dds.forEach(function(d){
    var b=d.querySelector(".dd-b");
    b.addEventListener("click",function(e){e.stopPropagation();var o=!d.classList.contains("open");closeAll(d);d.classList.toggle("open",o);b.setAttribute("aria-expanded",String(o))});
    d.addEventListener("mouseleave",function(){if(matchMedia("(hover:hover)").matches){d.classList.remove("open");b.setAttribute("aria-expanded","false")}});
  });
  document.addEventListener("click",function(){closeAll()});
  document.addEventListener("keydown",function(e){if(e.key==="Escape")closeAll()});
})();

;(function(){var v=document.getElementById("demo");if(v&&window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches){v.removeAttribute("autoplay");v.pause();v.setAttribute("controls","")}})();
