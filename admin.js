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
  plus:'<path d="M12 5v14M5 12h14"/>',
  minus:'<path d="M5 12h14"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  out:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>'
};
function ic(n){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+I[n]+'</svg>'}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function lei(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' lei'}
function bk(n){return n+(n===1?' buchet':n<20?' buchete':' de buchete')}
function tel(t){return 'tel:+373'+t.replace(/\D/g,'').replace(/^0/,'')}
function map(a){return 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(a)}
/* one dot per gifted week, filled when delivered */
function weeks(done,all){
  if(!all)return '';
  var h='',n=Math.min(all,78);
  for(var i=0;i<n;i++)h+='<i'+(i<done?' class="on"':'')+'></i>';
  return '<span class="weeks" role="img" aria-label="'+done+' livrate din '+all+' dăruite">'+h+'</span>';
}
/* the gift tag: in deliveries it names the giver and copies the text for the card; in a reservation the giver is the title above it */
function tag(msg,from,copyable){
  if(!copyable)return '<div class="tag plain"><q>'+esc(msg)+'</q><p class="from">mesajul pentru miri</p></div>';
  return '<div class="tag'+(msg?'':' plain')+'">'+(msg?'<q>'+esc(msg)+'</q>':'')+'<p class="from">dăruit de '+esc(from)+(msg?'':', fără mesaj')+'</p>'+
    (msg?'<button type="button" data-act="copy" data-text="'+esc(msg+'\n'+from)+'" data-ok="Textul bilețelului a fost copiat">Copiază textul pentru bilețel</button>':'')+'</div>';
}

/* ---- sample data (invented for the mockup; names, phones and addresses are not real) ---- */
var BQ=[
  {id:'d',n:'Delicat',p:450,img:'img/card-delicat-t.jpg',on:true,desc:'Trandafiri de grădină roz, în vază mică.'},
  {id:'c',n:'Clasic',p:650,img:'img/card-clasic-t.jpg',on:true,desc:'Dalii, lisianthus și eucalipt, în vas de ceramică.'},
  {id:'g',n:'Generos',p:900,img:'img/card-generos-t2.jpg',on:true,desc:'Buchet mare, legat de mână, în roșu și roz.'}
];
function bq(id){return BQ.filter(function(b){return b.id===id})[0]}
/* days are counted from Monday 7 December 2026 (0); today is Friday the 11th (4) */
var WD=['luni','marți','miercuri','joi','vineri','sâmbătă','duminică'],TODAY=4,DAY0=Date.UTC(2026,11,7);
var MON=['ianuarie','februarie','martie','aprilie','mai','iunie','iulie','august','septembrie','octombrie','noiembrie','decembrie'];
function dt(d){return new Date(DAY0+d*864e5)}
function iso(d){return dt(d).toISOString().slice(0,10)}
function idx(s){return Math.round((Date.parse(s+'T00:00:00Z')-DAY0)/864e5)}
function wd(d){return ((d%7)+7)%7}
function dm(d){var x=dt(d),y=x.getUTCFullYear();return x.getUTCDate()+' '+MON[x.getUTCMonth()]+(y===2026?'':' '+y)}
function ro(s){var x=dt(idx(s));return x.getUTCDate()+' '+MON[x.getUTCMonth()]+' '+x.getUTCFullYear()}
function short(d){var x=dt(d);return x.getUTCDate()+' '+MON[x.getUTCMonth()].slice(0,3)}
function dayName(d){return WD[wd(d)]+', '+dm(d)}
function range(a,b,fmt){fmt=fmt||dm;return dt(a).getUTCMonth()===dt(b).getUTCMonth()?dt(a).getUTCDate()+'–'+fmt(b):fmt(a)+' – '+fmt(b)}
function cap(s){return s.charAt(0).toUpperCase()+s.slice(1)}
/* the first delivery weekday on or after a day */
function on(day,d){while(WD[wd(d)]!==day)d++;return d}

/* a couple: q = paid weeks still to deliver, in order ({b: bouquet, from, msg, r: reservation, at: day, when moved});
   base = the day the first of them is due; hist = what was delivered, newest first */
function couple(o){
  Object.defineProperty(o,'gifted',{get:function(){return o.done+o.q.length}});
  Object.defineProperty(o,'next',{get:function(){var x=sched(o,1e5)[0];return x?dayName(x.d)+(x.d<TODAY?' (întârziată)':''):''}});
  return o;
}
function unit(b,from,msg,r){return {b:b,from:from,msg:msg||'',r:r||''}}
function times(n,b,from,msg,r){var a=[];while(n--)a.push(unit(b,from,msg,r));return a}
var CP=[
  {id:'c1',n:'Ana & Mihai',wed:'2027-06-14',slug:'ana-mihai-7k2p',open:true,addr:'str. Florilor 12, ap. 8, Chișinău',tel:'069 000 101',first:'2027-06-21',day:'luni',done:0,base:196},
  {id:'c2',n:'Elena & Victor',wed:'2026-09-12',slug:'elena-victor-m4tx',open:true,addr:'str. Trandafirilor 5, ap. 21, Chișinău',tel:'069 000 102',first:'2026-09-22',day:'marți',done:11,base:1},
  {id:'c3',n:'Cristina & Dan',wed:'2026-10-03',slug:'cristina-dan-9hq3',open:true,addr:'bd. Lalelelor 40, ap. 3, Chișinău',tel:'069 000 103',first:'2026-10-09',day:'vineri',done:9,base:4},
  {id:'c4',n:'Irina & Andrei',wed:'2026-10-24',slug:'irina-andrei-x7pd',open:false,addr:'str. Bujorilor 17, Durlești',tel:'069 000 104',first:'2026-10-31',day:'sâmbătă',done:6,base:5},
  {id:'c5',n:'Daniela & Sergiu',wed:'2026-09-05',slug:'daniela-sergiu-2bwn',open:false,addr:'str. Crinilor 9, ap. 14, Chișinău',tel:'069 000 105',first:'2026-09-14',day:'luni',done:13,base:7}
].map(function(c){c.arch=false;c.text='';c.q=[];c.hist=[];return couple(c)});
function cp(id){return CP.filter(function(c){return c.id===id})[0]}

/* the day after a delivery planned for `slot` and made on `d`: the couple's weekday, never less than four days after the last bouquet */
function after(c,slot,d){return on(c.day,Math.max(slot+1,Math.max(d,TODAY)+4))}
/* every delivery of a couple up to a day */
function sched(c,to){
  var out=[],slot=c.base;
  for(var k=0;k<c.q.length;k++){
    var u=c.q[k],d=u.at==null?slot:u.at;
    if(d>to)break;
    out.push({id:c.id+'-'+k,c:c,k:k,d:d,slot:slot,u:u});
    slot=after(c,slot,d);
  }
  return out;
}
function due(from,to){return CP.reduce(function(a,c){return a.concat(sched(c,to))},[]).filter(function(x){return x.d>=from}).sort(function(a,b){return a.d-b.d})}
function past(from,to){return CP.reduce(function(a,c){return a.concat(c.hist.map(function(h,i){return {c:c,h:h,d:h.d,last:i===0}}))},[]).filter(function(x){return x.d>=from&&x.d<=to}).sort(function(a,b){return b.d-a.d})}
function del(id){var p=id.split('-');return sched(cp(p[0]),1e5)[+p[1]]}
/* how many of each bouquet a list of deliveries needs */
function need(list){return BQ.map(function(b){return {b:b,n:list.filter(function(x){return x.u.b===b.id}).length}})}

function buy(list){return need(list).filter(function(x){return x.n}).map(function(x){return x.n+'\u00a0'+x.b.n}).join(', ')}

