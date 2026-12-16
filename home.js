(() => {
  'use strict';
  const $ = (q,root=document) => root.querySelector(q);
  const $$ = (q,root=document) => [...root.querySelectorAll(q)];
  const guide=document.body.dataset.guide;
  const guidePath=id=>'/TANAPA-NATIONAL-PARKS/parks/'+id+'/';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const ease = 'cubic-bezier(.19,.72,.2,1)';
  const icon = id => '<svg aria-hidden="true" class="icon"><use href="#'+id+'"/></svg>';
  const byId = id => parks.find(park => park.id === id);
  const wrap = (index,length) => (index+length)%length;
  const clamp = x => Math.max(0,Math.min(1,x));
  const move = (element,keyframes,duration,delay=0,easing=ease) => {
    if (!reduced.matches && element.animate) {
      return element.animate(keyframes,{duration,delay,easing,fill:'backwards'});
    }
  };
  const rise = (el,delay=0,y=22,duration=860) => move(el,[
    {opacity:0,transform:'translateY('+y+'px)'},{opacity:1,transform:'none'}
  ],duration,delay);

  // Each word can wrap normally while its letters move independently.
  for (const el of $$('[data-type]')) {
    const text=el.textContent;
    if (el.matches('h1,h2')) el.setAttribute('aria-label',text);
    el.replaceChildren();
    text.split(' ').forEach((word,index)=>{
      const span=document.createElement('span');
      span.className='word';
      span.setAttribute('aria-hidden','true');
      for (const char of word) {
        const letter=document.createElement('span');
        letter.className='letter';
        letter.textContent=char;
        span.append(letter);
      }
      if(index) el.append(' ');
      el.append(span);
    });
  }
  function revealTitle(){
    $$('.hero h1 .letter').forEach((letter,index)=>move(letter,[
      {opacity:0,transform:'translateY(.18em)',filter:'blur(10px)'},
      {opacity:1,transform:'translateY(0)',filter:'blur(0)'}
    ],1030,230+(guide?70:95)*index));
  }
  function reveal(section){
    section.style.opacity='';
    $$('.letter',section).forEach((letter,index)=>move(letter,[
      {opacity:0,transform:'translateY(.55em) rotate(4deg)'},
      {opacity:1,transform:'translateY(0) rotate(0)'}
    ],890,70+index*28));
    $$('.rise',section).forEach((el,i)=>rise(el,i*175));
    $$('.wipe',section).forEach((block,i)=>{
      const at=130+95*i;
      move(block,[{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0)'}],1200,at,'cubic-bezier(.65,0,.2,1)');
      move($('img',block),[{transform:'scale(1.25)'},{transform:'scale(1)'}],1450,at);
    });
    $$('.orb',section).forEach((item,i)=>{
      const at=310+i*365;
      move(item,[{transform:'scale(0)'},{transform:'scale(1)'}],830,at,'cubic-bezier(.26,1.58,.44,1)');
      move($('img',item),[{transform:'scale(1.5)'},{transform:'scale(1)'}],1230,at);
    });
    const emblem=$('.emblem',section);
    if(emblem)move(emblem,[{opacity:0,transform:'rotate(-90deg) scale(.6)'},{opacity:1,transform:'none'}],1100,810);
  }
  function prepareSection(section){
    if(reduced.matches || !window.IntersectionObserver) return;
    section.style.opacity=0;
    let observer;
    const show=()=>{
      observer.disconnect();
      removeEventListener('resize',watch);
      section.removeEventListener('focusin',show);
      reveal(section);
    };
    function watch(){
      observer?.disconnect();
      const threshold=guide?Math.min(.18,.14*innerHeight/section.offsetHeight):Math.min(.35,.35*innerHeight/section.offsetHeight);
      observer=new IntersectionObserver(entries=>{
        if(entries.some(e=>e.intersectionRatio>=threshold)) show();
      },{threshold});
      observer.observe(section);
    }
    watch();
    section.addEventListener('focusin',show);
    addEventListener('resize',watch);
  }

  const hero=$('.hero'),drift=$('.drift'),veil=$('.melt'),tools=$('.hero-tools'),plates=$$('.plate'),pans=$$('.pan');
  let pending=false;
  function paint(){
    pending=false;
    const h=hero.offsetHeight,y=Math.max(0,Math.min(scrollY,h));
    const amount=reduced.matches ? 0 : clamp(y/h/.60);
    const shifts=pans.map(pan=>{
      const rect=pan.parentElement.getBoundingClientRect();
      const progress=clamp((innerHeight-rect.top)/(innerHeight+rect.height));
      return reduced.matches ? 0 : rect.height*.07*(progress*2-1);
    });
    drift.style.transform='translate3d(0,'+(reduced.matches ? 0 : y*.32)+'px,0)';
    veil.style.height=(34+66*amount)+'%';
    veil.style.setProperty('--amount',amount);
    plates.forEach(plate=>plate.style.filter=amount?'blur('+6*amount+'px)':'');
    tools.style.opacity=1-clamp(2*amount);
    tools.style.visibility=amount>=.5?'hidden':'';
    pans.forEach((el,i)=>el.style.transform='translate3d(0,'+shifts[i]+'px,0)');
  }
  function schedule(){if(!pending){pending=true;requestAnimationFrame(paint)}}
  function start(){
    plates.forEach(plate=>move(plate,[{transform:'scale(1.06)'},{transform:'scale(1)'}],2200));
    rise($('.mast'),70,-14,960);
    rise($('.headline .label'),150,-12,920);
    revealTitle();
    rise(tools,1050,20,880);
    document.documentElement.classList.add('ready');
    addEventListener('scroll',schedule,{passive:true});
    addEventListener('resize',schedule);
    reduced.addEventListener('change',()=>{
      if(reduced.matches) document.getAnimations().forEach(a=>a.cancel());
      schedule();
    });
    paint();
  }

  // The hero advances only on a click, a swipe or an arrow key.
  const scenes=$$('.scene'), dots=$$('.dots button'), places=['tarangire','kilimanjaro','serengeti'];
  let showAnimal;
  if(!guide){
    let scene=0;
    function chooseScene(i){
      const next=wrap(i,scenes.length);
      if(next===scene)return;
      scene=next;
      scenes.forEach((el,i)=>{
        el.classList.toggle('active',i===scene);
        el.setAttribute('aria-hidden',i!==scene);
        dots[i].setAttribute('aria-pressed',i===scene);
      });
      hero.classList.toggle('alternate',scene!==0);
      const park=byId(places[scene]);
      $('#location').href=guidePath(park.id);
      $('#location span').textContent=park.name+' National Park';
      rise($('#location'),100,8,720);
      plates.forEach(plate=>move(plate,[{transform:'scale(1.045)'},{transform:'scale(1)'}],1900));
    }
    $('.slideshow .prev').onclick=()=>chooseScene(scene-1);
    $('.slideshow .next').onclick=()=>chooseScene(scene+1);
    dots.forEach((dot,i)=>dot.onclick=()=>chooseScene(i));
    hero.addEventListener('keydown',e=>{
      if(['ArrowLeft','ArrowRight'].includes(e.key)){
        e.preventDefault();chooseScene(scene+(e.key==='ArrowRight'?1:-1));
      }
    });
    let swipe;
    hero.addEventListener('touchstart',e=>swipe=e.touches[0],{passive:true});
    hero.addEventListener('touchend',e=>{
      if(!swipe)return;
      const touch=e.changedTouches[0],dx=touch.clientX-swipe.clientX,dy=touch.clientY-swipe.clientY;
      if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.8)chooseScene(scene+(dx<0?1:-1));
      swipe=null;
    },{passive:true});

    const reel=$('.park-reel');
    const highlights=['serengeti','kilimanjaro','tarangire','ruaha','mahale','nyerere','lake-manyara'];
    for(const id of highlights){
      const park=byId(id);
      const tile=document.createElement('a');
      tile.className='destination';
      tile.href=guidePath(id);
      tile.innerHTML='<span class="art wipe"><img loading="lazy" src="assets/'+park.image+'.webp" alt=""></span>'+
        '<span class="display">'+park.name+'</span><small>'+park.caption+'</small>';
      reel.append(tile);
    }
    function advance(dir) {
      const step=reel.children[1].offsetLeft-reel.firstElementChild.offsetLeft;
      const limit=reel.scrollWidth-reel.clientWidth;
      let next=reel.scrollLeft+dir*step;
      if(dir>0 && reel.scrollLeft>=limit-3)next=0;
      if(dir<0 && reel.scrollLeft<=3)next=limit;
      reel.scrollTo({left:next,behavior:reduced.matches?'instant':'smooth'});
    }
    $('.park-tools .prev').onclick=()=>advance(-1);
    $('.park-tools .next').onclick=()=>advance(1);

    const animalPhoto=$('#animal-photo');
    const ticks=Array.from({length:48},(_,i)=>'<path d="M42 1v8" transform="rotate('+i*7.5+' 42 42)"/>').join('');
    showAnimal=function(i,animate=true) {
      const a=wildlife[i];
      $$('.animals button').forEach((btn,j)=>btn.setAttribute('aria-pressed',j===i));
      animalPhoto.src='assets/'+a.photo;
      animalPhoto.alt=a.alt;
      $('#animal-name').textContent=a.name;
      $('#swahili').textContent=a.sw;
      $('#animal-text').textContent=a.text;
      $('#species').innerHTML='<div><dt>Scientific name</dt><dd><i>'+a.species+'</i></dd></div><div><dt>Habitat</dt><dd>'+a.habitat+'</dd></div>';
      $('#animal-links').innerHTML=i===0 ?
        '<a class="story-link" href="elephant/"><span class="play"><svg class="ticks" viewBox="0 0 84 84" aria-hidden="true">'+ticks+'</svg>'+icon('play')+'</span><span>Elephant story<small>7-minute audio guide</small></span></a>':
        '<a class="editor-link" href="'+guidePath(a.park)+'">Explore '+byId(a.park).name+' National Park</a>';
      if(animate){
        move(animalPhoto,[{opacity:0,transform:'scale(1.13)'},{opacity:1,transform:'scale(1)'}],900);
        rise($('.wild-info'),0,16,720);
      }
      schedule();
    }
    wildlife.forEach((a,i)=>{
      const btn=document.createElement('button');
      btn.textContent=a.name;
      btn.onclick=()=>showAnimal(i);
      $('.animals').append(btn);
    });
    const animalNumber=Number(new URLSearchParams(location.search).get('animal'));
    showAnimal(wildlife[animalNumber]?animalNumber:0,false);
  }

  // Native dialogs keep keyboard focus inside the open guide.
  const directory=$('#directory'),search=$('#search');
  const parkQuery=$('input',directory),siteQuery=$('input',search);
  function close(){ $('dialog[open]')?.close() }
  function open(id,reset=true){
    close();
    const dialog=document.getElementById(id);
    if(id==='directory'&&reset){
      parkQuery.value='';
      directory.classList.remove('map-mode');
      $('#view-mode').textContent='Show map';
      filter='All';
      populate();
    }
    if(id==='search'){
      siteQuery.value='';
      find();
    }
    dialog.showModal();
    dialog.scrollTop=0;
    if(id==='search')siteQuery.focus();
    rise($('.dialog-body',dialog),0,15,440);
  }
  for(const d of $$('dialog')){
    const button=document.createElement('button');
    button.className='close';
    button.setAttribute('aria-label','Close');
    button.innerHTML=icon('cross');
    button.onclick=close;
    $('header',d).append(button);
    d.addEventListener('click',e=>{if(e.target===d)close()});
  }
  document.addEventListener('click',e=>{
    const button=e.target.closest('[data-dialog],[data-park]');
    if(!button)return;
    if(button.dataset.park)parkDetail(byId(button.dataset.park));
    else open(button.dataset.dialog);
  });
  $$('.menu-links a').forEach(a=>a.onclick=close);
  function visit(section){
    close();
    const target=document.getElementById(section);
    if(!target){location.assign('/TANAPA-NATIONAL-PARKS/#'+section);return}
    target.scrollIntoView({behavior:reduced.matches?'instant':'smooth'});
    history.pushState(null,'','#'+section);
  }

  function marker(park,active=false){
    const mark=document.createElement(active?'i':'button');
    if(!active){
      mark.setAttribute('aria-label',park.name+' National Park');
      mark.title=park.name;
      mark.dataset.park=park.id;
    }
    mark.style.left=((park.lng-28.3)*30/4)+'%';
    mark.style.top=((.3-park.lat)*30/3.9)+'%';
    mark.classList.toggle('current',active);
    return mark;
  }
  function parkDetail(park){location.assign(guidePath(park.id))}
  const matches=(input,str)=>input.value.toLowerCase().trim().split(/\s+/).every(t=>str.toLowerCase().includes(t));
  const parkKeywords=p=>[p.name,'National Park',p.terrain,p.notes,p.highlight].join(' ');
  let filter='All';
  const map=$('.country',directory);
  const mapped=$('#mapped-park');
  function result(title,category,action){
    const b=document.createElement(typeof action==='string'?'a':'button');
    const t=document.createElement('span'),hint=document.createElement('small');
    t.textContent=title;hint.textContent=category;
    b.append(t,hint);
    if(typeof action==='string')b.href=action;
    else b.onclick=action;
    return b;
  }
  function populate(){
    const list=$('.results',directory);
    const group=parks.filter(p=>(filter==='All'||filter===p.terrain)&&matches(parkQuery,parkKeywords(p)));
    $$('.filters button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===filter));
    $('.result-count',directory).textContent=group.length?group.length+(group.length===1?' park':' parks'):'No parks found. Try a different filter.';
    map.replaceChildren();list.replaceChildren();
    mapped.hidden=!group.length;
    function select(park,pin){
      $('.current',map)?.classList.remove('current');
      pin.classList.add('current');
      mapped.textContent=park.name;
      mapped.dataset.park=park.id;
    }
    for(const [i,park] of group.entries()){
      const pin=marker(park);
      const b=result(park.name,park.terrain,guidePath(park.id));
      const activate=()=>select(park,pin);
      b.onfocus=activate;b.onmouseenter=activate;pin.onmouseenter=activate;pin.onfocus=activate;
      map.append(pin);list.append(b);
      if(i===0||park.id===guide)activate();
    }
    list.scrollTop=0;
  }
  $('#view-mode').onclick=()=>{
    const show=directory.classList.toggle('map-mode');
    $('#view-mode').textContent=show?'Show list':'Show map';
  };
  for(const label of ['All','Savanna','Mountains','Water','Forest']){
    const b=document.createElement('button');
    b.textContent=label;b.onclick=()=>{filter=label;populate()};
    $('.filters').append(b);
  }
  const localSections=guide?$$('.chapters a').map(a=>({
    name:a.textContent,category:byId(guide).name,keywords:byId(guide).name+' '+a.dataset.words,action:()=>visit(a.hash.slice(1))
  })):[];
  const entries=[
    {name:'All national parks',category:'Directory',keywords:'Tanzania map parks locations',action:()=>open('directory')},
    ...localSections,
    {name:'Elephant story',category:'Audio guide',keywords:'listen audio 7 minute field guide tembo',action:()=>location.assign('/TANAPA-NATIONAL-PARKS/elephant/')},
    {name:'Plan your visit',category:'Travel',keywords:'fees cost reservations rates camping park rules permits seasons when weather accommodation bookings tariffs entry',action:()=>visit('visit')},
    {name:'Wildlife',category:'Field guide',keywords:'animals nature',action:()=>guide?location.assign('/TANAPA-NATIONAL-PARKS/#wildlife'):visit('wildlife')},
    {name:'Conservation',category:'TANAPA',keywords:'wildlife routes communities protection',action:()=>visit('conservation')},
    ...wildlife.map((a,i)=>({name:a.name,category:'Wildlife',keywords:[a.text,a.sw,a.species,a.habitat].join(' '),action:()=>{if(guide)location.assign('/TANAPA-NATIONAL-PARKS/?animal='+i+'#wildlife');else{showAnimal(i);visit('wildlife')}}})),
    ...parks.map(p=>({name:p.name,category:'National park',keywords:parkKeywords(p),action:guidePath(p.id)}))
  ];
  function find(){
    const term=siteQuery.value.toLowerCase().trim();
    const score=e=>e.name.toLowerCase()===term?2:Number(e.name.toLowerCase().includes(term));
    const found=term?entries.filter(e=>matches(siteQuery,[e.name,e.category,e.keywords].join(' '))).sort((a,b)=>score(b)-score(a)):entries.slice(0,5);
    const list=$('.results',search);
    list.replaceChildren(...found.map(e=>result(e.name,e.category,e.action)));
    list.scrollTop=0;
    $('.result-count',search).textContent=!term?'Explore':found.length?found.length+(found.length===1?' result':' results'):'No results. Try “Serengeti” or “fees”.';
  }
  siteQuery.oninput=find;
  parkQuery.oninput=populate;
  for(const d of [search,directory]){
    $('input',d).onkeydown=e=>{
      if(!['ArrowDown','Enter'].includes(e.key))return;
      e.preventDefault();
      const first=$('.results :is(button,a)',d);
      if(e.key==='ArrowDown')first?.focus();
      else first?.click();
    };
  }
  for(const c of guide ? [] : credits){
    const li=document.createElement('li');
    const link=(url,text)=>{
      const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';a.textContent=text;return a;
    };
    li.append(link(c.source,c.label),' · '+c.author+' · ',link(c.licenseURL,c.license));
    $('#attributions').append(li);
  }
  $$('details').forEach(d=>d.addEventListener('toggle',()=>{
    if(d.open)$$('details').forEach(other=>{if(other!==d)other.open=false});
    schedule();
  }));

  if(guide){
    const bar=$('.chapter-bar'), nav=$('.chapters'), toggle=$('#jump');
    const anchors=$$('a',nav), chapters=anchors.map(a=>document.getElementById(a.hash.slice(1)));
    const dropdown=state=>{
      toggle.setAttribute('aria-expanded',state);
      bar.classList.toggle('expanded',state);
    };
    toggle.onclick=()=>dropdown(!bar.classList.contains('expanded'));
    document.addEventListener('click',e=>{ if(!toggle.contains(e.target))dropdown(false) });
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&bar.classList.contains('expanded')){dropdown(false);toggle.focus()}});
    bar.addEventListener('focusout',e=>{if(!bar.contains(e.relatedTarget))dropdown(false)});
    let current;
    function follow(){
      const limit=bar.offsetHeight+Math.min(130,innerHeight*.23);
      const index=chapters.reduce((n,el,i)=>el.getBoundingClientRect().top<=limit?i:n,-1);
      if(index===current)return;
      current=index;
      anchors.forEach((a,i)=>i===index?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
      $('span',toggle).textContent=anchors[index]?.textContent||'Park guide';
    }
    follow();addEventListener('scroll',follow,{passive:true});addEventListener('resize',follow);
    document.addEventListener('toggle',follow,true);
  }
  $$('.reveal').forEach(prepareSection);
  const ready=Promise.allSettled([document.fonts.ready,scenes[0].decode(),$('.subject img')?.decode()]);
  Promise.race([ready,new Promise(done=>setTimeout(done,2200))]).then(()=>requestAnimationFrame(start));
})();
