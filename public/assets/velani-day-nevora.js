/* NEVORA on the Day design: zoom hero, section bar, highlights, schedule, team fan, time clock, Rondo. Ported from the approved mockup. */
(function(){
  var root=document.documentElement;
  /* Spanish page: the demos speak Spanish (T picks the words by the page language) */
  var ESP=/^es\b/i.test(root.lang);function T(en,es){return ESP?es:en}
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) root.classList.add('rm');
  function rm(){return root.classList.contains('rm')}
  function clamp(v){return v<0?0:v>1?1:v}
  function ease(t){return 1-Math.pow(1-t,3)}
  function $(s,c){return (c||document).querySelector(s)}
  function $$(s,c){return [].slice.call((c||document).querySelectorAll(s))}

  /* Scale natural-size devices to their wrappers. */
  function fit(){
    $$('.fit').forEach(function(f){
      var nw=+f.dataset.nw,nh=+f.dataset.nh||0,p=f.parentElement;
      var z=p.clientWidth/nw; if(nh&&p.clientHeight) z=Math.min(z,p.clientHeight/nh);
      f.style.zoom=Math.max(.05,z).toFixed(4);
    });
  }

  /* ---------------- hero: zoom into the screen ---------------- */
  var zh=$('#zh'),pin=$('#zh-pin'),dev=$('#zh-dev'),call=$('#zh-call'),notes=$$('span[data-at]',call);
  /* Each callout names the part of the screen it points at (data-at) and is placed from that part's own position, so a change to the screen cannot leave a label over the wrong thing. */
  function target(k){return $(k==='stats'?'[data-stats]':'[data-card="'+k+'"]',dev)}
  function place(){
    var c=call.getBoundingClientRect();
    notes.forEach(function(n){var t=target(n.dataset.at);if(!t)return;var r=t.getBoundingClientRect();
      n.style.left=Math.max(12,Math.min(c.width-n.offsetWidth-12,n.dataset.edge==='end'?r.right-c.left-n.offsetWidth-18:r.left-c.left+18)).toFixed(0)+'px';
      n.style.top=Math.max(12,Math.min(c.height-n.offsetHeight-12,r.top-c.top-n.offsetHeight*.72)).toFixed(0)+'px'});
  }
  function heroTick(){
    if(rm()||innerWidth<=600){dev.style.removeProperty('--zs');dev.style.removeProperty('--zy');dev.style.opacity='';pin.style.removeProperty('--zbg');call.classList.remove('show');return}
    var r=zh.getBoundingClientRect(),ph=pin.offsetHeight,tot=r.height-ph;
    var p=clamp((52-r.top)/tot);
    var w=dev.offsetWidth,sw=w*1280/1500,sh=w*800/1500;
    var S=Math.max(innerWidth*1.04/sw,ph*1.04/sh);
    var t=ease(clamp(p/.72)),out=clamp((p-.9)/.1);
    var pad=parseFloat(getComputedStyle(pin).paddingTop)||0,dy=(ph/2-(pad+dev.offsetHeight*.475))*t;
    dev.style.setProperty('--zs',(1+(S-1)*t).toFixed(4));
    dev.style.setProperty('--zy',dy.toFixed(1));
    dev.style.opacity=(1-out).toFixed(3);
    pin.style.setProperty('--zbg','rgba(6,64,60,'+(clamp((p-.15)/.5)*(1-out)).toFixed(3)+')');
    var show=p>.78&&p<.92;if(show)place();call.classList.toggle('show',show);
  }

  /* ---------------- local nav: section spy + dark ---------------- */
  var ln=$('#ln'),links=$$('.ln nav a'),secs=links.map(function(a){return $(a.getAttribute('href'))});
  function navTick(){
    var y=60,cur=-1;
    secs.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<=innerHeight*.4)cur=i});
    links.forEach(function(a,i){a.classList.toggle('on',i===cur);if(i===cur)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
    var dark=false;
    $$('[data-dark]').forEach(function(el){var r=el.getBoundingClientRect();if(r.top<=y&&r.bottom>y)dark=true});
    var pr=pin.getBoundingClientRect();if(!rm()&&pr.top<=y&&pr.bottom>y&&+(dev.style.getPropertyValue('--zs')||1)>1.6&&+(dev.style.opacity||1)>.5)dark=true;
    ln.classList.toggle('dark',dark);
  }

  /* ---------------- highlights carousel ---------------- */
  var tr=$('#hl-track'),prev=$('#hl-prev'),next=$('#hl-next');
  function step(){var c=tr.querySelector('.hc');return c?c.offsetWidth+20:380}
  prev.addEventListener('click',function(){tr.scrollBy({left:-step(),behavior:rm()?'auto':'smooth'})});
  next.addEventListener('click',function(){tr.scrollBy({left:step(),behavior:rm()?'auto':'smooth'})});
  function hlState(){prev.disabled=tr.scrollLeft<8;next.disabled=tr.scrollLeft>tr.scrollWidth-tr.clientWidth-8}
  tr.addEventListener('scroll',hlState,{passive:true});

  /* ---------------- schedule: publish ---------------- */
  var pub=$('#pub'),chip=$('#sd-chip'),toasts=$('#toasts'),sst=$('#sd-status'),sds=$('#sd-scr .nv-screen');
  /* the drawn Schedule follows the button: its draft shifts and Draft status become published ones */
  function sdState(on){sds.dataset.state=on?'published':'draft';$$('.n-shift',sds).forEach(function(s){if(on)s.removeAttribute('data-draft');else s.setAttribute('data-draft','')})}
  var S4=T('4 shifts · 32 h','4 turnos · 32 h'),PEOPLE=[['AC','Ana Colón',T('5 shifts · 40 h','5 turnos · 40 h')],['DK','Dana Kim',S4],['AR','Alexandra Rivera',S4],['JT','Jordan Torres',S4],['LM','Luis Medina',S4]];
  pub.addEventListener('click',function(){
    pub.disabled=true;pub.textContent=T('Published','Publicado');chip.textContent=T('Published','Publicado');chip.className='cp te';sdState(true);
    toasts.innerHTML='';
    PEOPLE.forEach(function(p,i){
      var t=document.createElement('div');t.className='toast';
      t.innerHTML='<div class="av">'+p[0]+'</div><div><b>'+p[1]+'</b><small>'+T('Notified · ','Notificado · ')+p[2]+'</small></div>';
      toasts.appendChild(t);
      setTimeout(function(){t.classList.add('in')},rm()?0:120+i*140);
      setTimeout(function(){t.classList.add('out')},3200+i*90);
    });
    sst.innerHTML=T('5 people notified. Each sees their own shifts. ','5 personas notificadas. Cada una ve sus propios turnos. ')+'<button class="reset" type="button" id="sd-reset">'+T('Reset the demo','Reiniciar la demostración')+'</button>';
    $('#sd-reset').addEventListener('click',function(){pub.disabled=false;pub.textContent=T('Publish','Publicar');chip.textContent=T('Not published','Sin publicar');chip.className='cp gy';sdState(false);toasts.innerHTML='';sst.textContent='';pub.focus()});
  });

  /* ---------------- time clock: the library's Clocker screen, made to work (in the iPad, and as a card on phones) ----------------
     Both languages are in the page as two panes; the language button swaps them. The scene's data-ck is the state:
     0 to 4 digits typed, 5 the person's card, 6 Clock in pressed, 7 the receipt. Nothing is sent anywhere. */
  var PIN_ERR={en:'PIN not recognized. Try again or ask your manager to check your PIN.',es:'PIN no reconocido. Inténtalo de nuevo o pide a tu gerente que revise tu PIN.'};
  function makeKiosk(el){
    var lang=el.getAttribute('data-lang')||'en',pin='',step=0,timer=0,press=0;
    function pane(){return $('[data-pane="'+lang+'"]',el)}
    function setCk(v){$('.ck-scene',pane()).dataset.ck=v}
    function help(err){
      var p=pane(),h=$('[data-pin-help]',p),box=$('[data-pin]',p);
      if(!h.dataset.t)h.dataset.t=h.textContent;
      h.textContent=err?PIN_ERR[lang]:h.dataset.t;h.classList.toggle('err',err);
      box.classList.remove('err');if(err){void box.offsetWidth;box.classList.add('err')}
      $('[data-pin-live]',p).textContent=err?PIN_ERR[lang]:pin.length?(lang==='es'?pin.length+' de 4 dígitos':pin.length+' of 4 digits'):'';
      $('[data-pin-continue]',p).setAttribute('aria-disabled',String(pin.length<4));
    }
    function focus(sel){var n=$(sel,pane());if(n)n.focus({preventScroll:true})}
    function reset(){clearTimeout(timer);clearTimeout(press);pin='';step=0;$$('[data-pane]',el).forEach(function(p){p.hidden=p.dataset.pane!==lang});el.setAttribute('data-lang',lang);setCk(0);help(false)}
    function key(k){if(step!==0)return;if(k==='clear')pin='';else if(k==='back')pin=pin.slice(0,-1);else if(pin.length<4)pin+=k;setCk(pin.length);help(false)}
    function go(){
      if(step!==0||pin.length<4)return;
      if(pin==='0000'){pin='';setCk(0);help(true);return}
      step=5;setCk(5);focus('.readyc [data-action="clock-in"]');timer=setTimeout(reset,30000);
    }
    function clockIn(){
      if(step!==5)return;clearTimeout(timer);step=6;setCk(6);
      press=setTimeout(function(){step=7;setCk(7);focus('.donec [data-done]');timer=setTimeout(reset,8000)},rm()?0:220);
    }
    function button(n,fn,label){n.setAttribute('role','button');n.tabIndex=0;if(label)n.setAttribute('aria-label',label);n.addEventListener('click',fn)}
    $$('[data-pane]',el).forEach(function(p){
      var es=p.dataset.pane==='es';
      $$('[data-pin-key]',p).forEach(function(b){button(b,function(){key(b.dataset.pinKey)},b.dataset.pinKey==='back'?(es?'Borrar un dígito':'Delete digit'):'')});
      button($('[data-pin-continue]',p),go);
      button($('.readyc [data-action="clock-in"]',p),clockIn);
      $$('[data-done]',p).forEach(function(b){button(b,function(){reset();focus('[data-pin-key]')})});
      button($('[data-lang-toggle]',p),function(){lang=lang==='en'?'es':'en';reset();focus('[data-lang-toggle]')});
    });
    el.addEventListener('keydown',function(e){
      var b=e.target.closest&&e.target.closest('[role="button"]');
      if(/^[0-9]$/.test(e.key)){key(e.key);e.preventDefault()}
      else if(e.key==='Backspace'){key('back');e.preventDefault()}
      else if(e.key==='Enter'&&step===0&&pin.length===4){go();e.preventDefault()}
      else if((e.key==='Enter'||e.key===' ')&&b){b.click();e.preventDefault()}
      else if(e.key==='Enter'&&step===5){clockIn();e.preventDefault()}
      else if(e.key==='Escape'){reset()}
    });
    reset();
  }
  var k1=$('[data-kio]'),km=$('#kio-m');
  if(k1){
    /* phones get the same cards without the iPad around them */
    var f=document.createElement('div');f.className='fit';f.setAttribute('data-nw','536');
    f.appendChild(k1.cloneNode(true));km.appendChild(f);
    makeKiosk(k1);makeKiosk(f.firstChild);
  }

  /* ---------------- team phones fan out ---------------- */
  var fan=$('#fan');
  function fanTick(){if(rm()){fan.style.removeProperty('--fp');return}var r=fan.getBoundingClientRect();fan.style.setProperty('--fp',ease(clamp((innerHeight*.95-r.top)/(innerHeight*.55))).toFixed(3))}

  /* ---------------- Rondo answers ---------------- */
  var ANS=[
    {lang:'en',who:'Rondo',text:'Jordan Torres was due at 7:30 and hasn’t clocked in. Alexandra Rivera starts at 8:00. Sunday has one open register shift, 12:00 to 8:00.',src:'From today’s punches and the published schedule'},
    {lang:'en',who:'Rondo',text:'Dana Kim is off on Sunday and at 32 hours this week, so this shift brings her to 40. Ana Colón is already at 40.',src:'From the published schedule, Nov 2 – 8',prep:{t:'Add Dana Kim on Sunday, November 8',d:'Register, 12:00 to 8:00, with Luis Medina.'}},
    {lang:'es',who:'Rondo',text:'Solo Jordan Torres. El sábado ponchó entrada a las 7:52 y su turno empezaba a las 7:30.',src:'Tarjetas de tiempo, 2 – 8 de nov.'}
  ];
  /* the Spanish page mirrors the English one: two questions in Spanish, one in English */
  if(ESP)ANS=[
    {lang:'es',who:'Rondo',text:'Jordan Torres debía entrar a las 7:30 y no ha ponchado entrada. Alexandra Rivera empieza a las 8:00. El domingo hay un turno abierto en caja, de 12:00 a 8:00.',src:'De los ponches de hoy y el horario publicado'},
    {lang:'es',who:'Rondo',text:'Dana Kim está libre el domingo y lleva 32 horas esta semana, así que este turno la lleva a 40. Ana Colón ya tiene 40.',src:'Del horario publicado, 2 – 8 de nov.',prep:{t:'Añadir a Dana Kim el domingo 8 de noviembre',d:'Caja, 12:00 a 8:00, con Luis Medina.'}},
    {lang:'en',who:'Rondo',text:'Only Jordan Torres. On Saturday he clocked in at 7:52, and his shift started at 7:30.',src:'Timecards, Nov 2 – 8'}
  ];
  var ans=$('#ans');
  function esc(s){return s.replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function showAns(i){
    var a=ANS[i],h='<div class="c-a fade" lang="'+a.lang+'"><div class="c-who"><span class="rm-badge">R</span>'+a.who+'</div><p>'+esc(a.text)+'</p><span class="src"><i></i><span>'+esc(a.src)+'</span></span>';
    if(a.prep) h+='<div class="prep"><p class="prep-t">'+esc(a.prep.t)+'</p><p class="d">'+esc(a.prep.d)+'</p><div class="row"><button class="ok" type="button" aria-pressed="false" id="ans-ok">'+T('Approve','Aprobar')+'</button><small id="ans-m">'+T('Nothing changes until you approve.','Nada cambia hasta que apruebes.')+'</small></div></div>';
    ans.innerHTML=h+'</div>';
    var ok=$('#ans-ok');if(ok)ok.addEventListener('click',function(){ok.setAttribute('aria-pressed','true');ok.textContent=T('Approved','Aprobado');$('#ans-m').textContent=T('Dana’s Sunday shift is saved. You publish it when you’re ready. Sample only.','El turno de Dana quedó guardado. Tú decides cuándo publicarlo. Es solo una muestra.')});
  }
  $$('.chips button').forEach(function(b){b.addEventListener('click',function(){
    $$('.chips button').forEach(function(x){x.setAttribute('aria-pressed',String(x===b))});showAns(+b.dataset.q);
  })});
  showAns(0);

  /* ---------------- one sky for the whole page ---------------- */
  var SK={dawn:[[217,211,230],[242,210,196],[251,237,228],[255,196,150,.6],80],morning:[[188,216,242],[220,235,247],[247,250,253],[255,238,206,.5],46],
    noon:[[207,230,248],[238,246,252],[255,255,255],[255,255,236,.5],12],golden:[[242,207,158],[249,227,196],[255,246,234],[255,186,110,.55],58],
    night:[[7,12,28],[13,21,48],[24,33,63],[90,120,200,.18],30],white:[[251,251,253],[251,251,253],[251,251,253],[255,255,255,0],50]};
  var atmo=$('#atmo'),skies=$$('[data-sky]');
  function mixc(a,b,t){return a.map(function(v,i){return i===3?+(v+(b[i]-v)*t).toFixed(3):Math.round(v+(b[i]-v)*t)})}
  function skyTick(){
    var mid=innerHeight/2,a=null,b=null;
    skies.forEach(function(s){var r=s.getBoundingClientRect(),c=r.top+Math.min(r.height,innerHeight*1.4)/2;if(c<=mid)a={c:c,k:s.dataset.sky};else if(!b)b={c:c,k:s.dataset.sky}});
    var A=SK[(a||b).k],B=SK[(b||a).k],t=a&&b?clamp((mid-a.c)/(b.c-a.c)):0;t=t*t*(3-2*t);
    var s=atmo.style;
    s.setProperty('--sa','rgb('+mixc(A[0],B[0],t).join(',')+')');
    s.setProperty('--sb','rgb('+mixc(A[1],B[1],t).join(',')+')');
    s.setProperty('--sc','rgb('+mixc(A[2],B[2],t).join(',')+')');
    s.setProperty('--gl','rgba('+mixc(A[3],B[3],t).join(',')+')');
    s.setProperty('--gy',(A[4]+(B[4]-A[4])*t).toFixed(1)+'%');
  }
  /* ---------------- content settles in ---------------- */
  var rvs=$$('[data-rv]');
  function rvTick(){rvs.forEach(function(el){var v=rm()?1:ease(clamp((innerHeight*.98-el.getBoundingClientRect().top)/(innerHeight*.34)));el.style.setProperty('--rv',v.toFixed(3))})}

  /* ---------------- loop ---------------- */
  function tick(){heroTick();navTick();fanTick()}
  var raf=0;addEventListener('scroll',function(){if(!raf)raf=requestAnimationFrame(function(){raf=0;tick()})},{passive:true});
  addEventListener('resize',function(){fit();tick();hlState()});
  fit();tick();hlState();
  /* where a MacBook is wider than the phone and scrolls sideways, start past the app's sidebar, on the part the section is about */
  $$('.hscroll').forEach(function(h){if(h.scrollWidth>h.clientWidth+8)h.scrollLeft=Math.round(h.scrollWidth*.27)});
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){fit();tick()});

})();
