(function(){
  var WA='51991766207';

  // menú móvil
  var t=document.querySelector('.nav-toggle'),m=document.querySelector('nav.menu');
  if(t&&m){t.addEventListener('click',function(){var o=m.classList.toggle('open');t.setAttribute('aria-expanded',o)});}

  // galerías de producto
  document.querySelectorAll('[data-gallery]').forEach(function(g){
    var main=g.querySelector('.main img'),btns=[].slice.call(g.querySelectorAll('.thumbs button'));
    btns.forEach(function(b){b.addEventListener('click',function(){
      var src=b.getAttribute('data-src');if(!src||main.getAttribute('src')===src)return;
      main.classList.add('swap');
      setTimeout(function(){main.src=src;main.alt=b.getAttribute('data-alt')||main.alt;main.className=b.getAttribute('data-fit')==='cover'?'cover':'';},180);
      btns.forEach(function(x){x.setAttribute('aria-pressed',x===b)});
    })});
  });

  // filtros de productos
  var fb=[].slice.call(document.querySelectorAll('.filters button'));
  function applyFilter(f){
    fb.forEach(function(x){x.setAttribute('aria-pressed',x.getAttribute('data-filter')===f)});
    document.querySelectorAll('[data-cat]').forEach(function(p){
      p.classList.toggle('hide',f!=='todos'&&(' '+p.getAttribute('data-cat')+' ').indexOf(' '+f+' ')<0);
    });
  }
  fb.forEach(function(b){b.addEventListener('click',function(){applyFilter(b.getAttribute('data-filter'))})});
  if(fb.length){var h=location.hash.replace('#cat-','');if(h&&location.hash.indexOf('#cat-')===0)applyFilter(h);}

  // formulario → WhatsApp
  var f=document.getElementById('quoteForm');
  if(f){f.addEventListener('submit',function(e){
    e.preventDefault();
    var d=new FormData(f),l=['Hola Fims, quiero cotizar.'];
    if(d.get('nombre'))l.push('Nombre: '+d.get('nombre'));
    if(d.get('empresa'))l.push('Empresa: '+d.get('empresa'));
    if(d.get('ciudad'))l.push('Ciudad: '+d.get('ciudad'));
    if(d.get('producto'))l.push('Me interesa: '+d.get('producto'));
    if(d.get('mensaje'))l.push(d.get('mensaje'));
    var url='https://wa.me/'+WA+'?text='+encodeURIComponent(l.join('\n'));
    var a=document.getElementById('waLink');
    if(a){a.href=url;a.hidden=false;}
    try{window.open(url,'_blank','noopener');}catch(_){}
    if(a){a.textContent='¿No se abrió WhatsApp? Toca aquí para enviar tu mensaje';}
  });}

  // copiar número
  var c=document.getElementById('copyBtn');
  if(c){c.addEventListener('click',function(){
    var done=function(txt){c.textContent=txt;setTimeout(function(){c.textContent='Copiar número'},2200)};
    if(navigator.clipboard){navigator.clipboard.writeText('991766207').then(function(){done('Número copiado')},function(){done('991 766 207')})}else done('991 766 207');
  });}

  // año
  document.querySelectorAll('[data-year]').forEach(function(y){y.textContent=new Date().getFullYear()});

  // aparición
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
    document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
  }else document.querySelectorAll('.reveal').forEach(function(el){el.classList.add('in')});
})();
