/* Florile Mele — admin panel mockup. Sample data lives in memory; nothing is saved or sent anywhere.
   The real panel (Next.js + Supabase) reads the same screens from the database. */
(function(){
'use strict';

var I={
  phone:'<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
  pin:'<path d="M20 10c0 5-5.54 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.54 20.19 4 15 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
  check:'<path d="M20 6 9 17l-5-5"/>',
  go:'<path d="m9 18 6-6-6-6"/>',
  back:'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
  alert:'<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5v.01"/>',
  up:'<path d="m18 15-6-6-6 6"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  x:'<path d="M5 5l14 14M19 5 5 19"/>',
  later:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/><path d="M9 15h6M13 13l2 2-2 2"/>',
  truck:'<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
  gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C10 3 11.5 5.5 12 8c.5-2.5 2-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
  heart:'<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9v11a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9"/>',
  more:'<circle cx="5" cy="12" r="1.25"/><circle cx="12" cy="12" r="1.25"/><circle cx="19" cy="12" r="1.25"/>',
  flower:'<path d="M12 22v-9"/><path d="M12 13c-3.3 0-5-2.2-5-5V4l2.5 2L12 3l2.5 3L17 4v4c0 2.8-1.7 5-5 5Z"/><path d="M12 19c-2-2-4.5-2.5-7-2 1 2.5 3.5 3.5 7 2Z"/>',
  sliders:'<path d="M21 5h-7M10 5H3M21 12h-9M8 12H3M21 19h-5M12 19H3M14 3v4M8 10v4M16 17v4"/>',
  site:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  out:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>'
};
function ic(n){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+I[n]+'</svg>'}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function lei(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' lei'}
function wk(n){return n+(n===1?' săptămână':n<20?' săptămâni':' de săptămâni')}
function tel(t){return 'tel:+373'+t.replace(/\D/g,'').replace(/^0/,'')}
function map(a){return 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(a)}
/* one dot per gifted week, filled when delivered */
function weeks(done,all){
  if(!all)return '';
  var h='',n=Math.min(all,78);
  for(var i=0;i<n;i++)h+='<i'+(i<done?' class="on"':'')+'></i>';
  return '<span class="weeks" role="img" aria-label="'+done+' livrate din '+all+' dăruite">'+h+'</span>';
}
/* the gift tag with the guest's message */
function tag(msg,from,copyable){
  return '<div class="tag'+(msg&&copyable?'':' plain')+'">'+(msg?'<q>'+esc(msg)+'</q>':'')+'<p class="from">'+(msg?'de la ':'Fără mesaj. De la ')+esc(from)+'</p>'+
    (msg&&copyable?'<button type="button" data-act="copy" data-text="'+esc(msg+'\n'+from)+'" data-ok="Mesaj copiat">Copiază textul pentru bilețel</button>':'')+'</div>';
}

/* ---- sample data (invented for the mockup; names, phones and addresses are not real) ---- */
var BQ=[
  {id:'d',n:'Delicat',p:450,img:'img/card-delicat-t.jpg',on:true,desc:'Trandafiri de grădină roz, în vază mică.'},
  {id:'c',n:'Clasic',p:650,img:'img/card-clasic-t.jpg',on:true,desc:'Dalii, lisianthus și eucalipt, în vas de ceramică.'},
  {id:'g',n:'Generos',p:900,img:'img/card-generos-t2.jpg',on:true,desc:'Buchet mare, legat de mână, în roșu și roz.'}
];
function bq(id){return BQ.filter(function(b){return b.id===id})[0]}
var CP=[
  {id:'c1',n:'Ana & Mihai',wed:'14 iunie 2027',slug:'ana-mihai-7k2p',open:true,arch:false,addr:'str. Florilor 12, ap. 8, Chișinău',tel:'069 000 101',first:'21 iunie 2027',day:'luni',gifted:18,done:0,next:'luni, 21 iunie 2027',text:'',hist:[]},
  {id:'c2',n:'Elena & Victor',wed:'12 septembrie 2026',slug:'elena-victor-m4tx',open:true,arch:false,addr:'str. Trandafirilor 5, ap. 21, Chișinău',tel:'069 000 102',first:'22 septembrie 2026',day:'marți',gifted:14,done:11,next:'marți, 8 decembrie (întârziată)',text:'',hist:[['1 dec','Clasic','Ion Rusu'],['24 nov','Delicat','Tatiana Munteanu'],['17 nov','Clasic','Ion Rusu']]},
  {id:'c3',n:'Cristina & Dan',wed:'3 octombrie 2026',slug:'cristina-dan-9hq3',open:true,arch:false,addr:'bd. Lalelelor 40, ap. 3, Chișinău',tel:'069 000 103',first:'9 octombrie 2026',day:'vineri',gifted:22,done:9,next:'vineri, 11 decembrie',text:'',hist:[['4 dec','Generos','Familia Ceban'],['27 nov','Clasic','Olga Sîrbu'],['20 nov','Clasic','Olga Sîrbu']]},
  {id:'c4',n:'Irina & Andrei',wed:'24 octombrie 2026',slug:'irina-andrei-x7pd',open:false,arch:false,addr:'str. Bujorilor 17, Durlești',tel:'069 000 104',first:'31 octombrie 2026',day:'sâmbătă',gifted:8,done:6,next:'sâmbătă, 12 decembrie',text:'',hist:[['5 dec','Delicat','Nicoleta Rotaru'],['28 nov','Delicat','Nicoleta Rotaru']]},
  {id:'c5',n:'Daniela & Sergiu',wed:'5 septembrie 2026',slug:'daniela-sergiu-2bwn',open:false,arch:false,addr:'str. Crinilor 9, ap. 14, Chișinău',tel:'069 000 105',first:'14 septembrie 2026',day:'luni',gifted:12,done:12,next:'',text:'',hist:[['7 dec','Clasic','Vera Lungu'],['30 nov','Generos','Colegii de la birou']]}
];
function cp(id){return CP.filter(function(c){return c.id===id})[0]}
/* the week 7–13 December 2026; today is Friday the 11th (day index 4) */
var WD=['luni','marți','miercuri','joi','vineri','sâmbătă','duminică'],TODAY=4;
function dayName(d){return WD[d]+', '+(7+d)+' decembrie'}
function cap(s){return s.charAt(0).toUpperCase()+s.slice(1)}
var DL=[
  {id:'l1',c:'c2',d:1,b:'c',from:'Maria Popescu',msg:'Casă de piatră!'},
  {id:'l2',c:'c3',d:4,b:'g',from:'Nașii, Lilia și Pavel',msg:'Să vă fie casa plină de flori și de bucurii.'},
  {id:'l3',c:'c4',d:5,b:'d',from:'Nicoleta Rotaru',msg:''}
];
var DONE=[{c:'c5',d:0,b:'c',from:'Vera Lungu'}];
var RS=[
  {id:'r1',code:'FM-7K2P',c:'c1',g:'Doina Cojocaru',tel:'069 000 201',it:[['c',2]],msg:'Să vă iubiți frumos!',date:'azi, 10:42',st:'wait'},
  {id:'r2',code:'FM-Q8ZD',c:'c1',g:'Vlad Negru',tel:'069 000 202',it:[['g',1],['d',1]],msg:'',date:'ieri, 19:05',st:'wait'},
  {id:'r3',code:'FM-3HXA',c:'c3',g:'Olga Sîrbu',tel:'069 000 203',it:[['c',3]],msg:'Câte un buchet pentru fiecare lună de iarnă.',date:'9 decembrie, 14:20',st:'wait'},
  {id:'r4',code:'FM-P2LM',c:'c1',g:'Familia Ursu',tel:'069 000 204',it:[['g',4]],msg:'Cu drag, de la toți ai noștri.',date:'8 decembrie, 11:10',st:'paid',paid:'8 decembrie'},
  {id:'r5',code:'FM-T6VB',c:'c2',g:'Ion Rusu',tel:'069 000 205',it:[['c',2]],msg:'Casă de piatră!',date:'2 decembrie, 09:30',st:'paid',paid:'3 decembrie'},
  {id:'r6',code:'FM-N9RC',c:'c4',g:'Nicoleta Rotaru',tel:'069 000 206',it:[['d',3]],msg:'',date:'20 noiembrie, 16:45',st:'paid',paid:'21 noiembrie'},
  {id:'r7',code:'FM-W4GE',c:'c1',g:'Radu Botnari',tel:'069 000 207',it:[['d',1]],msg:'',date:'5 decembrie, 12:00',st:'off'}
];
function rs(id){return RS.filter(function(r){return r.id===id})[0]}
function units(r){return r.it.reduce(function(s,i){return s+i[1]},0)}
function total(r){return r.it.reduce(function(s,i){return s+bq(i[0]).p*i[1]},0)}
var SET={pay:'Exemplu: plata se face la atelier sau prin transfer. Vă sunăm noi pentru detalii.',tel:'069 539 316',addr:'str. Uzinelor 5, Chișinău',prog:'luni–vineri, 8:00–17:00',mail:''};
var SITE='domeniul-vostru.md';
var filter='wait';

/* ---- shell ---- */
var NAV=[['acasa','Acasă','home'],['livrari','Livrări','truck'],['rezervari','Rezervări','gift'],['nunti','Nunți','heart'],['buchete','Buchete','flower'],['setari','Setări','sliders']];
var $=function(id){return document.getElementById(id)};
var app=$('app'),view=$('view'),top=$('top');
function waiting(){return RS.filter(function(r){return r.st==='wait'}).length}
function nav(cur){
  var w=waiting(),b=w?'<span class="n" aria-hidden="true">'+w+'</span>':'',say=w?'<span class="vh">, '+w+' în așteptare</span>':'';
  var on=function(k){return cur===k?' aria-current="page"':''};
  /* wide screens: side menu, icon beside the label */
  $('sidenav').innerHTML=NAV.map(function(n){var r=n[0]==='rezervari';return '<a href="#/'+n[0]+'"'+on(n[0])+'>'+ic(n[2])+'<span>'+n[1]+(r?say:'')+'</span>'+(r?b:'')+'</a>'}).join('')+
    '<hr><a href="index.html">'+ic('site')+'<span>Vezi site-ul</span></a><a href="#/login">'+ic('out')+'<span>Ieșire</span></a>';
  /* phones: bottom bar, icon over the label; the current screen gets the filled marker */
  var tab=function(k,label,icon,cur1,extra){return '<a href="#/'+k+'"'+(cur1?' aria-current="page"':'')+'><span class="ti">'+ic(icon)+(extra?b:'')+'</span><span>'+label+(extra?say:'')+'</span></a>'};
  var more=cur==='buchete'||cur==='setari'||cur==='mai-mult';
  $('tabs').innerHTML=NAV.slice(0,4).map(function(n){return tab(n[0],n[1],n[2],cur===n[0],n[0]==='rezervari')}).join('')+tab('mai-mult','Mai mult','more',more,false);
}
/* top bar: logo and today's date on the main screens, a way back on the inner ones */
function head(title,back,backLabel){
  top.innerHTML=(back?'<a class="back" href="'+back+'">'+ic('back')+esc(backLabel)+'</a>':'<a class="logo" href="#/acasa" aria-label="Florile Mele, acasă"><span class="mark"></span></a>')+'<span class="day">'+dayName(TODAY)+'</span>';
  document.title=title+' — Panou Florile Mele';
  return '<h1>'+esc(title)+'</h1>';
}

/* ---- toast with undo, confirm sheet ---- */
var toastEl=$('toast'),toastT=0;
function toast(text,undo){
  clearTimeout(toastT);
  toastEl.hidden=true;
  toastEl.firstElementChild.textContent=text;
  var b=toastEl.lastElementChild;
  b.hidden=!undo;
  b.onclick=function(){toastEl.hidden=true;undo();render()};
  toastEl.hidden=false;
  toastT=setTimeout(function(){toastEl.hidden=true},undo?6000:3000);
}
var sheet=$('sheet');
function confirmSheet(title,text,okLabel,ok){
  $('sheet-t').textContent=title;$('sheet-p').textContent=text;$('sheet-ok').textContent=okLabel;
  $('sheet-ok').onclick=function(){sheet.close();ok();render()};
  if(sheet.showModal)sheet.showModal();else if(window.confirm(title+'\n'+text)){ok();render()}
}
$('sheet-no').onclick=function(){sheet.close()};
sheet.addEventListener('click',function(e){if(e.target===sheet)sheet.close()});
function copy(text,okMsg){
  var fail=function(){toast('Nu am putut copia. Țineți apăsat pe text și copiați.')};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(function(){toast(okMsg)},fail);
  else fail();
}

/* ---- views ---- */
var V={};

function delivery(d){
  var c=cp(d.c),b=bq(d.b),late=d.d<TODAY;
  return '<article class="it" data-day="'+d.d+'">'+(late?'<p class="was">'+ic('alert')+'Trebuia livrat '+dayName(d.d)+'</p><br>':'')+
    '<div class="dl-h"><img src="'+b.img+'" alt="Buchet '+b.n+'" width="72" height="96" loading="lazy"><div><h3 class="nm"><a href="#/nunti/'+c.id+'">'+esc(c.n)+'</a></h3>'+
    '<p class="what">Buchet '+b.n+' <span>săptămâna '+(c.done+1)+' din '+c.gifted+'</span></p>'+weeks(c.done,c.gifted)+'<p class="addr">'+esc(c.addr)+'</p></div></div>'+
    tag(d.msg,d.from,true)+
    '<div class="row"><a class="sq" href="'+tel(c.tel)+'" aria-label="Sună mirii, '+c.tel+'">'+ic('phone')+'<span aria-hidden="true">Sună</span></a>'+
    '<a class="sq" href="'+map(c.addr)+'" target="_blank" rel="noopener" aria-label="Deschide adresa în hartă">'+ic('pin')+'<span aria-hidden="true">Hartă</span></a>'+
    '<button type="button" class="sq" data-act="later" data-id="'+d.id+'" aria-label="Amână cu o săptămână">'+ic('later')+'<span aria-hidden="true">Amână</span></button>'+
    '<button type="button" class="btn" data-act="done" data-id="'+d.id+'">'+ic('check')+'Livrat</button></div></article>';
}
/* start screen: what needs doing today, at a glance */
V.acasa=function(){
  var late=DL.filter(function(d){return d.d<TODAY}),now=DL.filter(function(d){return d.d===TODAY}),todo=late.concat(now);
  var wait=RS.filter(function(r){return r.st==='wait'}),sum=wait.reduce(function(s,r){return s+total(r)},0);
  var open=CP.filter(function(c){return c.open&&!c.arch}).length,left=CP.reduce(function(s,c){return s+(c.gifted-c.done)},0),gifted=CP.reduce(function(s,c){return s+c.gifted},0);
  var stat=function(href,icon,n,label,sub,warn){return '<a class="stat" href="'+href+'">'+ic(icon)+'<b>'+n+'</b><span>'+label+'</span><small'+(warn?' class="late"':'')+'>'+sub+'</small></a>'};
  var h=head('Azi')+'<p class="under">'+cap(dayName(TODAY))+'</p><div class="stats">'+
    stat('#/livrari','truck',todo.length,todo.length===1?'livrare de făcut':'livrări de făcut',late.length?(late.length===1?'una întârziată':late.length+' întârziate'):'toate la timp',late.length)+
    stat('#/rezervari','gift',wait.length,wait.length===1?'plată de confirmat':'plăți de confirmat',wait.length?lei(sum)+' în total':'nimic de confirmat')+
    stat('#/nunti','heart',open,open===1?'nuntă primește cadouri':'nunți primesc cadouri',CP.length+' cupluri în total')+
    stat('#/nunti','flower',left,'săptămâni de livrat','din '+gifted+' dăruite')+'</div><div class="cols">';
  h+='<section><div class="sec-h"><h2>De livrat azi</h2><a class="txt" href="#/livrari">Toate</a></div>'+(todo.length?'<div class="list">'+todo.map(function(d){var c=cp(d.c),b=bq(d.b),l=d.d<TODAY;
    return '<div class="li"><img src="'+b.img+'" alt="" width="44" height="56" loading="lazy"><span class="t"><b>'+esc(c.n)+'</b><small'+(l?' class="late"':'')+'>'+(l?'Întârziată din '+WD[d.d]:'Buchet '+b.n)+'</small></span><button type="button" class="btn mini" data-act="done" data-id="'+d.id+'" aria-label="Livrat: '+esc(c.n)+'">'+ic('check')+'Livrat</button></div>'}).join('')+'</div>':'<p class="empty">Nimic de livrat azi.</p>')+'</section>';
  h+='<section><div class="sec-h"><h2>Plăți de confirmat</h2><a class="txt" href="#/rezervari">Toate</a></div>'+(wait.length?'<div class="list">'+wait.map(function(r){
    return '<div class="li"><span class="t"><b>'+esc(r.g)+'</b><small>'+lei(total(r))+', pentru '+esc(cp(r.c).n)+'</small></span><button type="button" class="btn mini" data-act="paid" data-id="'+r.id+'" aria-label="Confirmă plata: '+esc(r.g)+'">Confirmă</button></div>'}).join('')+'</div>':'<p class="empty">Nicio plată nu așteaptă.</p>')+'</section>';
  return h+'</div>';
};
V.livrari=function(){
  var h=head('Livrări')+'<p class="under">săptămâna 7–13 decembrie</p>';
  /* the week at a glance: what is left, what is late, what is done */
  h+='<div class="week">'+WD.map(function(w,d){
    var todo=DL.filter(function(x){return x.d===d}),done=DONE.filter(function(x){return x.d===d}).length,late=d<TODAY&&todo.length;
    var marks=todo.map(function(){return '<i'+(late?' class="late"':'')+'></i>'}).join('')+(done?ic('check'):'');
    var say=w+' '+(7+d)+(d===TODAY?', azi':'')+(todo.length?', '+(late?(todo.length===1?'o livrare întârziată':todo.length+' livrări întârziate'):todo.length+' de livrat'):'')+(done?', '+done+' livrate':'');
    var inner='<small aria-hidden="true">'+w.charAt(0).toUpperCase()+'</small><b aria-hidden="true">'+(7+d)+'</b><span class="mk" aria-hidden="true">'+marks+'</span>';
    return todo.length?'<button type="button" class="'+(d===TODAY?'now':'')+'" data-act="day" data-d="'+d+'" aria-label="'+say+'">'+inner+'</button>':'<span class="'+(d===TODAY?'now':'')+'" role="img" aria-label="'+say+'">'+inner+'</span>';
  }).join('')+'</div>';
  var late=DL.filter(function(d){return d.d<TODAY}),now=DL.filter(function(d){return d.d===TODAY}),soon=DL.filter(function(d){return d.d>TODAY});
  if(!DL.length)h+='<p class="empty">Nicio livrare de făcut săptămâna asta.</p>';
  h+='<div class="cols">';
  if(late.length)h+='<section><h2 class="grp late">'+(late.length===1?'O livrare întârziată':late.length+' livrări întârziate')+'</h2>'+late.map(delivery).join('')+'</section>';
  if(now.length)h+='<section><h2 class="grp">Azi<small>'+dayName(TODAY)+'</small></h2>'+now.map(delivery).join('')+'</section>';
  var days={};soon.forEach(function(d){(days[d.d]=days[d.d]||[]).push(d)});
  Object.keys(days).forEach(function(k){h+='<section><h2 class="grp">'+(+k===TODAY+1?'Mâine':cap(WD[k]))+'<small>'+dayName(+k)+'</small></h2>'+days[k].map(delivery).join('')+'</section>'});
  if(DONE.length)h+='<section><h2 class="grp">Livrate</h2><ul class="hist">'+DONE.map(function(d){return '<li><span>'+esc(cp(d.c).n)+'<small>Buchet '+bq(d.b).n+', de la '+esc(d.from)+'</small></span><span>'+WD[d.d]+'</span></li>'}).join('')+'</ul></section>';
  return h+'</div>';
};

function reservation(r,inCouple){
  var c=cp(r.c);
  var st='<p class="st">'+(r.st==='wait'?'<span class="pill wait">Așteaptă plata</span>':r.st==='paid'?'<span class="pill ok">'+ic('check')+'Plătită pe '+r.paid+'</span>':'<span class="pill">Anulată</span>')+'<span class="when">'+r.code+', '+r.date+'</span></p>';
  return '<article class="it rv"><div class="rv-h"><h3 class="nm">'+esc(r.g)+'</h3><b>'+lei(total(r))+'</b></div>'+
    '<p class="what">'+wk(units(r))+': '+r.it.map(function(i){return bq(i[0]).n+' × '+i[1]}).join(', ')+'</p>'+
    (inCouple?'':'<p class="small">pentru <a href="#/nunti/'+c.id+'">'+esc(c.n)+'</a></p>')+st+
    (r.msg?tag(r.msg,r.g,false):'')+
    '<div class="row"><a class="sq" href="'+tel(r.tel)+'" aria-label="Sună oaspetele, '+r.tel+'">'+ic('phone')+'<span aria-hidden="true">Sună</span></a>'+
    (r.st==='off'?'':'<button type="button" class="sq warn" data-act="off" data-id="'+r.id+'" aria-label="Anulează rezervarea">'+ic('x')+'<span aria-hidden="true">Anulează</span></button>')+
    (r.st==='wait'?'<button type="button" class="btn" data-act="paid" data-id="'+r.id+'">'+ic('check')+'Confirmă plata</button>':'')+'</div></article>';
}
V.rezervari=function(){
  var F=[['wait','În așteptare'],['paid','Plătite'],['off','Anulate']];
  var list=RS.filter(function(r){return r.st===filter});
  return head('Rezervări')+'<div class="fl" role="group" aria-label="Arată rezervările">'+F.map(function(f){var n=RS.filter(function(r){return r.st===f[0]}).length;return '<button type="button" data-act="filter" data-f="'+f[0]+'" aria-pressed="'+(filter===f[0])+'">'+f[1]+' <span>'+n+'</span></button>'}).join('')+'</div>'+
    (list.length?'<div class="cols">'+list.map(function(r){return reservation(r)}).join('')+'</div>':'<p class="empty">'+(filter==='wait'?'Nicio rezervare nu așteaptă plata.':filter==='paid'?'Nicio rezervare plătită încă.':'Nicio rezervare anulată.')+'</p>');
};

function state(c){return c.arch?'Arhivată':c.open?'Primește cadouri':'Nu mai primește cadouri'}
V.nunti=function(){
  return head('Nunți')+'<a class="btn wide" href="#/nunti/nou" style="margin:16px 0 8px">Adaugă un cuplu</a><div class="cols">'+CP.map(function(c){
    return '<a class="cp" href="#/nunti/'+c.id+'"><span class="nm">'+esc(c.n)+'</span><span class="small">nunta: '+c.wed+'</span>'+weeks(c.done,c.gifted)+
      '<span class="small">'+(c.gifted?c.done+' din '+c.gifted+' săptămâni livrate':'Nicio săptămână dăruită încă')+(c.next?'. Urmează '+c.next:c.gifted?'. Gata':'')+'</span><span class="pill'+(c.arch?'':c.open?' ok':'')+'">'+state(c)+'</span>'+ic('go')+'</a>';
  }).join('')+'</div>';
};

V.cuplu=function(id){
  var c=cp(id);if(!c)return V.nunti();
  var left=c.gifted-c.done,url=SITE+'/nunta/'+c.slug,edit='#/nunti/'+c.id+'/editare',mine=RS.filter(function(r){return r.c===c.id&&r.st!=='off'});
  return '<div class="narrow">'+head(c.n,'#/nunti','Nunți')+'<p class="under">nunta: '+c.wed+'</p>'+weeks(c.done,c.gifted)+
    '<p class="small" style="margin-top:10px">'+(c.gifted?wk(c.gifted)+' dăruite, '+c.done+' livrate, '+left+' rămase':'Nicio săptămână dăruită încă')+'</p>'+
    '<section class="blk"><h2>Linkul pentru oaspeți</h2><span class="url">'+url+'</span>'+
      '<button type="button" class="btn wide" data-act="copy" data-text="https://'+url+'" data-ok="Link copiat">Copiază linkul</button>'+
      '<div class="acts two" style="margin-top:8px"><button type="button" class="btn ghost" data-act="share" data-id="'+c.id+'">Trimite</button><button type="button" class="btn ghost" data-act="qr">Cod QR</button></div></section>'+
    '<section class="blk"><h2>Livrări</h2><p class="small">'+(c.next?'Următoarea: '+c.next:c.gifted?'Nu mai sunt săptămâni de livrat.':'Încep după prima rezervare plătită.')+'</p>'+
      (c.next?'<button type="button" class="txt" style="margin-left:-12px" data-act="later-c" data-id="'+c.id+'">Amână cu o săptămână</button>':'')+
      '<button type="button" class="sw" role="switch" aria-checked="'+c.open+'" data-act="open" data-id="'+c.id+'" style="border-top:1px solid var(--line);margin-top:12px"><span>Primește cadouri<small>'+(c.open?'Oaspeții pot rezerva buchete pe pagina mirilor.':'Pagina mirilor arată „Lista nu mai este activă”.')+'</small></span><i></i></button>'+
      '<button type="button" class="sw" role="switch" aria-checked="'+c.arch+'" data-act="arch" data-id="'+c.id+'"'+(left?' disabled aria-describedby="arch-why"':'')+' style="border-bottom:0"><span>Arhivată<small id="arch-why">'+(left?'Se poate arhiva după ce livrați cele '+wk(left)+' rămase.':'Cuplul dispare din listele de lucru.')+'</small></span><i></i></button></section>'+
    '<section class="blk"><h2>Datele mirilor</h2><div class="lns">'+
      (c.addr?'<a class="ln" href="'+map(c.addr)+'" target="_blank" rel="noopener">'+ic('pin')+'<span>'+esc(c.addr)+'</span><em>Hartă</em></a>':'<a class="ln" href="'+edit+'">'+ic('pin')+'<span>Adresa de livrare lipsește</span><em>Adaugă</em></a>')+
      (c.tel?'<a class="ln" href="'+tel(c.tel)+'">'+ic('phone')+'<span>'+esc(c.tel)+'</span><em>Sună</em></a>':'<a class="ln" href="'+edit+'">'+ic('phone')+'<span>Telefonul mirilor lipsește</span><em>Adaugă</em></a>')+
      '<div class="ln"><span>Livrăm '+c.day+(c.first?'<small>prima livrare: '+esc(c.first)+'</small>':'<small>prima livrare nu e stabilită</small>')+'</span></div></div>'+
      '<a class="txt" style="margin-left:-12px" href="'+edit+'">Schimbă datele</a></section>'+
    '<section class="blk"><h2>Rezervări</h2>'+(mine.length?mine.map(function(r){return reservation(r,true)}).join(''):'<p class="empty">Nicio rezervare încă.</p>')+'</section>'+
    '<section class="blk"><h2>Ce am livrat</h2>'+(c.hist.length?'<ul class="hist">'+c.hist.map(function(x){return '<li><span>Buchet '+x[1]+'<small>de la '+esc(x[2])+'</small></span><span>'+x[0]+'</span></li>'}).join('')+'</ul>':'<p class="empty">Nicio livrare încă.</p>')+'</section></div>';
};

function field(id,label,val,o){
  o=o||{};
  var a=' id="'+id+'" name="'+id+'"'+(o.req?' required':'')+(o.ac?' autocomplete="'+o.ac+'"':' autocomplete="off"')+(o.mode?' inputmode="'+o.mode+'"':'')+' aria-describedby="'+id+'-h '+id+'-e"';
  var ctl=o.type==='area'?'<textarea'+a+'>'+esc(val||'')+'</textarea>':o.type==='select'?'<select'+a+'>'+o.opts.map(function(x){return '<option'+(x===val?' selected':'')+'>'+x+'</option>'}).join('')+'</select>':'<input'+a+' type="'+(o.type||'text')+'" value="'+esc(val||'')+'">';
  return '<div class="f"><label for="'+id+'">'+label+(o.req?'':' <span class="opt">(opțional)</span>')+'</label>'+ctl+'<p class="hint" id="'+id+'-h">'+(o.hint||'')+'</p><p class="err" id="'+id+'-e" hidden>'+ic('alert')+'<span>'+(o.err||'Completați acest câmp.')+'</span></p></div>';
}
V.cupluForm=function(id){
  var c=id?cp(id):null;
  return '<form class="narrow" data-form="cuplu" data-id="'+(c?c.id:'')+'" novalidate>'+head(c?'Schimbă datele':'Cuplu nou',c?'#/nunti/'+c.id:'#/nunti',c?c.n:'Nunți')+
    field('n','Numele mirilor',c&&c.n,{req:true,hint:'Așa apar pe pagina lor, de exemplu „Ana & Mihai”.',err:'Scrieți numele mirilor.'})+
    field('wed','Data nunții',c&&c.wed,{req:true,hint:'De exemplu: 14 iunie 2027.',err:'Scrieți data nunții.'})+
    field('day','Ziua în care livrăm',c?c.day:'luni',{type:'select',opts:WD,req:true})+
    field('addr','Adresa de livrare',c&&c.addr,{ac:'street-address',hint:'O puteți adăuga și mai târziu, înainte de prima livrare.'})+
    field('tel','Telefonul mirilor',c&&c.tel,{type:'tel',mode:'tel',hint:'Ca să-i sunați înainte de livrare.',err:'Scrieți un număr de telefon, de exemplu 069 123 456.'})+
    field('first','Prima livrare',c&&c.first,{hint:'De obicei, la o săptămână după nuntă.'})+
    field('text','Text pe pagina mirilor',c&&c.text,{type:'area',hint:'Dacă rămâne gol, folosim textul obișnuit.'})+
    '<div class="save"><button class="btn wide" type="submit">'+(c?'Salvează datele':'Adaugă cuplul')+'</button></div></form>';
};

V.buchete=function(){
  return '<div class="narrow">'+head('Buchete','#/mai-mult','Mai mult')+'<p class="under">Aceleași buchete apar pe paginile tuturor mirilor, în ordinea de aici.</p>'+BQ.map(function(b,i){
    return '<article class="it"><div class="bq"><img src="'+b.img+'" alt="Buchet '+b.n+'" width="96" height="128" loading="lazy"><div><h3 class="nm">'+b.n+'</h3><p class="price">'+lei(b.p)+'</p>'+
      '<div class="ord"><button type="button" data-act="bq-up" data-id="'+b.id+'" aria-label="Mută '+b.n+' mai sus"'+(i===0?' disabled':'')+'>'+ic('up')+'</button><button type="button" data-act="bq-down" data-id="'+b.id+'" aria-label="Mută '+b.n+' mai jos"'+(i===BQ.length-1?' disabled':'')+'>'+ic('down')+'</button></div></div></div>'+
      '<button type="button" class="sw" role="switch" aria-checked="'+b.on+'" data-act="bq-on" data-id="'+b.id+'" style="margin-top:12px;border-top:1px solid var(--line)"><span>Se vede pe pagini<small>'+(b.on?'Oaspeții îl pot alege.':'Ascuns pentru oaspeți.')+'</small></span><i></i></button>'+
      '<a class="txt" style="margin-left:-12px" href="#/buchete/'+b.id+'">Schimbă numele, prețul sau poza</a></article>';
  }).join('')+'</div>';
};
V.buchetForm=function(id){
  var b=bq(id);if(!b)return V.buchete();
  return '<form class="narrow" data-form="buchet" data-id="'+b.id+'" novalidate>'+head('Buchet '+b.n,'#/buchete','Buchete')+
    '<div class="pic"><img src="'+b.img+'" alt="Poza de acum a buchetului '+b.n+'" width="96" height="128"><div><label class="btn ghost" for="foto">Schimbă poza</label><input id="foto" type="file" accept="image/*" style="position:absolute;opacity:0;width:1px;height:1px"><p class="small" style="margin-top:8px">Poză pe înalt, la lumină naturală.</p></div></div>'+
    field('bn','Numele buchetului',b.n,{req:true,err:'Scrieți numele buchetului.'})+
    field('bp','Prețul, în lei',b.p,{req:true,mode:'numeric',hint:'Rezervările deja făcute păstrează prețul vechi.',err:'Scrieți prețul în cifre, de exemplu 650.'})+
    field('bd','Descriere scurtă',b.desc,{type:'area',hint:'Un rând despre ce flori are.'})+
    '<div class="save"><button class="btn wide" type="submit">Salvează buchetul</button></div></form>';
};

V.setari=function(){
  return '<form class="narrow" data-form="setari" novalidate>'+head('Setări','#/mai-mult','Mai mult')+
    field('pay','Cum plătește oaspetele',SET.pay,{type:'area',req:true,hint:'Textul apare oaspetelui imediat după rezervare, lângă sumă și codul rezervării.',err:'Scrieți cum se plătește.'})+
    field('mail','Email pentru rezervări noi',SET.mail,{type:'email',ac:'email',mode:'email',hint:'Aici primiți un mesaj la fiecare rezervare nouă.',err:'Scrieți o adresă de email, de exemplu nume@exemplu.md.'})+
    field('stel','Telefonul florăriei',SET.tel,{type:'tel',mode:'tel',req:true,err:'Scrieți un număr de telefon.'})+
    field('saddr','Adresa atelierului',SET.addr,{req:true})+
    field('sprog','Program',SET.prog,{req:true})+
    '<div class="save"><button class="btn wide" type="submit">Salvează setările</button></div></form>';
};

V['mai-mult']=function(){
  return head('Mai mult')+'<div class="more narrow" style="margin-top:16px">'+
    '<a href="#/buchete">'+ic('flower')+'<span>Buchete<small>nume, prețuri, poze, ordine</small></span>'+ic('go')+'</a>'+
    '<a href="#/setari">'+ic('sliders')+'<span>Setări<small>plată, contact, anunțuri pe email</small></span>'+ic('go')+'</a>'+
    '<a href="index.html">'+ic('site')+'<span>Vezi site-ul</span>'+ic('go')+'</a>'+
    '<a href="#/login">'+ic('out')+'<span>Ieșire din cont</span>'+ic('go')+'</a></div>';
};

V.login=function(){
  document.title='Intră în panou — Florile Mele';
  return '<form class="login" data-form="login" novalidate><div class="login-hd"><img src="img/logo-full.png" alt="Florile Mele" width="704" height="576"></div><div class="login-bd"><h1>Panoul florăriei</h1>'+
    field('email','Email','',{type:'email',ac:'username',mode:'email',req:true,err:'Scrieți adresa de email.'})+
    field('pass','Parolă','',{type:'password',ac:'current-password',req:true,err:'Scrieți parola.'})+
    '<button class="btn wide" type="submit">Intră în panou</button></div></form>';
};

/* ---- routing ---- */
function render(){
  var p=location.hash.replace(/^#\/?/,'').split('/'),cur=p[0]||'acasa',html;
  app.classList.toggle('bare',cur==='login');
  if(cur==='nunti'&&p[1]==='nou')html=V.cupluForm();
  else if(cur==='nunti'&&p[1]&&p[2]==='editare')html=V.cupluForm(p[1]);
  else if(cur==='nunti'&&p[1])html=V.cuplu(p[1]);
  else if(cur==='buchete'&&p[1])html=V.buchetForm(p[1]);
  else if(V[cur])html=V[cur]();
  else{cur='acasa';html=V.acasa()}
  nav(cur);
  view.innerHTML=html;
}
window.addEventListener('hashchange',function(){render();window.scrollTo(0,0);view.focus({preventScroll:true})});

/* ---- actions ---- */
function slug(n){
  var m={'ă':'a','â':'a','î':'i','ș':'s','ş':'s','ț':'t','ţ':'t'},abc='abcdefghjkmnpqrstuvwxyz23456789',r='';
  for(var i=0;i<4;i++)r+=abc[Math.floor(Math.random()*abc.length)];
  return n.toLowerCase().replace(/[ăâîșşțţ]/g,function(c){return m[c]}).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')+'-'+r;
}
function refocus(t){var n=view.querySelector('[data-act="'+t.dataset.act+'"][data-id="'+t.dataset.id+'"]');if(n)n.focus()}
document.addEventListener('click',function(e){
  var t=e.target.closest('[data-act]');if(!t||t.disabled)return;
  var a=t.dataset.act,id=t.dataset.id;
  if(a==='copy')return copy(t.dataset.text,t.dataset.ok);
  if(a==='filter'){filter=t.dataset.f;render();var fb=view.querySelector('[data-f="'+filter+'"]');if(fb)fb.focus();return}
  if(a==='day'){var el=view.querySelector('.it[data-day="'+t.dataset.d+'"]');if(el){var y=el.closest('section').getBoundingClientRect().top+window.scrollY-64;window.scrollTo({top:y,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}return}
  if(a==='qr')return toast('În machetă codul QR nu se descarcă.');
  if(a==='share'){
    var c0=cp(id),u='https://'+SITE+'/nunta/'+c0.slug;
    if(navigator.share)navigator.share({title:c0.n+' — flori după nuntă',url:u}).catch(function(){});
    else copy(u,'Link copiat');
    return;
  }
  if(a==='done'){
    var i=DL.map(function(d){return d.id}).indexOf(id),d=DL[i],c=cp(d.c),prevNext=c.next;
    DL.splice(i,1);DONE.push({c:d.c,d:TODAY,b:d.b,from:d.from});c.done++;c.hist.unshift(['11 dec',bq(d.b).n,d.from]);
    c.next=c.done>=c.gifted?'':WD[d.d]+', '+(14+d.d)+' decembrie';
    render();
    return toast('Livrat: '+c.n,function(){DONE.pop();c.done--;c.hist.shift();c.next=prevNext;DL.splice(i,0,d)});
  }
  if(a==='later'){
    var j=DL.map(function(d){return d.id}).indexOf(id),dd=DL[j];
    DL.splice(j,1);render();
    return toast('Amânată cu o săptămână: '+cp(dd.c).n,function(){DL.splice(j,0,dd)});
  }
  if(a==='later-c')return toast('Următoarea livrare a fost mutată cu o săptămână.');
  if(a==='paid'){
    var r=rs(id),cc=cp(r.c);
    r.st='paid';r.paid='11 decembrie';cc.gifted+=units(r);render();
    return toast('Plată confirmată: '+r.g+', '+lei(total(r)),function(){r.st='wait';delete r.paid;cc.gifted-=units(r)});
  }
  if(a==='off'){
    var r2=rs(id),paid=r2.st==='paid';
    return confirmSheet('Anulați rezervarea?',r2.g+', '+lei(total(r2))+'. '+(paid?'Săptămânile încă nelivrate din această rezervare se scot din livrări.':'Oaspetele nu a plătit încă.'),'Da, anulează',function(){if(paid)cp(r2.c).gifted-=units(r2);r2.st='off';toast('Rezervare anulată: '+r2.g)});
  }
  if(a==='open'){var c1=cp(id);c1.open=!c1.open;render();refocus(t);return toast(c1.open?'Pagina primește din nou cadouri.':'Pagina nu mai primește cadouri.')}
  if(a==='arch'){var c2=cp(id);c2.arch=!c2.arch;if(c2.arch)c2.open=false;render();refocus(t);return}
  if(a==='bq-on'){var b1=bq(id);b1.on=!b1.on;render();refocus(t);return}
  if(a==='bq-up'||a==='bq-down'){
    var k=BQ.map(function(b){return b.id}).indexOf(id),n=a==='bq-up'?k-1:k+1,x=BQ[k];
    BQ[k]=BQ[n];BQ[n]=x;render();
    var nb=view.querySelector('[data-act="'+a+'"][data-id="'+id+'"]');
    if(nb&&nb.disabled)nb=view.querySelector('[data-act="'+(a==='bq-up'?'bq-down':'bq-up')+'"][data-id="'+id+'"]');
    if(nb)nb.focus();
  }
});

/* ---- forms: check on blur and on submit, focus the first field that is wrong ---- */
function okField(i){
  var v=i.value.trim(),good=true;
  if(i.required&&!v)good=false;
  else if(v&&i.type==='tel'){var n=v.replace(/\D/g,'').length;good=/^[0-9+() -]+$/.test(v)&&n>=8&&n<=15}
  else if(v&&i.type==='email')good=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  else if(v&&i.id==='bp')good=/^\d{2,6}$/.test(v);
  var e=$(i.id+'-e');if(e)e.hidden=good;
  if(good)i.removeAttribute('aria-invalid');else i.setAttribute('aria-invalid','true');
  return good;
}
document.addEventListener('focusout',function(e){var i=e.target;if(i.form&&i.form.dataset.form&&i.id&&i.type!=='file'&&i.value)okField(i)});
document.addEventListener('input',function(e){var i=e.target;if(i.getAttribute&&i.getAttribute('aria-invalid'))okField(i)});
document.addEventListener('submit',function(e){
  var f=e.target,kind=f.dataset.form;if(!kind)return;
  e.preventDefault();
  var bad=[].filter.call(f.querySelectorAll('input:not([type=file]),select,textarea'),function(i){return !okField(i)});
  if(bad.length){bad[0].focus();return}
  var v=function(id){return f.elements[id].value.trim()};
  if(kind==='login'){location.hash='#/acasa';return}
  if(kind==='cuplu'){
    var c=f.dataset.id?cp(f.dataset.id):null,isNew=!c;
    if(isNew){c={id:'n'+Date.now().toString(36),slug:slug(v('n')),open:true,arch:false,gifted:0,done:0,next:'',hist:[]};CP.unshift(c)}
    c.n=v('n');c.wed=v('wed');c.addr=v('addr');c.tel=v('tel');c.first=v('first');c.day=v('day');c.text=v('text');
    location.hash='#/nunti/'+c.id;
    return toast(isNew?'Cuplu adăugat. Linkul e gata de trimis.':'Datele au fost salvate.');
  }
  if(kind==='buchet'){var b=bq(f.dataset.id);b.n=v('bn');b.p=+v('bp');b.desc=v('bd');location.hash='#/buchete';return toast('Buchetul a fost salvat.')}
  if(kind==='setari'){SET.pay=v('pay');SET.mail=v('mail');SET.tel=v('stel');SET.addr=v('saddr');SET.prog=v('sprog');return toast('Setările au fost salvate.')}
});

render();
})();
