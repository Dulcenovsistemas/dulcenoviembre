(function(){
  var s=7;
  function rnd(){s|=0;s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
  function f(n){return Math.round(n*10)/10}
  function pt(r0,r1){var a=rnd()*6.2832,r=Math.sqrt(rnd()*(r1*r1-r0*r0)+r0*r0);return[f(100+Math.cos(a)*r),f(100+Math.sin(a)*r)]}
  function ring(n,r,fn){var o='';for(var i=0;i<n;i++){var a=i/n*6.2832;o+=fn(f(100+Math.cos(a)*r),f(100+Math.sin(a)*r),a,i)}return o}
  function sl(x,y,r,c1,c2){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c1+'"/><circle cx="'+x+'" cy="'+y+'" r="'+f(r*.62)+'" fill="'+c2+'"/><circle cx="'+x+'" cy="'+y+'" r="'+f(r*.26)+'" fill="#ffd8da"/>'}

  

  function u(id,x,y,w,rot){return '<use href="#'+id+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+w+'" transform="rotate('+(rot||0)+' '+(x+w/2)+' '+(y+w/2)+')"/>'}
  function dc(x){return '<svg viewBox="0 0 160 160" aria-hidden="true">'+x+'</svg>'}
  var IMG={a:'assets/img/chocolate.png',b:'assets/img/tresleches.png',c:'assets/img/vainilla.png',d:'assets/img/cheesecake.png',e:'assets/img/mostachon.png',f:'assets/img/flantresleches2.png',g:'assets/img/helado.png',h:'assets/img/individual.png'}
  function ph(k){return '<image href="'+IMG[k]+'" x="3" y="3" width="194" height="194" preserveAspectRatio="xMidYMid meet"/>'}
  var DATA=[
    {n:'Chocolate',d:'Bizcocho de chocolate suave e intenso con una combinación clásica e irresistible de frutas.',cake:function(){return ph('a')},
      t:{bg:'#facbd7ff',ink:'#7a4b33',title:'#8c5236',line:'rgba(122,75,51,.45)',dot:'#8c4b2f'},
     L:dc(u('straw',2,2,96,-20)+u('straw',60,50,84,16)),R:dc(u('straw',44,2,100,18)+u('straw',0,56,84,-12))},
    {n:'Tres leches',d:'Los clásicos de clásicos, bizcochos, húmedos y frescos, con el dulzor exacto',cake:function(){return ph('b')},
     t:{bg:'#fdf8e4',ink:'#6b5230',title:'#7b5b2c',line:'rgba(110,82,40,.5)',dot:'#7a5324'},
     L:dc(u('passion',6,18,120,0)+u('passion',0,0,40,30)),R:dc(u('passion',10,24,130,160))},
    {n:'Vainilla',d:'Bizcocho sauve',cake:function(){return ph('c')},
     t:{bg:'#facbd7ff',ink:'#7a4b33',title:'#8c5236',line:'rgba(122,75,51,.45)',dot:'#8c4b2f'},
     L:dc(u('straw',2,2,96,-20)+u('straw',60,50,84,16)),R:dc(u('straw',44,2,100,18)+u('straw',0,56,84,-12))},
    {n:'Cheesecake',d:'Cremoso, fresco y delicado, con una base crujiente, acompañado de los mejores ingredientes',cake:function(){return ph('d')},
      t:{bg:'#fdf8e4',ink:'#6b5230',title:'#7b5b2c',line:'rgba(110,82,40,.5)',dot:'#7a5324'},
     L:dc(u('passion',6,18,120,0)+u('passion',0,0,40,30)),R:dc(u('passion',10,24,130,160))},
    {n:'Mostachon',d:'Tarta sin harina que combina una base crujiente de merengue horneado con nuez, galleta y fruta fresca.',cake:function(){return ph('e')},
     t:{bg:'#facbd7ff',ink:'#7a4b33',title:'#8c5236',line:'rgba(110,90,58,.45)',dot:'#80623a'},
     L:dc(u('splashCrown',0,0,104,-8)+u('kiwi',64,66,82,10)),R:dc(u('kiwi',44,2,100,0)+u('splashSwirl',0,40,120,0))},
    {n:'Flan tres leches',d:'Bizcocho esponjoso bañado en tres leches, con base de flan',cake:function(){return ph('f')},
     t:{bg:'#fdf8e4',ink:'#6e5a3a',title:'#7d6232',line:'rgba(110,90,58,.45)',dot:'#80623a'},
     L:dc(u('splashCrown',0,0,104,-8)+u('kiwi',64,66,82,10)),R:dc(u('kiwi',44,2,100,0)+u('splashSwirl',0,40,120,0))},
    {n:'Helado',d:'La combinacion perfecta entre helado y pastel.',cake:function(){return ph('g')},
     t:{bg:'#facbd7ff',ink:'#7a4b33',title:'#8c5236',line:'rgba(110,90,58,.45)',dot:'#80623a'},
     L:dc(u('splashCrown',0,0,104,-8)+u('kiwi',64,66,82,10)),R:dc(u('kiwi',44,2,100,0)+u('splashSwirl',0,40,120,0))},
    {n:'Individual',d:'Ideales para consentirte o sorprender a quien mas quieres.',cake:function(){return ph('h')},
     t:{bg:'#fdf8e4',ink:'#6e5a3a',title:'#7d6232',line:'rgba(110,90,58,.45)',dot:'#80623a'},
     L:dc(u('splashCrown',0,0,104,-8)+u('kiwi',64,66,82,10)),R:dc(u('kiwi',44,2,100,0)+u('splashSwirl',0,40,120,0))}
  ];

  var N=DATA.length,cur=0,busy=null;
  var $=function(i){return document.getElementById(i)};
  var cakesEl=$('cakes'),stage=$('stage'),arm=$('arm'),hero=$('hero'),root=document.documentElement;
  var cakes=[],lbls=[];

  DATA.forEach(function(d,i){
    var sv=document.createElementNS('http://www.w3.org/2000/svg','svg');
    sv.setAttribute('viewBox','0 0 200 200');sv.setAttribute('class','cake');sv.setAttribute('role','img');sv.setAttribute('aria-label','Pastel '+d.n);
    sv.innerHTML=d.cake();cakesEl.appendChild(sv);cakes.push(sv);
    var b=document.createElement('button');b.type='button';b.className='lbl';b.textContent=d.n;
    b.addEventListener('click',function(){go(i)});stage.appendChild(b);lbls.push(b);
  });

  function step(){
    var maxArc = matchMedia('(max-aspect-ratio:1/1)').matches ? 110 : 140;

      return N > 1 ? maxArc / (N - 1) : 0;
  }

  function ang(i){
      return -90 - ((N - 1) * step()) / 2 + i * step();
  }

  function layout(){
    var W=stage.clientWidth,r=W/2+Math.max(14,W*.016);
    lbls.forEach(function(b,i){
      var a=ang(i)*Math.PI/180;
      b.style.left=(W/2+Math.cos(a)*r)+'px';b.style.top=(W/2+Math.sin(a)*r)+'px';
      b.style.transform='translate(-50%,-50%) rotate('+(ang(i)+90)+'deg)';
    });
    arm.style.transform='rotate('+ang(cur)+'deg)';
  }

  function theme(t){
    root.style.setProperty('--bg',t.bg);root.style.setProperty('--ink',t.ink);root.style.setProperty('--title',t.title);
    root.style.setProperty('--line',t.line);root.style.setProperty('--dot',t.dot);
    document.body.style.color=t.ink;
  }

  function show(first){
    var d=DATA[cur];
    theme(d.t);
    cakes.forEach(function(c,i){
      var k=((i-cur+N+2)%N)-2;
      if(k===0){c.style.transform='rotate(0deg) scale(1)';c.style.opacity='1';c.style.pointerEvents='auto'}
      else{c.style.transform='rotate('+(k*42)+'deg) scale(.88)';c.style.opacity='0';c.style.pointerEvents='none'}
      c.setAttribute('aria-hidden',k===0?'false':'true');
    });
    lbls.forEach(function(b,i){if(i===cur)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});
    arm.style.transform='rotate('+ang(cur)+'deg)';
    var L=$('decoL'),R=$('decoR');
    function fill(){$('title').textContent=d.n;$('desc').textContent=d.d;L.innerHTML=d.L;R.innerHTML=d.R}
    if(first){fill();return}
    hero.classList.add('swap');L.classList.add('out');R.classList.add('out');
    clearTimeout(busy);
    busy=setTimeout(function(){fill();hero.classList.remove('swap');L.classList.remove('out');R.classList.remove('out')},300);
  }

  function go(n){n=(n+N)%N;if(n===cur)return;cur=n;show(false)}
  $('prev').addEventListener('click',function(){go(cur-1)});
  $('next').addEventListener('click',function(){go(cur+1)});
  document.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')go(cur-1);if(e.key==='ArrowRight')go(cur+1)});

  var x0=null;
  $('main').addEventListener('pointerdown',function(e){x0=e.clientX});
  window.addEventListener('pointerup',function(e){if(x0===null)return;var dx=e.clientX-x0;x0=null;if(Math.abs(dx)>60)go(cur+(dx<0?1:-1))});
  window.addEventListener('resize',layout);

  layout();show(true);
})();

document.addEventListener('DOMContentLoaded', function() {

    const intro = document.getElementById('intro');
    const discover = document.getElementById('discover');
    const returnIntro = document.getElementById('returnIntro');
    const video = document.querySelector('.intro-video');

    // DESCUBRIR LA PÁGINA
    discover.addEventListener('click', function() {

        intro.classList.add('hide');
        returnIntro.classList.add('visible');

        if (video) {
            video.pause();
        }

    });

    // VOLVER A BAJAR LA CORTINA
    returnIntro.addEventListener('click', function() {

        intro.classList.remove('hide');
        returnIntro.classList.remove('visible');

        if (video) {
            video.play();
        }

    });

});