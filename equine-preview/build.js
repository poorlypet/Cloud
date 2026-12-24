const {chromium}=require('playwright');const fs=require('fs');
const d64=f=>'data:image/jpeg;base64,'+fs.readFileSync(f).toString('base64');
const IMG={hero:d64('hero.jpg'),herom:d64('hero_m.jpg')};
for(const t of ['supplements','hoof','fly','wound','skin','groom','leg','therapy','stable'])IMG[t]=d64('t-'+t+'.jpg');
const CDN='https://cdn.shopify.com/s/files/1/1047/4042/1964/files/';
const P={
 salmon:{h:'aniforte-salmon-oil-for-cats-dogs-and-horses',t:'AniForte Salmon Oil for Cats, Dogs and Horses',b:'AniForte',p:6.99,from:1,img:CDN+'aniforte-salmon-oil-for-dogs-cats-and-horses-8890237.png?v=1793014044&width=600',tab:'Supplements',line:'For skin, coat & joints'},
 linseed:{h:'aniforte-linseed-oil-for-cats-dogs-and-horses',t:'AniForte Linseed Oil for Cats, Dogs and Horses',b:'AniForte',p:11.99,from:1,img:CDN+'aniforte-linseed-oil-7658230.png?v=1793014061&width=600',tab:'Supplements',line:'For a dull or dry coat'},
 algae:{h:'aniforte-algae-oil-for-cats-dogs-and-horses-50ml',t:'AniForte Algae Oil for Cats, Dogs and Horses 50ml',b:'AniForte',p:14.99,img:CDN+'aniforte-algae-oil-50ml-9951756.png?v=1793014062&width=600',tab:'Supplements',line:'For stiff joints'},
 psyllium:{h:'aniforte-indian-psyllium-seeds-for-cats-dogs-and-horses-1kg',t:'AniForte Indian Psyllium Seeds for Cats, Dogs and Horses 1kg',b:'AniForte',p:22.99,img:CDN+'indian-psyllium-seeds-for-dogs-cats-and-horses-422284.jpg?v=1793014066&width=600',tab:'Gut & digestion',line:'For gut & sand'},
 brushb:{h:'bugalugs-black-deshedding-brush-for-cats-dogs-horses-and-other-pets',t:'Bugalugs Black Deshedding Brush for Cats, Dogs, Horses and Other Pets',b:'Bugalugs Pet Care',p:13.99,img:CDN+'Deshedding-BLACK-Front-Box.jpg?v=1793014097&width=600',tab:'Grooming',line:'For moulting & shedding'},
 curry:{h:'curry-on-a-stik-therapeutic-curry-comb-for-cats-dogs-and-horses',t:'Curry On A Stik Therapeutic Curry Comb for Cats, Dogs and Horses',b:'Curry On A Stik',p:14.99,img:CDN+'curryonastix5.png?v=1793017156&width=600',tab:'Grooming',line:'For itching & rubbing'},
 tick:{h:'johnsons-tick-remover-for-cats-dogs-and-horses',t:'Johnsons Tick Remover for Cats, Dogs and Horses',b:'Johnsons',p:2.49,img:CDN+'new_d039_cropped-removebg-preview.png?v=1793105624&width=600',tab:'Flies & parasites',line:'For ticks'},
 tick2:{h:'double-ended-tick-remover-for-cats-dogs-and-horses',t:'Double Ended Tick Remover for Cats, Dogs and Horses',b:'The Vet Store',p:28.99,img:CDN+'Tick-Remover-TBC-rename.jpg?v=1793016958&width=600',tab:'Flies & parasites',line:'For ticks'},
 photizo:{h:'photizo-vetcare-silent-red-light-therapy-device',t:'Photizo Vetcare Silent Red Light Therapy Device',b:'Photizo',p:295,img:CDN+'1_831d3ec2-07e6-48db-ace3-29d5022ce0e6.png?v=1787923295&width=400',tab:'Therapy & recovery',line:'For pain & healing'},
 brushp:{h:'bugalugs-pink-deshedding-brush-for-cats-dogs-horses-and-other-pets',t:'Bugalugs Pink Deshedding Brush for Cats, Dogs, Horses and Other Pets',b:'Bugalugs Pet Care',p:13.99,img:CDN+'Deshedding-PINK-Brush-Front-Box.jpg?v=1793014102&width=600',tab:'Grooming',line:'For moulting & shedding'},
};
const COND=[
 ['Joints & mobility',['Stiffness & arthritis','Older horses','Tendons & ligaments']],
 ['Hooves & feet',['Weak or cracked hooves','Laminitis support','Thrush & white line']],
 ['Skin & coat',['Sweet itch','Mud fever','Rain scald','Dull or dry coat']],
 ['Gut & digestion',['Gut ulcer support','Sand & fibre','Loose droppings']],
 ['Breathing & airways',['Dust & allergies','Coughs']],
 ['Calm & behaviour',['Spooky or stressed','Travel & competition']],
 ['Wounds & recovery',['Cuts & grazes','Swelling & heat','Recovery after work']],
 ['Flies & parasites',['Fly control','Ticks & mites','Worming']],
 ['Everyday care',['Grooming','Stable & yard hygiene']],
];
const SYMP=[
 ['Skin & coat',['Itching & rubbing','Bald patches & scabs','Lumps & bumps','Dull coat']],
 ['Legs & hooves',['Lame or stiff','Cracked or crumbly hooves','Heat or swelling in a leg']],
 ['Tummy & gut',['Loose droppings','Weight loss','Off their feed']],
 ['Breathing',['Coughing','Runny nose']],
 ['Eyes',['Runny or weepy eyes','Flies around the eyes']],
 ['Behaviour & mood',['Spooky or stressed','Girthy or grumpy']],
 ['Whole body',['Cuts & wounds','Older horse slowing down']],
];
const PROD=[
 ['Supplements','supplements',['Joint supplements','Oils & omega 3','Gut & digestion','Hoof supplements']],
 ['Hoof care','hoof',['Hoof oils & balms','Thrush treatments','Hoof supplements']],
 ['Fly & insect control','fly',['Fly sprays','Fly masks & rugs','Tick removers']],
 ['Wound care & first aid','wound',['Wound sprays & creams','Bandages & wraps','First aid kits']],
 ['Skin & coat care','skin',['Sweet itch care','Mud fever care','Creams & balms']],
 ['Grooming & brushes','groom',['Deshedding brushes','Curry combs','Mane & tail']],
 ['Leg care & bandages','leg',['Cooling & clay','Leg wraps','Boots']],
 ['Therapy & recovery','therapy',['Red light therapy','Massage']],
 ['Stable & yard','stable',['Disinfectants','Fly control for stables']],
];
const POP=['salmon','curry','brushb','algae','linseed','psyllium','tick2','photizo','tick','brushp'];
(async()=>{const b=await chromium.launch();
for (const [name,w,h] of [['desk',1400,900],['phone',390,844]]){
const ctx=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:2,isMobile:w<600,hasTouch:w<600});
const p=await ctx.newPage();
await p.route('**/*',async route=>{const rq=route.request();if(rq.resourceType()!=='document'||!rq.url().includes('poorly-pet.com'))return route.continue();
 const r=await route.fetch();let t=await r.text();const before=t.length;t=t.replace(/window\.PP_MARKET\s*=\s*\{[^<]*?\};/g,'window.PP_MARKET=null;');console.log('doc',before,t.length,(t.match(/PP_MARKET=null/g)||[]).length);await route.fulfill({response:r,body:t});});
await p.goto('https://www.poorly-pet.com/?pet=dog',{waitUntil:'domcontentloaded',timeout:90000});await p.waitForTimeout(8000);
await p.evaluate(({IMG,P,COND,SYMP,PROD,POP})=>{
 const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
 const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
 const slug=s=>s.toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
 const gbp=n=>'£'+n.toFixed(2);
 $$('[class*=popup],[id*=bfw],[class*=bfw],.bfw,#bfw').forEach(e=>e.remove());
 // freeze scripts' references by cloning key nodes
 const freeze=s=>{const e=$(s);if(e){const c=e.cloneNode(true);e.replaceWith(c);return c}};
 // toggle
 $$('.pet-tog').forEach(t=>{t.querySelectorAll('button').forEach(x=>{x.classList.remove('on');x.setAttribute('aria-pressed','false')});
   const nb=document.createElement('button');nb.type='button';nb.className='on';nb.textContent='Horses';nb.setAttribute('aria-pressed','true');
   const n=t.querySelector('.pet-new');t.insertBefore(nb,n);t.setAttribute('aria-label','Shopping for dogs, cats or horses');});
 // hero
 const hero=freeze('#hero');
 const v=hero.querySelector('.hb5-v');v.innerHTML='<picture><source media="(max-width:600px)" srcset="'+IMG.herom+'"><img src="'+IMG.hero+'" alt="" style="width:100%;height:100%;object-fit:cover;object-position:'+(innerWidth<600?"45% 22%":"right center")+';display:block"></picture>';
 hero.querySelector('#tw').textContent='stiff joints';
 hero.querySelector('.hb9-sub .d').textContent='Whatever’s wrong, there’s something that helps. Tell us what you can see and we’ll take you straight to it.';
 // side tile
 const side=$('#side .tile.light');if(side){side.href='/collections/equine-supplements';}
 // shop by product rail
 const shop=freeze('.shop-sec');
 shop.querySelector('.sec-h p').textContent='Everything a poorly horse needs, in one place.';
 shop.querySelector('.rail').innerHTML=PROD.map(([t,k])=>'<a class="pod" href="/collections/equine-'+slug(t)+'"><span class="sq has-photo" aria-hidden="true" style="background-image:url('+IMG[k]+');background-size:cover;background-position:center"></span><b>'+esc(t)+'</b></a>').join('');
 // popular
 const card=k=>{const o=P[k];return '<article class="pk"><div class="tabs"><span class="tab">'+esc(o.tab)+'</span></div><a class="well" href="/products/'+o.h+'"><img src="'+o.img+'" alt=""></a><div class="body"><span class="brand">'+esc(o.b)+'</span><a class="name" href="/products/'+o.h+'">'+esc(o.t)+'</a><span class="rev none">No reviews yet</span><span class="line">'+esc(o.line)+'</span><div class="price">'+(o.from?'<span class="from">From</span>':'')+'<span class="now">'+gbp(o.p)+'</span></div>'+(o.from?'<a class="btn" href="#">Choose options</a>':'<button class="btn" type="button">Add to basket</button>')+'</div></article>'};
 const pop=freeze('.pop-sec');pop.querySelector('.sec-h p').textContent='What horse owners reach for first.';pop.querySelector('h2').textContent='Most popular for horses';
 pop.querySelector('.rail').innerHTML=POP.map(card).join('');
 // doors
 const f=freeze('#find-sec');f.querySelector('.door.teal h3').innerHTML="Know what's <em>wrong</em> with your horse?";
 // remove real pets (no horse stories yet)
 $('#dogs-sec')&&$('#dogs-sec').remove();$('#club-sec')&&$('#club-sec').remove();
 // focus sections
 const focus=(sel,label,topic,qa,kit,rail)=>{const s=freeze(sel);if(!s)return;
  s.querySelector('h2').innerHTML=label+': <em>'+topic+'</em>';s.querySelector('.sec-r a').textContent='Shop '+topic+' ›';
  s.querySelector('.talk h3').innerHTML='Ask us about <em>'+topic+'.</em>';
  s.querySelector('.qa').innerHTML=qa.map(([q,a],i)=>'<button class="q'+(i?'':' on')+'" type="button">'+q+'</button><div class="a'+(i?'':' on')+'">'+a+'</div>').join('');
  s.querySelector('.sell h4').textContent='Where to start with '+topic;s.querySelector('.sell .lead').textContent=kit.lead;
  s.querySelector('.kit').innerHTML=kit.items.map(([k,lab,why])=>'<a class="ki" href="#"><span class="img"><img src="'+P[k].img+'" alt=""></span><span><span class="k">'+lab+'</span><span class="n">'+esc(P[k].t)+'</span><span class="w">'+why+'</span></span></a>').join('');
  s.querySelector('.buy .p').textContent=gbp(kit.items.reduce((a,[k])=>a+P[k].p,0));
  s.querySelector('.focus-prods h3').textContent='Products for '+topic;
  s.querySelector('.focus-prods .rail').innerHTML=rail.map(card).join('');};
 focus('#focus-sec','Symptom focus','itching and rubbing',[
  ['What actually is it?','Rubbing manes and tails on fences, nibbling at legs or stamping more than usual. Some rubbing is normal. Broken skin, bald patches or a horse that cannot settle is not.'],
  ['How do I know that is what it is?','Short or broken hairs at the mane and tail, scabs along the belly or legs, and rubbing that gets worse in warm, still weather or around dusk.'],
  ['What do I do about it?','Look at flies and midges first, then the skin itself: a regular groom, a coat that is cared for from the inside, and a check of bedding and rugs.'],
  ['When is it a vet job?','Open sores, swelling, weeping skin or itching that keeps spreading. Your vet can find the cause and treat it.']],
  {lead:'Flies, skin and a good groom. The three we would start with.',items:[['tick2','Parasites','Rule out ticks and mites first.'],['salmon','Skin','Supports skin and coat from the inside.'],['curry','Groom','Lifts dead hair and scurf gently.']]},
  ['curry','salmon','linseed','brushb','brushp','tick','tick2','algae']);
 focus('#cond-sec','Condition focus','stiff joints',[
  ['What actually is it?','Joints that take longer to warm up, often in older horses or those in regular work. It can come and go with the weather and workload.'],
  ['How do I know that is what it is?','Shorter strides at the start of work, reluctance on hard ground, stiffness after standing in, or a horse that is slower to lie down and get up.'],
  ['What do I do about it?','Keep them moving with turnout and steady work, watch their weight, and support joints with omega 3 and a proper warm up.'],
  ['When is it a vet job?','Sudden lameness, heat or swelling in a joint, or stiffness that does not ease once they are moving. Always get it checked.']],
  {lead:'Omega 3 from two sources, plus light therapy. The three we would start with.',items:[['algae','Joints','Omega 3 for joints that need a hand.'],['linseed','Coat & joints','A simple daily oil for their feed.'],['photizo','Therapy','Red light therapy you can use at the yard.']]},
  ['algae','linseed','salmon','photizo','psyllium','curry']);
 // menus
 const row=(t,i)=>'<a class="r1" href="#" data-i="'+i+'"><span class="t">'+esc(t)+'</span><span class="car" aria-hidden="true">›</span></a>';
 const megaFill=(kind,list,allLabel,brands)=>{const m=$('#mega-'+kind);if(!m)return;const fresh=m.cloneNode(true);m.replaceWith(fresh);
  fresh.querySelector('.c1').innerHTML=row(allLabel,-1)+list.map((x,i)=>row(x[0],i)).join('');
  const first=list[0];fresh.querySelector('.c1 [data-i="0"]').classList.add('on');fresh.querySelector('.c1 [data-i="0"]').style.background='#F1F3F2';fresh.querySelector('.c1 [data-i="0"]').style.borderRadius='8px';
  const subs=first[first.length-1];
  fresh.querySelector('.c2').innerHTML='<a href="#" style="display:block;font-weight:600;padding:10px 0;color:#0E2A28;text-decoration:none">Shop all '+esc(first[0].toLowerCase())+'</a>'+subs.map(s=>'<a href="#" style="display:block;padding:10px 0;color:#0E2A28;text-decoration:none">'+esc(s)+'</a>').join('');
  fresh.querySelector('.c3').innerHTML='<b style="display:block;margin:0 0 10px">Shop by brand</b>'+brands.map(s=>'<a href="#" style="display:block;padding:8px 0;color:#0E2A28;text-decoration:none">'+s+'</a>').join('')+'<b style="display:block;margin:18px 0 10px">Popular right now</b>'+['salmon','algae','curry','tick2'].map(k=>'<a href="#" style="display:block;padding:8px 0;color:#0E2A28;text-decoration:none">'+esc(P[k].t)+'</a>').join('');
  fresh.querySelectorAll('.strip a').forEach(a=>a.textContent=a.textContent.replace(/Cat/,'Horse'));};
 megaFill('cond',COND,'Shop all conditions',['AniForte','Photizo','Curry On A Stik']);
 megaFill('symp',SYMP,'Shop all symptoms',['AniForte','Bugalugs Pet Care','Johnsons']);
 megaFill('prod',PROD.map(x=>[x[0],x[2]]),'Shop all products',['AniForte','Bugalugs Pet Care','The Vet Store']);
 // market text + cat words in text nodes
 const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;const R=[[/Free US shipping/g,'Free UK delivery'],[/over \$75/g,'over £39'],[/\$(\d)/g,'£$1'],[/\bdogs\b/g,'horses'],[/\bDogs\b/g,'Horses'],[/\bdog\b/g,'horse'],[/\bDog\b/g,'Horse'],[/\bpup(py|s)?\b/g,'horse'],[/pet parents/g,'horse owners']];
 while(n=tw.nextNode()){if(n.parentElement.closest('.pet-tog,.name,.n,.c3,.dc,#rev-sec'))continue;let s=n.nodeValue,o=s;R.forEach(([a,b])=>s=s.replace(a,b));if(s!==o)n.nodeValue=s;}
 document.title='Horses | Poorly Pet';document.querySelectorAll('nav a, nav button, header a, header button').forEach(a=>{if(/^Wheelchairs & mobility$/.test(a.textContent.trim()))a.textContent='Hoof care'});
},{IMG,P,COND,SYMP,PROD,POP});
await p.waitForTimeout(2500);
await p.evaluate(()=>{document.querySelectorAll('[class*=toast],[class*=notice],[class*=pet-note],[role=status]').forEach(e=>{if(/Showing|tuned/.test(e.innerText))e.remove()});[...document.querySelectorAll('body *')].filter(e=>/^Showing (dogs|cats|horses)/.test((e.innerText||'').trim())&&e.children.length<8).forEach(e=>{const c=e.closest('div[class]');c&&c.remove()});const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=tw.nextNode()){let s=n.nodeValue.replace(/Free US shipping/g,'Free UK delivery').replace(/over \$75/g,'over £39').replace(/\$(\d)/g,'£$1');if(s!==n.nodeValue)n.nodeValue=s}});
await p.screenshot({path:`eq-${name}.png`,fullPage:true});
if(name==='desk'){
 for(const k of ['cond','symp','prod']){await p.evaluate(()=>window.scrollTo(0,0));
  await p.evaluate(k=>{document.querySelectorAll('.mega').forEach(m=>m.style.display='none');const m=document.querySelector('#mega-'+k);m.style.display='block';m.style.visibility='visible';m.style.opacity='1';m.classList.add('open');const btn=document.querySelector('[data-mega="'+k+'"]');btn.setAttribute('aria-expanded','true');btn.classList.add('on');},k);
  await p.waitForTimeout(400);await p.screenshot({path:`eq-mega-${k}.png`,clip:{x:0,y:0,width:1400,height:720}});
  await p.evaluate(k=>{const m=document.querySelector('#mega-'+k);m.style.display='';const btn=document.querySelector('[data-mega="'+k+'"]');btn.setAttribute('aria-expanded','false');btn.classList.remove('on')},k);}
}
await ctx.close();}
await b.close();})();
