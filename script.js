const concepts={mat:'Ett tjugotal smårätter från det libanesiska köket, följt av lamm, oxfilé, kyckling och lax från grillen.',cafe:'Sultan tar emot stora sällskap och arrangerar minnesstunder i en vacker och rofylld miljö efter era önskemål.',lounge:'Catering med smakrika menyer för privata tillställningar och företagsevent, med leverans i hela Stockholmsområdet.'};
const menu={
  forratt:[
    ['Tabbouleh','90','Persilja, tomat, lök, mynta och bulgur'],
    ['Hummus','75','Kikärtspuré, sesampasta, citron och olivolja'],
    ['Muhammara','75','Stark valnöts- och paprikaröra'],
    ['Meze tallrik','249','Ett urval av kalla och varma meze']
  ],
  huvudratt:[
    ['Kyckling Pasta al Pollo','179','Kyckling, paprika, champinjoner, purjolök, grädde och parmesan'],
    ['Cheeseburgare','139','Bröd, 100 g kött, ost, dressing, lökringar, tomat, lök, coleslaw, sallad, bearnaise och ketchup. Pommes ingår'],
    ['Caesarsallad','179','Romansallad, parmesan, krutonger och kyckling'],
    ['Grekisk sallad','179','Mixsallad, cocktailtomat, gurka, oliver och rödlök. Välj Rhode Island-dressing eller vinägrett']
  ],
  grill:[
    ['Kebabspett','199','Grillad lamm- och nötfärs. Serveras med bröd, grillade grönsaker, tzatziki och vitlökscrème. Välj mellan ris, bulgur eller pommes'],
    ['Kycklingspett','199','Grillad kyckling. Serveras med bröd, grillade grönsaker, tzatziki och vitlökscrème. Välj mellan ris, bulgur eller pommes'],
    ['Lammfiléspett','239','Grillad lammfilé. Serveras med bröd, grillade grönsaker, tzatziki och vitlökscrème. Välj mellan ris, bulgur eller pommes'],
    ['Sköndal Grillmix','299','Cirka 500 g nötfärsspett, lammfiléspett, Adana kebabspett, kycklingspett och grönsaksspett. Serveras med bröd, grillade grönsaker, tzatziki och vitlökscrème. Välj mellan ris, bulgur eller pommes']
  ],
  dessert:[
    ['Chokladfondant','74','Varm chokladfondant'],
    ['Cheesecake','84','Klassisk cheesecake'],
    ['Sultan Cheesecake','94','Cheesecake med Nutella, pistage och glass'],
    ['Födelsedagstårta, en bit','189','Kladdkaka, en isfackla och födelsedagssång']
  ],
  kaffe:[
    ['Arabiskt kaffe','40','Traditionellt arabiskt kaffe'],
    ['Arabiskt kaffe, dubbel','60','Dubbel servering'],
    ['Cappuccino','50','Dubbel espresso och mjölkskum'],
    ['Kaffe latte','70','Dubbel espresso']
  ],
  dryck:[
    ['Apollo','74','Citron och mynta'],
    ['Sultan mix juice','84','Apelsin och citron'],
    ['Avokadosmoothie','94','Avokado, mjölk, socker och honung'],
    ['Sultan smoothie','94','Blandning av frukter, honung och mjölk']
  ],
  shisha:[
    ['Vattenpipa','275','Välj bland flera klassiska smaker'],
    ['Fräsch apelsin eller äpple','300','Serveras i färsk frukt'],
    ['Fräsch ananas','350','Serveras i färsk ananas'],
    ['Sultan mix','275','Husets smakblandning']
  ]
};
const labels={forratt:'Förrätter',huvudratt:'Huvudrätter',grill:'Från grillen',dessert:'Desserter',kaffe:'Kaffe',dryck:'Alkoholfritt',shisha:'Vattenpipa'};
const list=document.querySelector('#menu-list');function showMenu(cat,index=0){list.innerHTML=menu[cat].map(d=>`<article class="dish"><strong>${d[0]}</strong><span>${d[1]} kr</span><p>${d[2]}</p></article>`).join('');document.querySelector('.menu-number').textContent=String(index+1).padStart(2,'0');list.setAttribute('aria-label',labels[cat]);}
showMenu('forratt');document.querySelectorAll('.tabs button').forEach((b,i)=>b.addEventListener('click',()=>{document.querySelectorAll('.tabs button').forEach(x=>x.setAttribute('aria-selected','false'));b.setAttribute('aria-selected','true');showMenu(b.dataset.cat,i)}));
document.querySelectorAll('.orbit-card').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.orbit-card').forEach(x=>x.classList.remove('active'));b.classList.add('active');document.querySelector('#concept-text').textContent=concepts[b.dataset.concept]}));
const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('nav');toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')==='true';toggle.setAttribute('aria-expanded',!open);toggle.classList.toggle('open');nav.classList.toggle('open');document.body.classList.toggle('menu-open')});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{toggle.setAttribute('aria-expanded','false');toggle.classList.remove('open');nav.classList.remove('open');document.body.classList.remove('menu-open')}));
let ticking=false;addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(()=>{document.querySelector('.topbar').classList.toggle('scrolled',scrollY>40);if(!matchMedia('(prefers-reduced-motion:reduce)').matches)document.querySelector('.hero').style.setProperty('--scroll',Math.min(scrollY,900));ticking=false});ticking=true}},{passive:true});const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.12});document.querySelectorAll('.reveal').forEach(e=>io.observe(e));
const dialog=document.querySelector('#lightbox'),lightImg=dialog.querySelector('img');document.querySelectorAll('.tile').forEach(t=>t.addEventListener('click',()=>{lightImg.src=t.querySelector('img').src;lightImg.alt=t.querySelector('img').alt;dialog.showModal()}));dialog.querySelector('button').addEventListener('click',()=>dialog.close());document.querySelector('#gallery-view').addEventListener('click',()=>document.querySelector('.tile').click());
const orderDialog=document.querySelector('#order-dialog');document.querySelectorAll('.order-open').forEach(button=>button.addEventListener('click',()=>{orderDialog.showModal();toggle.setAttribute('aria-expanded','false');toggle.classList.remove('open');nav.classList.remove('open');document.body.classList.remove('menu-open')}));orderDialog.querySelector('.order-close').addEventListener('click',()=>orderDialog.close());orderDialog.addEventListener('click',e=>{if(e.target===orderDialog)orderDialog.close()});
if(matchMedia('(pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches){document.querySelector('.signatures').addEventListener('pointermove',e=>{const x=(e.clientX/innerWidth-.5)*18,y=(e.clientY/innerHeight-.5)*18;document.querySelector('.smoke').style.transform=`translate(${x}px,${y}px)`})}