var RS=[
  {id:'r1',code:'FM-7K2P',c:'c1',g:'Doina Cojocaru',tel:'069 000 201',it:[['c',2]],msg:'Să vă iubiți frumos!',date:'azi, 10:42',st:'wait'},
  {id:'r2',code:'FM-Q8ZD',c:'c1',g:'Vlad Negru',tel:'069 000 202',it:[['g',1],['d',1]],date:'ieri, 19:05',st:'wait'},
  {id:'r3',code:'FM-3HXA',c:'c3',g:'Olga Sîrbu',tel:'069 000 203',it:[['c',3]],msg:'Câte un buchet pentru fiecare lună de iarnă.',date:'9 decembrie, 14:20',st:'wait'},
  {id:'r4',code:'FM-P2LM',c:'c1',g:'Familia Ursu',tel:'069 000 204',it:[['g',4]],msg:'Cu drag, de la toți ai noștri.',date:'8 decembrie, 11:10',paid:'8 decembrie'},
  {id:'r7',code:'FM-W4GE',c:'c1',g:'Radu Botnari',tel:'069 000 207',it:[['d',1]],date:'5 decembrie, 12:00',st:'off'},
  {id:'r5',code:'FM-T6VB',c:'c2',g:'Ion Rusu',tel:'069 000 205',it:[['c',2]],msg:'Casă de piatră!',date:'2 decembrie, 09:30',paid:'3 decembrie'},
  {id:'r8',code:'FM-K4SD',c:'c1',g:'Colegii Anei',tel:'069 000 208',it:[['c',5]],msg:'Flori și zile bune!',date:'28 noiembrie, 12:15',paid:'28 noiembrie'},
  {id:'r9',code:'FM-B7NC',c:'c2',g:'Maria Popescu',tel:'069 000 209',it:[['c',1]],msg:'Multă dragoste și o casă plină de flori.',date:'27 noiembrie, 20:40',paid:'28 noiembrie'},
  {id:'r10',code:'FM-H2RT',c:'c4',g:'Familia Moraru',tel:'069 000 210',it:[['c',1]],msg:'Iubire și răbdare, în fiecare zi.',date:'25 noiembrie, 18:05',paid:'25 noiembrie'},
  {id:'r6',code:'FM-N9RC',c:'c4',g:'Nicoleta Rotaru',tel:'069 000 206',it:[['d',3]],date:'20 noiembrie, 16:45',paid:'21 noiembrie'},
  {id:'r11',code:'FM-E5JW',c:'c3',g:'Colegii lui Dan',tel:'069 000 211',it:[['d',6]],date:'18 noiembrie, 13:30',paid:'19 noiembrie'},
  {id:'r12',code:'FM-X3GM',c:'c3',g:'Familia Grosu',tel:'069 000 212',it:[['c',5]],date:'14 noiembrie, 10:20',paid:'14 noiembrie'},
  {id:'r13',code:'FM-C8VA',c:'c1',g:'Verișorii din Orhei',tel:'069 000 213',it:[['d',6]],date:'10 noiembrie, 21:15',paid:'11 noiembrie'},
  {id:'r14',code:'FM-L6PF',c:'c3',g:'Nașii, Lilia și Pavel',tel:'069 000 214',it:[['g',2]],msg:'Să vă fie casa plină de flori și de bucurii.',date:'6 noiembrie, 19:45',paid:'7 noiembrie'},
  {id:'r16',code:'FM-Z4KD',c:'c5',g:'Vera Lungu',tel:'069 000 216',it:[['c',2]],date:'30 octombrie, 17:00',paid:'30 octombrie'},
  {id:'r17',code:'FM-S9TB',c:'c4',g:'Colegii de la școală',tel:'069 000 217',it:[['c',2]],date:'28 octombrie, 15:25',paid:'29 octombrie'},
  {id:'r15',code:'FM-G7HN',c:'c1',g:'Nașa Veronica',tel:'069 000 215',it:[['c',3]],msg:'Să creșteți frumos împreună.',date:'27 octombrie, 09:50',paid:'27 octombrie'},
  {id:'r18',code:'FM-D3QX',c:'c4',g:'Sora Irinei',tel:'069 000 218',it:[['g',2]],date:'25 octombrie, 11:35',paid:'25 octombrie'},
  {id:'r19',code:'FM-M5CE',c:'c2',g:'Vecinii de la etaj',tel:'069 000 219',it:[['g',2]],date:'20 octombrie, 20:10',paid:'21 octombrie'},
  {id:'r20',code:'FM-A8WJ',c:'c3',g:'Colega Irina',tel:'069 000 220',it:[['d',1]],date:'5 octombrie, 08:55',paid:'5 octombrie'},
  {id:'r21',code:'FM-V2LS',c:'c3',g:'Frații lui Dan',tel:'069 000 221',it:[['g',4]],date:'4 octombrie, 14:40',paid:'5 octombrie'},
  {id:'r22',code:'FM-R6YK',c:'c3',g:'Familia Ceban',tel:'069 000 222',it:[['c',4]],date:'3 octombrie, 23:15',paid:'5 octombrie'},
  {id:'r23',code:'FM-J4FP',c:'c2',g:'Andrei Lupu',tel:'069 000 223',it:[['c',5]],date:'15 septembrie, 12:30',paid:'15 septembrie'},
  {id:'r24',code:'FM-U7DG',c:'c2',g:'Tatiana Munteanu',tel:'069 000 224',it:[['d',4]],date:'13 septembrie, 16:20',paid:'14 septembrie'},
  {id:'r25',code:'FM-Y3BZ',c:'c5',g:'Părinții Danielei',tel:'069 000 225',it:[['c',6]],date:'8 septembrie, 10:05',paid:'8 septembrie'},
  {id:'r26',code:'FM-F9NR',c:'c5',g:'Colegii de la birou',tel:'069 000 226',it:[['g',5]],date:'6 septembrie, 13:50',paid:'7 septembrie'}
];
/* a reservation keeps the prices it was made with */
RS.forEach(function(r){r.msg=r.msg||'';r.st=r.st||'paid';r.it.forEach(function(i){i[2]=bq(i[0]).p})});
/* paid bouquets in the order they were paid: the first ones are delivered, the rest wait */
CP.forEach(function(c){
  var u=[];
  RS.slice().reverse().forEach(function(r){if(r.c===c.id&&r.st==='paid')r.it.forEach(function(i){u=u.concat(times(i[1],i[0],r.g,r.msg,r.id))})});
  c.hist=u.slice(0,c.done).map(function(x,k){var d=idx(c.first)+7*k;return {d:d,slot:d,u:x}}).reverse();
  c.q=u.slice(c.done);
});
/* new reservations per week, the last eight weeks; the last one is this week */
var WEEKLY=[2,3,1,2,2,3,2,4];
function rs(id){return RS.filter(function(r){return r.id===id})[0]}
function units(r){return r.it.reduce(function(s,i){return s+i[1]},0)}
/* „2 buchete Clasic” or „2 buchete: 1 Generos, 1 Delicat” */
function what(r){return r.it.length===1?bk(units(r))+' '+bq(r.it[0][0]).n:bk(units(r))+': '+r.it.map(function(i){return i[1]+' '+bq(i[0]).n}).join(', ')}
function total(r){return r.it.reduce(function(s,i){return s+i[2]*i[1]},0)}
/* paid weeks of a reservation that are still to deliver */
function left(r){return cp(r.c).q.filter(function(u){return u.r===r.id}).length}
function pay(r){
  var c=cp(r.c),empty=!c.q.length;
  r.st='paid';r.paid=dm(TODAY);
  r.it.forEach(function(i){c.q=c.q.concat(times(i[1],i[0],r.g,r.msg,r.id))});
  /* a queue that ran dry starts again on the next delivery day */
  if(empty&&c.base<=TODAY)c.base=on(c.day,TODAY+1);
}
function unpay(r){var c=cp(r.c),at=c.q.map(function(u){return u.at});c.q=c.q.filter(function(u){return u.r!==r.id});c.q.forEach(function(u,k){if(at[k]==null)delete u.at;else u.at=at[k]})}
/* bouquets of a reservation already delivered, and the price of those still to deliver */
function sent(r){return cp(r.c).hist.filter(function(y){return y.u.r===r.id}).length}
function owed(r){return cp(r.c).q.reduce(function(s,u){if(u.r!==r.id)return s;var i=r.it.filter(function(x){return x[0]===u.b})[0];return s+(i?i[2]:0)},0)}
/* remember everything an action can change, to undo it in one go */
function snap(){
  var keep=JSON.stringify({c:CP.map(function(c){return {id:c.id,q:c.q,base:c.base,done:c.done,hist:c.hist}}),r:RS,w:WEEKLY});
  return function(){var k=JSON.parse(keep);k.c.forEach(function(x){var c=cp(x.id);c.q=x.q;c.base=x.base;c.done=x.done;c.hist=x.hist});RS=k.r;WEEKLY=k.w};
}
var SET={pay:'Exemplu: plata se face la atelier sau prin transfer. Vă sunăm noi pentru detalii.',tel:'069 539 316',addr:'str. Uzinelor 5, Chișinău',prog:'luni–vineri, 8:00–17:00',mail:''};
var SITE='domeniul-vostru.md';
var filter='wait',find='',week=0,allR=false,allH=false;

