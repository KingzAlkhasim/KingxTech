// Idea chips fill the prompt box. Everything else on the page works without JavaScript.
(function(){
  var box=document.getElementById("idea");if(!box)return;
  document.querySelectorAll("[data-idea]").forEach(function(b){
    b.addEventListener("click",function(){box.value=b.getAttribute("data-idea");box.focus()});
  });
})();
