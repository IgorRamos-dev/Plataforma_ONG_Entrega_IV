(function(){
  var btn=document.querySelector('.menu-btn');
  var menu=document.querySelector('.menu');
  if(btn&&menu){
    btn.addEventListener('click',function(){
      var open=menu.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open?'true':'false');
    });
  }
  document.querySelectorAll('.has-sub > a').forEach(function(a){
    a.addEventListener('click', function(e){
      if(window.matchMedia('(max-width: 768px)').matches){
        e.preventDefault();
        a.parentElement.classList.toggle('open');
      }
    });
  });
})();