/* ---- shell ---- */
var NAV=[['acasa','Azi','home'],['livrari','Livrări','truck'],['rezervari','Rezervări','gift'],['nunti','Nunți','heart'],['buchete','Buchete','flower'],['setari','Setări','sliders']];
var $=function(id){return document.getElementById(id)};
var app=$('app'),view=$('view'),top=$('top');
function waiting(){return RS.filter(function(r){return r.st==='wait'}).length}
function nav(cur){
  var w=waiting(),b=w?'<span class="n" aria-hidden="true">'+w+'</span>':'',say=w?'<span class="vh">, '+w+' neplătite</span>':'';
  var on=function(k){return cur===k?' aria-current="page"':''};
  /* wide screens: side menu, icon beside the label */
  $('sidenav').innerHTML=NAV.map(function(n){var r=n[0]==='rezervari';return '<a href="#/'+n[0]+'"'+on(n[0])+'>'+ic(n[2])+'<span>'+n[1]+(r?say:'')+'</span>'+(r?b:'')+'</a>'}).join('')+
    '<hr><a href="index.html">'+ic('site')+'<span>Vezi site-ul</span></a><a href="#/login">'+ic('out')+'<span>Ieșire</span></a>';
  /* phones: bottom bar, icon over the label; the glass lens slides under the current screen (--i) */
  var tab=function(k,label,icon,cur1,extra){return '<a href="#/'+k+'"'+(cur1?' aria-current="page"':'')+'><span class="ti">'+ic(icon)+(extra?b:'')+'</span><span>'+label+(extra?say:'')+'</span></a>'};
  var more=cur==='buchete'||cur==='setari'||cur==='mai-mult';
  $('tabs').innerHTML=NAV.slice(0,4).map(function(n){return tab(n[0],n[1],n[2],cur===n[0],n[0]==='rezervari')}).join('')+tab('mai-mult','Mai mult','more',more,false);
  $('tabs').style.setProperty('--i',more?4:Math.max(0,NAV.findIndex(function(n){return n[0]===cur})));
}
/* top bar: logo and today's date on the main screens, a way back on the inner ones */
function head(title,back,backLabel){
  top.innerHTML=(back?'<a class="back" href="'+back+'">'+ic('back')+esc(backLabel)+'</a>':'<a class="logo" href="#/acasa" aria-label="Florile Mele, ecranul Azi"><span class="mark"></span></a>')+'<span class="day">'+dayName(TODAY)+'</span>';
  document.title=title+' — Panou Florile Mele';
  return '<h1>'+esc(title)+'</h1>';
}

/* ---- toast with undo, confirm sheet ---- */
var toastEl=$('toast'),toastT=0;
var toastAt=0;
function toast(text,undo){
  clearTimeout(toastT);toastAt=Date.now();
  toastEl.hidden=true;
  toastEl.firstElementChild.textContent=text;
  var b=toastEl.lastElementChild;
  b.hidden=!undo;
  b.onclick=function(){toastEl.hidden=true;undo();render()};
  toastEl.hidden=false;
  toastT=setTimeout(function(){toastEl.hidden=true},undo?6000:3000);
}
var sheet=$('sheet');
function confirmSheet(title,text,okLabel,ok,calm,noLabel){
  $('sheet-no').textContent=noLabel||'Înapoi';
  $('sheet-ok').classList.toggle('calm',!!calm);
  $('sheet-t').textContent=title;$('sheet-p').textContent=text;$('sheet-ok').textContent=okLabel;
  $('sheet-ok').onclick=function(){sheet.close();ok();render();view.focus({preventScroll:true})};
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

function delivery(x){
  var c=x.c,b=bq(x.u.b),late=x.d<TODAY;
  return '<article class="it" data-day="'+x.d+'">'+(late?'<p class="was">'+ic('alert')+'Trebuia livrat '+dayName(x.d)+'</p><br>':'')+
    '<div class="dl-h"><img src="'+b.img+'" alt="Buchet '+b.n+'" width="72" height="96" loading="lazy"><div><h3 class="nm"><a href="#/nunti/'+c.id+'">'+esc(c.n)+'</a></h3>'+
    '<p class="what">Buchet '+b.n+' <span>'+(c.done+x.k?'al '+(c.done+x.k+1)+'-lea':'primul')+' din '+bk(c.gifted)+'</span></p>'+weeks(c.done,c.gifted)+'<p class="addr">'+(c.addr?esc(c.addr):'<a href="#/nunti/'+c.id+'/editare">Adaugă adresa de livrare</a>')+(c.tel?'<br>tel. '+esc(c.tel):'')+'</p>'+
    (x.u.at!=null&&x.d!==x.slot?'<p class="small">Mutată din '+dayName(x.slot)+'</p>':'')+'</div></div>'+
    tag(x.u.msg,x.u.from,true)+
    '<div class="row">'+(c.tel?'<a class="sq" href="'+tel(c.tel)+'" aria-label="Sună mirii, '+c.tel+'">'+ ic('phone')+'<span aria-hidden="true">Sună</span></a>':'')+
    (c.addr?'<a class="sq" href="'+map(c.addr)+'" target="_blank" rel="noopener" aria-label="Deschide adresa în hartă">'+ic('pin')+'<span aria-hidden="true">Hartă</span></a>':'')+
    '<button type="button" class="sq" data-act="move" data-id="'+x.id+'" aria-label="Altă zi: mută livrarea pentru '+esc(c.n)+'">'+ic('later')+'<span aria-hidden="true">Altă zi</span></button>'+
    (x.k===0&&x.d<=TODAY?'<button type="button" class="btn" data-act="done" data-id="'+x.id+'">'+ic('check')+'Livrat</button>':'')+'</div></article>';
}
/* start screen: what needs doing first, the numbers after */
V.acasa=function(){
  var wk0=due(-1e5,6),late=wk0.filter(function(x){return x.d<TODAY}),todo=wk0.filter(function(x){return x.d<=TODAY}),made=past(0,6);
  var wait=RS.filter(function(r){return r.st==='wait'});
  var part=function(n,cls,one,many){return n?'<span class="'+cls+'">'+n+' '+(n===1?one:many)+'</span>':''};
  /* heads a group of deliveries with the bouquets it needs */
  var group=function(label,list){return '<p class="li-h"><span>'+label+'</span><b>'+buy(list)+'</b></p>'};
  var h=head('Azi')+'<div class="cols today">';
  /* today's work is done from here: bouquet, card text, address and the two buttons */
  h+='<section><div class="sec-h first"><h2>De livrat azi</h2><a class="txt" href="#/livrari">Toată săptămâna</a></div>'+(todo.length?'<p class="under prep-l">De pregătit: <strong>'+buy(todo)+'</strong></p>'+todo.map(delivery).join(''):'<p class="empty">'+(past(TODAY,TODAY).length?'Tot ce era de livrat azi e livrat.':'Nimic de livrat azi.')+'</p>');
  /* guests who reserved and have not paid yet: one tap when the money arrives */
  var pays='<section class="pays"><div class="sec-h first"><h2>Așteaptă plata</h2><a class="txt" href="#/rezervari">Toate rezervările</a></div>'+(wait.length?'<div class="list">'+wait.map(function(r){return payRow(r,true)}).join('')+'</div>':'<p class="empty">Toate rezervările sunt plătite.</p>')+'</section>';
  /* what comes next: which bouquet, for whom, on which day; a long week is cut short and continues in deliveries */
  var W=Math.floor(TODAY/7)*7,tom=due(TODAY+1,TODAY+1),rest=due(TODAY+2,W+6),soon=due(Math.max(TODAY+2,W+7),W+13),MAX=6;
  var ahead=function(x,day){var b=bq(x.u.b);return '<div class="li"><a class="go" href="#/nunti/'+x.c.id+'"><img src="'+b.img+'" alt="" width="44" height="56"><span class="t"><b>'+esc(x.c.n)+'</b><small>Buchet '+b.n+'</small></span>'+(day?'<span class="when">'+WD[wd(x.d)]+', '+short(x.d)+'</span>':'')+'</a></div>'};
  h+='</section>'+pays+'<section class="ahead"><div class="sec-h"><h2>Livrările următoare</h2></div>'+(tom.length||rest.length||soon.length?'<div class="list">'+
    (tom.length?group('Mâine',tom)+tom.map(function(x){return ahead(x)}).join(''):'')+
    (rest.length?group('Până duminică',rest)+rest.map(function(x){return ahead(x,true)}).join(''):'')+
    (soon.length?group('Săptămâna viitoare',soon)+soon.slice(0,MAX).map(function(x){return ahead(x,true)}).join('')+(soon.length>MAX?'<a class="txt" style="margin-left:-12px" href="#/livrari">Încă '+(soon.length-MAX)+' în Livrări</a>':''):'')+'</div>':'<p class="empty">Nicio livrare până la sfârșitul săptămânii viitoare.</p>')+'</section></div>';

  /* each card answers one question, with the picture that fits it: split, progress, trend, progress */
  var done=made.length,next=wk0.length-late.length,all=done+wk0.length;
  var month=RS.filter(function(r){return r.st!=='off'&&/azi|ieri|decembrie/.test(r.date)}),sum=month.reduce(function(s,r){return s+total(r)},0);
  var got=month.reduce(function(s,r){return s+(r.st==='paid'?total(r):0)},0);
  var gifted=CP.reduce(function(s,c){return s+c.gifted},0),given=CP.reduce(function(s,c){return s+c.done},0);
  var pct=function(a,b){return b?Math.round(a/b*100):0};
  var bar=function(p){return '<span class="bar" aria-hidden="true"><i style="width:'+p+'%"></i></span>'};
  var stat=function(href,label,value,body,cls){return '<a class="stat'+(cls?' '+cls:'')+'" href="'+href+'"><span class="lb">'+label+'</span><b>'+value+'</b>'+body+'</a>'};
  /* one capsule per delivery in day order; past six they carry no text */
  var caps=made.map(function(x){return [x.d,'ok']}).concat(wk0.map(function(x){return [x.d,x.d<TODAY?'late':'next']})).sort(function(a,b){return a[0]-b[0]});
  var few=caps.length<=6,mark={ok:ic('check'),late:ic('alert')};
  var C=2*Math.PI*9.5;
  var peak=Math.max.apply(null,WEEKLY);
  return h+'<section><div class="sec-h"><h2>În cifre</h2></div><div class="stats">'+
    stat('#/livrari','Livrări săptămâna asta',all,
      '<span class="caps" aria-hidden="true">'+caps.map(function(x){return '<i class="'+x[1]+'">'+(few?(mark[x[1]]||'')+(x[0]===TODAY?'azi':WD[wd(x[0])].slice(0,3)):'')+'</i>'}).join('')+'</span><span class="key">'+(all?part(done,'ok','livrată','livrate')+part(next,'next','de livrat','de livrat')+part(late.length,'late','întârziată','întârziate'):'<span>nimic programat</span>')+'</span>','wide')+
    stat('#/rezervari','Încasat în decembrie',lei(got).replace(' lei',' <small>lei</small>'),
      '<span class="ring"><span><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="9.5" stroke-dasharray="'+C*pct(got,sum)/100+' '+C+'"'+(got?'':' style="display:none"')+'/></svg>'+pct(got,sum)+'%</span><span>din '+lei(sum).replace(/ /g,'&nbsp;')+' rezervați</span></span>'+(wait.length?'<span class="pill wait">'+wait.length+(wait.length===1?' neplătită':' neplătite')+'</span>':'<span class="pill ok">totul plătit</span>'))+
    stat('#/rezervari','Rezervări noi',WEEKLY[WEEKLY.length-1],
      '<span class="cols8" aria-hidden="true">'+WEEKLY.map(function(n){return '<i style="height:'+Math.max(8,n/peak*100)+'%"></i>'}).join('')+'</span><span class="nt">'+'săptămâna asta, față de <strong>'+WEEKLY[WEEKLY.length-2]+'</strong> săptămâna trecută'+'</span>')+
    stat('#/nunti','Buchete rămase de livrat',gifted-given,
      (gifted<=120?'<span class="dots" aria-hidden="true">'+Array.apply(null,Array(gifted)).map(function(_,k){return '<i'+(k<given?' class="on"':'')+'></i>'}).join('')+'</span>':bar(pct(given,gifted)))+'<span class="nt two"><span><strong>'+given+'</strong> livrate din cele '+gifted+' plătite</span><span>'+pct(given,gifted)+'%</span></span>','wide')+'</div></section>';
};
/* delivered by mistake: the bouquet goes back on the list, also days later */
function back(c){return '<button type="button" class="txt" data-act="undone" data-id="'+c.id+'" aria-label="Am greșit, nu s-a livrat: '+esc(c.n)+'">Am greșit</button>'}
V.livrari=function(){
  var from=week*7,list=due(week?from:-1e5,from+6),made=past(from,from+6);
  var sumUp=buy(list);
  var h=head('Livrări')+'<div class="fl two" role="group" aria-label="Alege săptămâna">'+['Săptămâna asta','Săptămâna viitoare'].map(function(t,i){return '<button type="button" data-act="week" data-w="'+i+'" aria-pressed="'+(week===i)+'">'+t+'</button>'}).join('')+'</div>';
  /* the week at a glance: what is left, what is late, what is done */
  h+='<div class="week">'+WD.map(function(w,i){
    var d=from+i,n=dt(d).getUTCDate(),todo=list.filter(function(x){return x.d===d}),done=made.filter(function(x){return x.d===d}).length,late=d<TODAY&&todo.length;
    var marks=todo.map(function(){return '<i'+(late?' class="late"':'')+'></i>'}).join('')+(done?ic('check'):'');
    var say=dayName(d)+(d===TODAY?', azi':'')+(todo.length?', '+(late?(todo.length===1?'o livrare întârziată':todo.length+' livrări întârziate'):todo.length+' de livrat'):'')+(done?', '+done+(done===1?' livrată':' livrate'):'');
    var inner='<small aria-hidden="true">'+w.charAt(0).toUpperCase()+'</small><b aria-hidden="true">'+n+'</b><span class="mk" aria-hidden="true">'+marks+'</span>';
    return todo.length?'<button type="button" class="'+(d===TODAY?'now':'')+'" data-act="day" data-d="'+d+'" aria-label="'+say+'">'+inner+'</button>':'<span class="'+(d===TODAY?'now':'')+'" role="img" aria-label="'+say+'">'+inner+'</span>';
  }).join('')+'</div>'+(list.length||made.length?'<p class="key wk-key" aria-hidden="true"><span class="todo">de livrat</span>'+(week?'':'<span class="late">întârziat</span><span>'+ic('check')+'livrat</span>')+'</p>':'')+'<p class="under prep-l">'+(sumUp?'De pregătit săptămâna '+(week?'viitoare':'asta')+': <strong>'+sumUp+'</strong>':'Nicio livrare de făcut '+(week?'săptămâna viitoare':'săptămâna asta')+'.')+'</p>';
  var late=list.filter(function(x){return x.d<TODAY}),days={};
  list.forEach(function(x){if(x.d>=TODAY)(days[x.d]=days[x.d]||[]).push(x)});
  h+='<div class="cols">';
  if(late.length)h+='<section><h2 class="grp late">'+(late.length===1?'O livrare întârziată':late.length+' livrări întârziate')+'</h2>'+late.map(delivery).join('')+'</section>';
  Object.keys(days).sort(function(a,b){return a-b}).forEach(function(k){h+='<section><h2 class="grp">'+(+k===TODAY?'Azi':+k===TODAY+1?'Mâine':cap(WD[wd(+k)]))+'<small>'+(+k>TODAY+1?dm(+k):dayName(+k))+'</small></h2>'+days[k].map(delivery).join('')+'</section>'});
  if(made.length)h+='<section><h2 class="grp">Livrate</h2><ul class="hist">'+made.map(function(x){return '<li><span>'+esc(x.c.n)+'<small>'+cap(WD[wd(x.d)])+', buchet '+bq(x.h.u.b).n+', dăruit de '+esc(x.h.u.from)+'</small></span>'+(x.last?back(x.c):'')+'</li>'}).join('')+'</ul></section>';
  return h+'</div>';
};

/* a reservation in one line: who, what, how much; unpaid ones carry the button */
function payRow(r,withCouple){
  return '<div class="li"><a class="go" href="#/rezervari/'+r.code+'"><span class="t"><b>'+esc(r.g)+'</b><small>'+(r.st==='off'?what(r)+', '+sent(r)+(sent(r)===1?' livrat':' livrate'):lei(total(r))+(withCouple?'':', '+what(r)))+'</small>'+(withCouple?'<small>flori pentru '+esc(cp(r.c).n)+'</small>':'')+'</span>'+(r.st==='paid'?'<span class="pill ok">'+ic('check')+'plătită</span>':r.st==='off'?'<span class="pill">anulată</span>':'')+'</a>'+
    (r.st==='wait'?'<button type="button" class="btn mini ghost" data-act="paid" data-id="'+r.id+'" aria-label="A plătit: '+esc(r.g)+'">'+ic('check')+'A plătit</button>':'')+'</div>';
}
function reservation(r){
  /* a paid reservation says how far its bouquets got */
  var c=cp(r.c),n=units(r),d=n-left(r);
  var st='<p class="st">'+(r.st==='wait'?'<span class="pill wait">Neplătită</span>':r.st==='paid'?'<span class="pill ok">'+ic('check')+'Plătită pe '+r.paid+'</span>':'<span class="pill">Anulată</span>')+'<span class="when">cod '+r.code+'</span></p>';
  return '<article class="it rv"><div class="rv-h"><h3 class="nm">'+esc(r.g)+'</h3><b>'+lei(total(r))+'</b></div>'+
    '<p class="what">'+what(r)+(r.st==='paid'?'<span>, '+(n===1?(d?'livrat':'încă nelivrat'):d===n?'toate livrate':d?d+' din '+n+' livrate':'niciunul livrat încă')+'</span>':r.st==='off'&&sent(r)?'<span>, '+sent(r)+(sent(r)===1?' livrat':' livrate')+' înainte de anulare</span>':'')+'</p><p class="small">flori pentru <a href="#/nunti/'+c.id+'">'+esc(c.n)+'</a></p>'+
    '<p class="small">rezervată '+(/^\d/.test(r.date)?'pe ':'')+r.date+(r.tel?', tel. '+esc(r.tel):'')+'</p>'+st+
    (r.msg?tag(r.msg,r.g,false):'')+
    '<div class="row">'+(r.tel?'<a class="sq" href="'+tel(r.tel)+'" aria-label="Sună oaspetele, '+r.tel+'">'+ic('phone')+'<span aria-hidden="true">Sună</span></a>':'')+
    (r.st==='off'||(r.st==='paid'&&!left(r))?'':'<button type="button" class="sq warn" data-act="off" data-id="'+r.id+'" aria-label="Anulează rezervarea">'+ic('x')+'<span aria-hidden="true">Anulează</span></button>')+
    (r.st==='wait'?'<button type="button" class="btn" data-act="paid" data-id="'+r.id+'">'+ic('check')+'A plătit</button>':(r.st==='off'?!sent(r):left(r)===units(r))?'<button type="button" class="btn ghost" data-act="wait" data-id="'+r.id+'">'+(r.st==='off'?'Reactivează':'Marchează neplătită')+'</button>':'')+'</div></article>';
}
function plain(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
function results(){
  var F=[['wait','Neplătite'],['paid','Plătite'],['off','Anulate']],q=plain(find.trim()),num=q.replace(/\D/g,'');
  var cards=function(l){return '<div class="cols">'+l.map(function(r){return reservation(r)}).join('')+'</div>'};
  /* a search looks through all three lists at once */
  if(q){
    var hit=RS.filter(function(r){return plain(r.g+' '+r.code+' '+cp(r.c).n).indexOf(q)>-1||(num.length>2&&/^[\d +()-]+$/.test(q)&&r.tel.replace(/\D/g,'').indexOf(num)>-1)});
    return '<p class="under found" role="status">'+(hit.length===1?'O rezervare găsită':hit.length?hit.length+' rezervări găsite':'Nicio rezervare pentru „'+esc(find.trim())+'”. Încercați numele oaspetelui sau al mirilor, codul ori telefonul.')+'</p>'+cards(hit);
  }
  var list=RS.filter(function(r){return r.st===filter});
  return '<div class="fl" role="group" aria-label="Arată rezervările">'+F.map(function(f){var n=RS.filter(function(r){return r.st===f[0]}).length;return '<button type="button" data-act="filter" data-f="'+f[0]+'" aria-pressed="'+(filter===f[0])+'">'+f[1]+' <span>'+n+'</span></button>'}).join('')+'</div>'+
    (list.length?cards(allR?list:list.slice(0,8))+(list.length>8&&!allR?'<button type="button" class="btn ghost grey wide" style="margin-top:12px" data-act="all-r">Arată toate cele '+list.length+'</button>':''):'<p class="empty">'+(filter==='wait'?'Toate rezervările sunt plătite.':filter==='paid'?'Nicio rezervare plătită încă.':'Nicio rezervare anulată.')+'</p>');
}
V.rezervari=function(){
  return '<div class="hd">'+head('Rezervări')+'<a class="btn mini" href="#/rezervari/nou" aria-label="Adaugă o rezervare">'+ic('plus')+'Adaugă</a></div>'+
    '<div class="srch">'+ic('search')+'<input type="search" id="find" aria-label="Caută o rezervare" placeholder="Nume, cod sau telefon" autocomplete="off" value="'+esc(find)+'"><button type="button" data-act="clear" aria-label="Șterge căutarea"'+(find?'':' hidden')+'>'+ic('x')+'</button></div><div id="results">'+results()+'</div>';
};
/* a reservation taken by phone or at the shop */
var cart={};
V.rezNou=function(cid){
  cart={};
  var rk={before:0,run:1,end:2},c=cid&&cp(cid),list=CP.filter(function(x){return !x.arch}).sort(function(a,b){return rk[stage(a)]-rk[stage(b)]});
  return '<form class="narrow" data-form="rez" data-back="'+(c?c.id:'')+'" novalidate>'+head('Rezervare nouă',c?'#/nunti/'+c.id:'#/rezervari',c?c.n:'Rezervări')+
    field('rc','Pentru ce miri',c?c.id:'',{type:'select',opts:(c?[]:[['','Alegeți mirii']]).concat(list.map(function(x){return [x.id,x.n+(stage(x)==='end'?' (toate buchetele livrate)':'')]})),req:true,err:'Alegeți mirii.'})+
    '<fieldset class="f"><legend>Ce buchete dăruiește oaspetele</legend><p class="hint">Mirii primesc câte un buchet pe săptămână.</p>'+BQ.filter(function(b){return b.on}).map(function(b){
      return '<div class="pick"><img src="'+b.img+'" alt="" width="44" height="44"><span>'+esc(b.n)+'<small>'+lei(b.p)+'</small></span><div class="step"><button type="button" data-act="step" data-b="'+b.id+'" data-n="-1" aria-label="Scoate un buchet '+b.n+'" disabled>'+ic('minus')+'</button><output id="n-'+b.id+'" aria-label="Buchete '+b.n+'">0</output><button type="button" data-act="step" data-b="'+b.id+'" data-n="1" aria-label="Adaugă un buchet '+b.n+'">'+ic('plus')+'</button></div></div>'}).join('')+
      '<p class="sum" id="sum" role="status">Total: <b>0 lei</b></p><p class="err" id="cart-e" hidden>'+ic('alert')+'<span>Alegeți cel puțin un buchet.</span></p></fieldset>'+
    '<div class="f"><button type="button" class="sw" role="switch" aria-checked="false" id="rp" data-act="toggle"><span>A plătit deja<small>Dacă nu, rezervarea rămâne la „Neplătite”.</small></span><i></i></button></div>'+
    field('rg','Numele oaspetelui','',{req:true,err:'Scrieți numele oaspetelui.'})+
    field('rt','Telefonul oaspetelui','',{type:'tel',mode:'tel',err:'Scrieți un număr de telefon, de exemplu 069 123 456.'})+
    field('rm','Mesaj pentru miri','',{type:'area',hint:'Ajunge pe bilețelul fiecărui buchet.'})+
    '<div class="save"><button class="btn wide" type="submit">Adaugă rezervarea neplătită</button></div></form>';
};

/* the stage of a wedding decides what its screens show:
   'before' = reservations are being collected (the wedding is ahead, or nothing was paid yet),
   'run'    = bouquets are being delivered,
   'end'    = every paid bouquet was delivered */
function stage(c){return idx(c.wed)>TODAY||(!c.q.length&&!c.done)?'before':c.q.length?'run':'end'}
var STAGE={run:'În livrare',before:'Se strâng rezervări',end:'Încheiate'};
function unpaid(c){return RS.filter(function(r){return r.c===c.id&&r.st==='wait'}).length}
V.nunti=function(){
  var card=function(c){var x=sched(c,1e5)[0],s=stage(c),w=unpaid(c);
    return '<a class="cp" href="#/nunti/'+c.id+'"><span class="nm">'+esc(c.n)+'</span><span class="small">nunta: '+ro(c.wed)+'</span>'+
      (s==='before'?
        '<span class="small gap">'+(c.gifted?bk(c.gifted)+(c.gifted===1?' plătit':' plătite')+' până acum':'Niciun buchet plătit încă')+(w?', '+(w===1?'o rezervare neplătită':w+' rezervări neplătite'):'')+'</span>'+
        (c.arch?'':'<span class="pill'+(c.open?' ok':'')+'">'+(c.open?'Pagina primește rezervări':'Pagina e închisă')+'</span>'):
        weeks(c.done,c.gifted)+'<span class="small">'+c.done+' din '+bk(c.gifted)+' livrate</span>'+
        (x?'<span class="small'+(x.d<TODAY?' late':'')+'">'+(x.d<TODAY?'Livrare întârziată din '+dayName(x.d):'Următoarea livrare: '+dayName(x.d))+'</span>':''))+
      ic('go')+'</a>'};
  var group=function(title,list){return list.length?'<h2 class="grp">'+title+'</h2><div class="cols">'+list.map(card).join('')+'</div>':''};
  var on=CP.filter(function(c){return !c.arch});
  return '<div class="hd">'+head('Nunți')+'<a class="btn mini" href="#/nunti/nou" aria-label="Adaugă o nuntă">'+ic('plus')+'Adaugă</a></div><div class="stages">'+
    (CP.length?['run','before','end'].map(function(k){return group(STAGE[k],on.filter(function(c){return stage(c)===k}))}).join('')+
      group('Arhivate',CP.filter(function(c){return c.arch})):'<p class="empty">Nicio nuntă încă.</p>')+'</div>';
};

V.cuplu=function(id){
  var c=cp(id);if(!c)return V.nunti();
  var rest=c.q.length,url=SITE+'/nunta/'+c.slug,edit='#/nunti/'+c.id+'/editare',x=sched(c,1e5)[0],s=stage(c);
  /* unpaid first, then newest first */
  var rank={wait:0,paid:1,off:2},mine=RS.filter(function(r){return r.c===c.id&&(r.st!=='off'||sent(r))}).sort(function(a,b){return rank[a.st]-rank[b.st]});
  var b=x&&bq(x.u.b),hist=allH?c.hist:c.hist.slice(0,3),due=x&&x.d<=TODAY;
  var sw=function(){return '<button type="button" class="sw end" role="switch" aria-checked="'+c.open+'" data-act="open" data-id="'+c.id+'"><span>Primește rezervări<small>'+(c.open?'Oaspeții pot rezerva buchete pe pagină.':'Oaspeții văd „Lista nu mai este activă”.')+'</small></span><i></i></button>'};
  var B={
    /* the bouquet to deliver next; the black button appears only when it is due */
    next:function(){return '<section class="blk"><h2>'+(due?'De livrat acum':'Următoarea livrare')+'</h2>'+
      '<div class="dl-h nxt"><img src="'+b.img+'" alt="" width="72" height="96"><div><p class="nm">Buchet '+b.n+'</p><p class="what'+(x.d<TODAY?' late':'')+'">'+(x.d<TODAY?'întârziat din ':'')+dayName(x.d)+'</p></div></div>'+tag(x.u.msg,x.u.from,true)+
      '<p class="small then">'+(rest>2?'După el mai rămân '+bk(rest-1)+', câte unul pe săptămână.':rest===2?'După el mai rămâne un buchet.':'Este ultimul buchet plătit.')+'</p>'+
      (due?'<div class="row"><button type="button" class="sq" data-act="move" data-id="'+c.id+'-0" aria-label="Altă zi: mută livrarea">'+ic('later')+'<span aria-hidden="true">Altă zi</span></button><button type="button" class="btn" data-act="done" data-id="'+c.id+'-0">'+ic('check')+'Livrat</button></div>':
        '<button type="button" class="txt" style="margin-left:-12px" data-act="move" data-id="'+c.id+'-0">Mută livrarea pe altă zi</button>')+'</section>'},
    /* before the wedding the link is the job: send it, guests reserve */
    link:function(){return '<section class="blk"><h2>Pagina pentru oaspeți</h2><p class="small">Trimiteți linkul mirilor, iar ei îl pun în invitație.</p><span class="url">'+url+'</span>'+
      '<button type="button" class="btn wide" data-act="copy" data-text="https://'+url+'" data-ok="Link copiat">Copiază linkul</button>'+
      '<div class="acts two" style="margin-top:8px"><button type="button" class="btn ghost" data-act="share" data-id="'+c.id+'">Trimite linkul</button><button type="button" class="btn ghost" data-act="qr">Cod QR</button></div>'+sw()+'</section>'},
    /* after the wedding the link is only kept at hand */
    page:function(){return '<section class="blk"><h2>Pagina pentru oaspeți</h2><div class="lns"><button type="button" class="ln" data-act="copy" data-text="https://'+url+'" data-ok="Link copiat">'+ic('site')+'<span>'+url+'</span><em>Copiază</em></button></div>'+sw()+'</section>'},
    resv:function(){return '<section class="blk"><h2>Rezervări</h2>'+(mine.length?'<div class="rows">'+mine.map(function(r){return payRow(r)}).join('')+'</div>':'<p class="empty">Nicio rezervare încă.</p>')+(s==='end'?'':'<a class="txt" style="margin-left:-12px" href="#/rezervari/nou/'+c.id+'">Adaugă o rezervare</a>')+'</section>'},
    data:function(){return '<section class="blk"><h2>Datele mirilor</h2><div class="lns">'+
      (c.addr?'<a class="ln" href="'+map(c.addr)+'" target="_blank" rel="noopener">'+ic('pin')+'<span>'+esc(c.addr)+'</span><em>Hartă</em></a>':'<a class="ln" href="'+edit+'">'+ic('pin')+'<span>Adresa de livrare lipsește</span><em>Adaugă</em></a>')+
      (c.tel?'<a class="ln" href="'+tel(c.tel)+'">'+ic('phone')+'<span>'+esc(c.tel)+'</span><em>Sună</em></a>':'<a class="ln" href="'+edit+'">'+ic('phone')+'<span>Telefonul mirilor lipsește</span><em>Adaugă</em></a>')+
      '<div class="ln">'+ic('truck')+'<span>Livrăm în fiecare '+c.day+'<small>'+(c.done?'prima livrare a fost pe '+ro(c.first):'prima livrare: '+dayName(x?x.d:idx(c.first)))+'</small></span></div></div>'+
      '<a class="txt" style="margin-left:-12px" href="'+edit+'">Schimbă datele</a></section>'},
    hist:function(){return c.hist.length?'<section class="blk"><h2>Buchete livrate</h2><ul class="hist">'+hist.map(function(y,i){return '<li><span>Buchet '+bq(y.u.b).n+'<small>'+dm(y.d)+', dăruit de '+esc(y.u.from)+'</small></span>'+(i?'':back(c))+'</li>'}).join('')+'</ul>'+(c.hist.length>hist.length?'<button type="button" class="txt" style="margin-left:-12px" data-act="all-h">Arată toate cele '+c.hist.length+'</button>':'')+'</section>':''},
    arch:function(){
      if(c.arch)return '<section class="blk"><h2>Nuntă arhivată</h2><p class="small">Pagina pentru oaspeți e închisă, iar nunta nu mai apare printre cele în lucru.</p><button type="button" class="btn ghost wide" style="margin-top:14px" data-act="arch" data-id="'+c.id+'">Scoate din arhivă</button></section>';
      if(s==='end')return '<section class="blk"><h2>Toate buchetele au fost livrate</h2><p class="small">Nunta rămâne la „Încheiate” până o arhivați. La arhivare, pagina pentru oaspeți se închide.</p><button type="button" class="btn wide" style="margin-top:14px" data-act="arch" data-id="'+c.id+'">Arhivează nunta</button></section>';
      if(rest&&s==='before')return '';
      return rest?'<p class="small foot">Nunta se poate arhiva după ce livrați '+(rest===1?'buchetul rămas':'cele '+bk(rest)+' rămase')+'.</p>':'<p class="foot"><button type="button" class="txt" style="margin-left:-12px" data-act="arch" data-id="'+c.id+'">Arhivează nunta</button></p>'}
  };
  var order={before:['link','resv','data','hist','arch'],run:['next','data','resv','hist','page','arch'],end:['arch','hist','resv','data','page']}[s];
  if(c.arch)order=['arch'].concat(order.filter(function(k){return k!=='arch'}));
  return '<div class="narrow">'+head(c.n,'#/nunti','Nunți')+'<p class="under">nunta: '+ro(c.wed)+'</p>'+(s==='before'?'':weeks(c.done,c.gifted))+
    '<p class="small"'+(s==='before'?'':' style="margin-top:10px"')+'>'+
      (s==='before'?(c.gifted?bk(c.gifted)+(c.gifted===1?' plătit':' plătite')+' până acum':'Niciun buchet plătit încă'):
       s==='run'?bk(c.gifted)+(c.gifted===1?' plătit, ':' plătite, ')+c.done+(c.done===1?' livrat, ':' livrate, ')+rest+' de livrat':
       bk(c.gifted)+(c.gifted===1?' plătit și livrat':' plătite, toate livrate'))+'</p>'+
    order.map(function(k){return B[k]()}).join('')+'</div>';
};

function field(id,label,val,o){
  o=o||{};
  var a=' id="'+id+'" name="'+id+'"'+(o.req?' required':'')+(o.ac?' autocomplete="'+o.ac+'"':' autocomplete="off"')+(o.mode?' inputmode="'+o.mode+'"':'')+' aria-describedby="'+id+'-h '+id+'-e"';
  var ctl=o.type==='area'?'<textarea'+a+'>'+esc(val||'')+'</textarea>':o.type==='select'?'<select'+a+'>'+o.opts.map(function(x){x=[].concat(x);return '<option value="'+x[0]+'"'+(x[0]===val?' selected':'')+'>'+esc(x[x.length-1])+'</option>'}).join('')+'</select>':'<input'+a+' type="'+(o.type||'text')+'" value="'+esc(val||'')+'">';
  return '<div class="f"><label for="'+id+'">'+label+(o.req?'':' <span class="opt">(opțional)</span>')+'</label>'+ctl+'<p class="hint" id="'+id+'-h">'+(o.hint||'')+'</p><p class="err" id="'+id+'-e" hidden>'+ic('alert')+'<span>'+(o.err||'Completați acest câmp.')+'</span></p></div>';
}
V.cupluForm=function(id){
  var c=id?cp(id):null;
  return '<form class="narrow" data-form="cuplu" data-id="'+(c?c.id:'')+'" novalidate>'+head(c?'Schimbă datele':'Nuntă nouă',c?'#/nunti/'+c.id:'#/nunti',c?c.n:'Nunți')+
    field('n','Numele mirilor',c&&c.n,{req:true,hint:'Așa apar pe pagina lor, de exemplu „Ana & Mihai”.',err:'Scrieți numele mirilor.'})+
    field('wed','Data nunții',c&&c.wed,{type:'date',req:true,err:'Alegeți data nunții.'})+
    field('first','Data primei livrări',c&&c.first,{type:'date',hint:'Dacă rămâne gol, prima livrare e la o săptămână după nuntă.'})+
    field('day','Apoi livrăm în fiecare',c?c.day:'sâmbătă',{type:'select',opts:WD,req:true})+
    field('addr','Adresa de livrare',c&&c.addr,{ac:'street-address',hint:'O puteți adăuga și mai târziu, înainte de prima livrare.'})+
    field('tel','Telefonul mirilor',c&&c.tel,{type:'tel',mode:'tel',hint:'Ca să-i sunați înainte de livrare.',err:'Scrieți un număr de telefon, de exemplu 069 123 456.'})+
    field('text','Text pe pagina mirilor',c&&c.text,{type:'area',hint:'Câteva cuvinte pentru oaspeți. Dacă rămâne gol, apare textul obișnuit.'})+
    '<div class="save"><button class="btn wide" type="submit">'+(c?'Salvează datele':'Adaugă nunta')+'</button></div></form>';
};

V.buchete=function(){
  return '<div class="narrow">'+head('Buchete','#/mai-mult','Mai mult')+'<p class="under">Aceleași buchete apar pe paginile tuturor mirilor, în ordinea de aici.</p>'+BQ.map(function(b,i){
    return '<article class="it"><div class="bq"><img src="'+b.img+'" alt="Buchet '+b.n+'" width="96" height="128" loading="lazy"><div><h3 class="nm">'+b.n+'</h3><p class="price">'+lei(b.p)+'</p>'+
      '<p class="small" style="margin-top:8px">locul '+(i+1)+' pe pagină</p><div class="ord"><button type="button" data-act="bq-up" data-id="'+b.id+'" aria-label="Mută '+b.n+' mai sus"'+(i===0?' disabled':'')+'>'+ic('up')+'</button><button type="button" data-act="bq-down" data-id="'+b.id+'" aria-label="Mută '+b.n+' mai jos"'+(i===BQ.length-1?' disabled':'')+'>'+ic('down')+'</button></div></div></div>'+
      '<button type="button" class="sw" role="switch" aria-checked="'+b.on+'" data-act="bq-on" data-id="'+b.id+'" style="margin-top:12px;border-top:1px solid var(--line)"><span>Se vede pe paginile mirilor<small>'+(b.on?'Oaspeții îl pot alege.':'Ascuns pentru oaspeți.')+'</small></span><i></i></button>'+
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
    field('mail','Email pentru rezervări noi',SET.mail,{type:'email',ac:'email',mode:'email',hint:'La fiecare rezervare nouă primiți un mesaj pe această adresă.',err:'Scrieți o adresă de email, de exemplu nume@exemplu.md.'})+
    field('stel','Telefonul florăriei',SET.tel,{type:'tel',mode:'tel',req:true,err:'Scrieți un număr de telefon.'})+
    field('saddr','Adresa florăriei',SET.addr,{req:true})+
    field('sprog','Programul florăriei',SET.prog,{req:true})+
    '<div class="save"><button class="btn wide" type="submit">Salvează setările</button></div></form>';
};

V['mai-mult']=function(){
  return head('Mai mult')+'<div class="more narrow" style="margin-top:16px">'+
    '<a href="#/buchete">'+ic('flower')+'<span>Buchete<small>nume, prețuri, poze, ordine</small></span>'+ic('go')+'</a>'+
    '<a href="#/setari">'+ic('sliders')+'<span>Setări<small>cum se plătește, contact, email</small></span>'+ic('go')+'</a>'+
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
  else if(cur==='rezervari'&&p[1]==='nou')html=V.rezNou(p[2]);
  else if(cur==='buchete'&&p[1])html=V.buchetForm(p[1]);
  else if(V[cur])html=V[cur]();
  else{cur='acasa';html=V.acasa()}
  nav(cur);
  view.innerHTML=html;
}
window.addEventListener('hashchange',function(){var h=location.hash.split('/');if(Date.now()-toastAt>400)toastEl.hidden=true;find=h[1]==='rezervari'&&h[2]&&h[2]!=='nou'?h[2]:'';week=0;allR=allH=false;render();window.scrollTo(0,0);view.focus({preventScroll:true})});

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
  if(a==='week'){week=+t.dataset.w;render();view.querySelector('[data-w="'+week+'"]').focus();return}
  if(a==='all-r'){allR=true;render();return}
  if(a==='all-h'){allH=true;render();return}
  if(a==='clear'){find='';render();$('find').focus();return}
  if(a==='toggle'){t.setAttribute('aria-checked',t.getAttribute('aria-checked')!=='true');if(t.id==='rp')t.form.querySelector('[type=submit]').textContent=t.getAttribute('aria-checked')==='true'?'Adaugă rezervarea plătită':'Adaugă rezervarea neplătită';return}
  if(a==='step'){
    var b0=t.dataset.b;cart[b0]=Math.max(0,(cart[b0]||0)+ +t.dataset.n);
    $('n-'+b0).textContent=cart[b0];
    view.querySelector('[data-b="'+b0+'"][data-n="-1"]').disabled=!cart[b0];
    var nw=0,tot=0;Object.keys(cart).forEach(function(k){nw+=cart[k];tot+=cart[k]*bq(k).p});
    $('sum').innerHTML='Total: <b>'+lei(tot)+'</b>'+(nw?', '+bk(nw):'');
    if(nw)$('cart-e').hidden=true;
    return;
  }
  var undo=snap();
  if(a==='done'){
    var x=del(id),c=x.c;
    c.q.shift();c.done++;c.hist.unshift({d:TODAY,slot:x.slot,u:x.u});c.base=after(c,x.slot,x.d);
    render();
    return toast('Livrat: '+c.n,undo);
  }
  if(a==='undone'){
    var cu=cp(id),hl=cu.hist[0];
    return confirmSheet('Buchetul nu a fost livrat?',cu.n+', buchet '+bq(hl.u.b).n+', '+dayName(hl.d)+'. Se întoarce în lista de livrat.','Nu s-a livrat',function(){cu.hist.shift();cu.done--;cu.q.unshift(hl.u);cu.base=hl.slot;toast('Din nou de livrat: '+cu.n,undo)},true,'Rămâne livrat');
  }
  if(a==='move')return openMove(id);
  if(a==='paid'){
    var r=rs(id);pay(r);render();
    return toast(r.g+' a plătit '+lei(total(r))+'. '+(idx(cp(r.c).wed)>TODAY?(units(r)===1?'Buchetul se livrează':'Buchetele se livrează')+' după nuntă.':(units(r)===1?'Buchetul intră':'Buchetele intră')+' în livrări.'),undo);
  }
  if(a==='wait'){
    var r1=rs(id);
    if(r1.st==='off'){r1.st='wait';render();return toast('Din nou la „Neplătite”: '+r1.g,undo)}
    return confirmSheet('Oaspetele n-a plătit?',r1.g+', '+lei(total(r1))+'. Rezervarea trece la „Neplătite”, iar '+(units(r1)===1?'buchetul iese':'cele '+bk(units(r1))+' ies')+' din livrări.','N-a plătit',function(){unpay(r1);r1.st='wait';delete r1.paid;toast('Din nou la „Neplătite”: '+r1.g,undo)},true,'Rămâne plătită');
  }
  if(a==='off'){
    var r2=rs(id),paid=r2.st==='paid',n2=units(r2),d2=sent(r2),l2=left(r2);
    return confirmSheet('Anulați rezervarea?',r2.g+', '+lei(total(r2))+(paid?', plătită. '+
      (d2?d2+' din '+bk(n2)+(d2===1?' a fost deja livrat. ':' au fost deja livrate. ')+(l2===1?'Buchetul nelivrat ('+lei(owed(r2))+') iese':'Cele '+bk(l2)+' nelivrate ('+lei(owed(r2))+') ies'):(n2===1?'Buchetul iese':'Cele '+bk(n2)+' ies'))+' din livrări. Banii îi întoarceți separat.':'. Oaspetele nu a plătit încă.'),
      'Anulează rezervarea',function(){if(paid)unpay(r2);r2.st='off';toast('Rezervare anulată: '+r2.g,undo)},false,'Păstrează rezervarea');
  }
  if(a==='open'){var c1=cp(id);c1.open=!c1.open;render();refocus(t);return toast(c1.open?'Pagina primește din nou rezervări.':'Pagina e închisă. Livrările plătite continuă.')}
  if(a==='arch'){var c2=cp(id);c2.arch=!c2.arch;if(c2.arch)c2.open=false;render();refocus(t);return toast(c2.arch?'Nunta e arhivată, iar pagina ei e închisă.':'Nunta e din nou în listă.')}
  if(a==='bq-on'){var b1=bq(id);b1.on=!b1.on;render();refocus(t);return}
  if(a==='bq-up'||a==='bq-down'){
    var k=BQ.map(function(b){return b.id}).indexOf(id),n=a==='bq-up'?k-1:k+1,x=BQ[k];
    BQ[k]=BQ[n];BQ[n]=x;render();
    var nb=view.querySelector('[data-act="'+a+'"][data-id="'+id+'"]');
    if(nb&&nb.disabled)nb=view.querySelector('[data-act="'+(a==='bq-up'?'bq-down':'bq-up')+'"][data-id="'+id+'"]');
    if(nb)nb.focus();
  }
});

/* ---- move a delivery: two weeks to tap on, any other date below ---- */
var mv=$('mv'),mvId='',mvD=null;
function openMove(id){
  if(!del(id))return;
  mvId=id;mvD=null;$('mv-o').value='';
  drawMove();
  mv.showModal();
}
function drawMove(){
  var x=del(mvId),c=x.c,min=Math.max(TODAY,x.k?sched(c,1e5)[x.k-1].d+1:0),start=Math.floor(Math.max(x.d,TODAY)/7)*7,h='';
  $('mv-p').textContent=c.n+', buchet '+bq(x.u.b).n+'. Acum: '+dayName(x.d)+'.';
  for(var d=start;d<start+14;d++){
    var busy=due(d,d).filter(function(y){return y.id!==mvId}).length;
    h+='<button type="button" data-mv="'+d+'" aria-pressed="'+(d===mvD)+'"'+(d<min?' disabled':'')+(d===x.d?' class="cur"':'')+' aria-label="'+dayName(d)+(d===TODAY?', azi':'')+(busy?', '+busy+(busy===1?' altă livrare':' alte livrări'):'')+'"><b>'+dt(d).getUTCDate()+'</b><span class="mk">'+(busy?Array(Math.min(busy,3)+1).join('<i></i>'):'')+'</span></button>';
  }
  $('mv-h').textContent=range(start,start+13);
  $('mv-g').innerHTML=WD.map(function(w){return '<small aria-hidden="true">'+w.charAt(0).toUpperCase()+'</small>'}).join('')+h;
  $('mv-o').min=iso(min);
  var ok=$('mv-ok'),can=mvD!=null&&mvD>=min&&mvD!==x.d;
  ok.disabled=!can;ok.textContent=can?'Mută pe '+dayName(mvD):'Alegeți ziua';
  /* what happens to the bouquet after this one */
  var nx0=sched(c,1e5)[x.k+1],old=x.u.at;if(can)x.u.at=mvD;
  var nx=sched(c,1e5)[x.k+1];
  if(old==null)delete x.u.at;else x.u.at=old;
  $('mv-n').textContent=nx?(can&&nx0&&nx.d!==nx0.d?'Următorul buchet se mută și el, pe ':'Următorul buchet rămâne pe ')+dayName(nx.d)+'.':'Este ultimul buchet plătit.';
}
mv.addEventListener('click',function(e){
  if(e.target===mv||e.target.closest('#mv-no'))return mv.close();
  var t=e.target.closest('[data-mv]');
  if(t&&!t.disabled){mvD=+t.dataset.mv;$('mv-o').value='';drawMove();mv.querySelector('[data-mv="'+mvD+'"]').focus()}
  if(e.target.closest('#mv-ok')){
    var undo=snap(),x=del(mvId);
    if(mvD===x.slot)delete x.u.at;else x.u.at=mvD;
    x.c.q.slice(x.k+1).forEach(function(u){if(u.at<=mvD)delete u.at});
    mv.close();render();view.focus({preventScroll:true});
    toast('Livrarea pentru '+x.c.n+' e acum '+dayName(mvD)+'.',undo);
  }
});
$('mv-o').addEventListener('input',function(){mvD=this.value?idx(this.value):null;drawMove()});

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
function firstHint(f){
  var c=f.dataset.id&&cp(f.dataset.id),w=f.elements.wed.value;
  if(c&&c.done)return;
  $('day-h').textContent=w&&!f.elements.first.value?'Prima livrare: '+dayName(on(f.elements.day.value,idx(w)+7))+'.':'';
}
document.addEventListener('input',function(e){var i=e.target;if(i.id==='first'&&i.value)$('day').value=WD[wd(idx(i.value))];
  if(i.id==='wed'&&i.value&&!$('first').value&&!(i.form.dataset.id&&cp(i.form.dataset.id).done))$('day').value=WD[wd(idx(i.value))];
  if(i.form&&i.form.dataset.form==='cuplu'&&/^(wed|first|day)$/.test(i.id))firstHint(i.form);
  if(i.id==='find'){find=i.value;view.querySelector('[data-act="clear"]').hidden=!find;$('results').innerHTML=results();return}if(i.getAttribute&&i.getAttribute('aria-invalid'))okField(i)});
document.addEventListener('submit',function(e){
  var f=e.target,kind=f.dataset.form;if(!kind)return;
  e.preventDefault();
  var bad=[].filter.call(f.querySelectorAll('input:not([type=file]),select,textarea'),function(i){return !okField(i)});
  if(kind==='rez'){
    var none=!Object.keys(cart).some(function(k){return cart[k]});$('cart-e').hidden=!none;
    /* the couple comes first on the form, so it is the first thing to fix */
    if(none){(bad[0]&&bad[0].id==='rc'?bad[0]:f.querySelector('[data-act="step"][data-n="1"]')).focus();return}
  }
  if(bad.length){bad[0].focus();return}
  var v=function(id){return f.elements[id].value.trim()};
  if(kind==='login'){location.hash='#/acasa';return}
  if(kind==='cuplu'){
    var c=f.dataset.id?cp(f.dataset.id):null,isNew=!c;
    if(isNew){c=couple({id:'n'+Date.now().toString(36),slug:slug(v('n')),open:true,arch:false,done:0,hist:[],q:[]});CP.unshift(c)}
    var day0=c.day;
    c.n=v('n');c.wed=v('wed');c.addr=v('addr');c.tel=v('tel');c.day=v('day');c.text=v('text');
    c.first=v('first')||iso(on(c.day,idx(c.wed)+7));
    /* before the first delivery the date above decides; later only the weekday can shift the next one */
    if(!c.done)c.base=idx(c.first);else if(c.day!==day0)c.base=on(c.day,c.base);
    location.hash='#/nunti/'+c.id;
    return toast(isNew?'Nuntă adăugată. Linkul e gata de trimis.':'Datele au fost salvate.');
  }
  if(kind==='rez'){
    var undo=snap(),rc=cp(v('rc')),abc='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',code='FM-';
    for(var j=0;j<4;j++)code+=abc[Math.floor(Math.random()*abc.length)];
    var nr={id:'m'+Date.now().toString(36),code:code,c:rc.id,g:v('rg'),tel:v('rt'),it:BQ.filter(function(b){return cart[b.id]}).map(function(b){return [b.id,cart[b.id],b.p]}),msg:v('rm'),date:'azi',st:'wait'};
    RS.unshift(nr);WEEKLY[WEEKLY.length-1]++;
    if($('rp').getAttribute('aria-checked')==='true')pay(nr);
    filter=nr.st;location.hash=f.dataset.back?'#/nunti/'+f.dataset.back:'#/rezervari';
    return toast('Rezervare adăugată: '+nr.g+', '+lei(total(nr)),undo);
  }
  if(kind==='buchet'){var b=bq(f.dataset.id);b.n=v('bn');b.p=+v('bp');b.desc=v('bd');location.hash='#/buchete';return toast('Buchetul a fost salvat.')}
  if(kind==='setari'){SET.pay=v('pay');SET.mail=v('mail');SET.tel=v('stel');SET.addr=v('saddr');SET.prog=v('sprog');return toast('Setările au fost salvate.')}
});

var h0=location.hash.split('/');if(h0[1]==='rezervari'&&h0[2]&&h0[2]!=='nou')find=h0[2];
render();
})();
