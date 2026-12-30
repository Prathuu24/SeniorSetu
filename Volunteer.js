/* Volunteer dashboard: requests, services and prices, earnings, profile */
function VReq({db,set,me}){
 const mine=db.bookings.filter(b=>b.vid===me.id&&b.status!=='cancelled').sort((a,b)=>b.ts-a.ts);
 const up=(b,p,text)=>set(q=>{const r={...q,bookings:q.bookings.map(x=>x.id===b.id?{...x,...p}:x)};return text?addAlert(r,{sid:b.sid,type:'info',text}):r});
 const card=b=>{const sen=db.users.find(u=>u.id===b.sid)||{name:'Senior'},care=db.users.find(u=>u.id===sen.cid)||{},i=bIdx(b),p=pIdx(b);
  return html`<article key=${b.id} class="pad mb-3">
   <p class="t-l b">${tn(b.task)} · ${rs(b.price)}</p>
   <p>${sen.name} · ${wn(b.when).toLowerCase()} · ${b.method==='upi'?'UPI':'Cash'}</p>
   ${b.note&&html`<p class="quote">“${b.note}”</p>`}
   <div class="mt-2 flex flex-wrap gap-2"><${Chip} k=${BKC[i]}>${BK[i]}<//>${i>=1&&i<3&&html`<${Chip} k=${PAYC[p]}>${PAYL[p]}<//>`}${i===2&&p===0&&html`<${Chip} k="f">Payment due<//>`}</div>
   ${(i===1||i===2)&&html`<p class="mt-3"><b>Address:</b> ${sen.address||'Not given. Call the family.'}</p>
    ${care.phone&&html`<a class="btn o mt-2 auto" href=${'tel:'+care.phone}><${Icon} n="phone" s=${20}/>Call ${care.name||'family'}</a>`}`}
   <div class="mt-3 flex flex-wrap gap-2">
    ${i===0&&html`<button class="btn auto" onClick=${()=>up(b,{status:'accepted'},`${me.name} accepted ${sen.name}’s booking: ${tn(b.task)}.`)}>Accept</button>
     <button class="btn o auto" onClick=${()=>up(b,{status:'declined'},`${me.name} declined ${sen.name}’s booking: ${tn(b.task)}.`)}>Decline</button>`}
    ${i===1&&html`<button class="btn auto" onClick=${()=>up(b,{status:'done'},`${me.name} completed ${tn(b.task)} for ${sen.name}.`)}>Mark complete</button>`}
    ${i===2&&p<2&&html`<button class="btn auto" onClick=${()=>up(b,{pay:'paid'})}>${b.method==='upi'?'UPI payment received':'Cash received'}</button>`}
   </div></article>`};
 const sec=(title,list)=>list.length?html`<h2 key=${title} class="t-l b mb-2 mt-6">${title}</h2>${list.map(card)}`:null;
 return html`<section class="screen"><h1 class="t-xl b">Requests</h1>
  ${mine.length===0?html`<p class="mt-2">No bookings yet. Once you list services and a caretaker approves you, bookings appear here.</p>`:null}
  ${sec('New',mine.filter(b=>b.status==='requested'))}${sec('To do',mine.filter(b=>b.status==='accepted'))}${sec('Completed',mine.filter(b=>b.status==='done'))}${sec('Declined',mine.filter(b=>b.status==='declined'))}</section>`;
}

function VServices({set,me}){
 const upd=p=>set(q=>({...q,users:q.users.map(u=>u.id===me.id?{...u,...p}:u)}));
 const setSvc=(k,v)=>{const s={...(me.services||{})};if(v===null)delete s[k];else s[k]=v;upd({services:s})};
 return html`<section class="screen"><h1 class="t-xl b">Services and prices</h1>
  <p class="mt-1 mb-4">Choose what you offer and your price in rupees for each visit. Seniors see these prices when they book.</p>
  <button class=${'btn auto mb-4 '+(me.on===false?'o':'')} onClick=${()=>upd({on:me.on===false})}>${me.on===false?'Not taking bookings. Tap to start':'Taking bookings. Tap to pause'}</button>
  ${TASKS.map(k=>{const on=(me.services||{})[k]!=null;return html`<div key=${k} class="pad mb-3 flex flex-wrap items-center gap-3">
   <span class="t-l b grow">${tn(k)}</span>
   ${on&&html`<label class="fld flex items-center gap-2">₹<input style=${{width:'6rem',marginTop:0}} type="number" min="0" inputmode="numeric" key=${k+me.services[k]} defaultValue=${me.services[k]} onBlur=${e=>setSvc(k,Math.max(0,Number(e.target.value)||0))}/></label>`}
   <button class=${'btn auto '+(on?'':'o')} aria-pressed=${on} onClick=${()=>setSvc(k,on?null:100)}>${on?'Offered':'Offer'}</button></div>`})}</section>`;
}

function VEarn({db,me}){
 const mine=db.bookings.filter(b=>b.vid===me.id&&b.status==='done'),sum=l=>l.reduce((a,b)=>a+Number(b.price),0);
 const paid=mine.filter(b=>b.pay==='paid'),owed=mine.filter(b=>b.pay!=='paid');
 return html`<section class="screen"><h1 class="t-xl b">Earnings</h1>
  <div class="mt-3 grid gap-3 sm:grid-cols-2"><div class="pad"><p>Received</p><p class="t-xl b">${rs(sum(paid))}</p></div><div class="pad"><p>Waiting for payment</p><p class="t-xl b">${rs(sum(owed))}</p></div></div>
  <p class="mt-4">${mine.length} completed ${mine.length===1?'job':'jobs'}. Payments go directly from the family to you. This app never holds money.</p>
  ${mine.map(b=>{const s=db.users.find(u=>u.id===b.sid)||{name:'Senior'};return html`<p key=${b.id} class="mt-2">${tn(b.task)} for ${s.name} · ${rs(b.price)} · <${Chip} k=${PAYC[pIdx(b)]}>${PAYL[pIdx(b)]}<//></p>`})}</section>`;
}

function VProfile({set,me}){
 const [f,setF]=useState({phone:me.phone,upi:me.upi,area:me.area}),[err,setErr]=useState(''),[ok,setOk]=useState(false);
 const fl=k=>e=>{setF({...f,[k]:e.target.value});setOk(false)};
 const save=()=>{if(!UPI_OK.test(f.upi.trim())){setErr('Enter a UPI ID like name@bank.');return}setErr('');set(q=>({...q,users:q.users.map(u=>u.id===me.id?{...u,phone:f.phone.trim(),upi:f.upi.trim(),area:f.area.trim()}:u)}));setOk(true)};
 return html`<section class="screen"><h1 class="t-xl b">Profile</h1>
  <div class="grid gap-4 mt-3"><label class="fld">Phone<input type="tel" value=${f.phone} onInput=${fl('phone')}/></label>
   <label class="fld">UPI ID for payments<input class="code" value=${f.upi} onInput=${fl('upi')} autocapitalize="none"/></label>
   <label class="fld">Area<input value=${f.area} onInput=${fl('area')}/></label>
   ${err&&html`<p class="b" role="alert">${err}</p>`}${ok&&html`<p class="b">Saved.</p>`}
   <button class="btn" onClick=${save}>Save</button></div></section>`;
}

function Vol({db,set,me}){
 const [tab,setTab]=useState('req');
 const newN=db.bookings.filter(b=>b.vid===me.id&&b.status==='requested').length;
 const tabs=[['req','Requests'+(newN?` (${newN})`:'')],['svc','Services'],['earn','Earnings'],['me','Profile']];
 return html`<div class="wrap">
  <div class="mb-5 flex items-center justify-between"><${Brand}/><button class="b underline" onClick=${()=>set(p=>({...p,sess:null}))}>Log out</button></div>
  <nav class="tabs" aria-label="Sections">${tabs.map(([k,l])=>html`<button key=${k} class="pill" aria-current=${tab===k} onClick=${()=>setTab(k)}>${l}</button>`)}</nav>
  ${tab==='req'?html`<${VReq} db=${db} set=${set} me=${me}/>`:tab==='svc'?html`<${VServices} set=${set} me=${me}/>`:tab==='earn'?html`<${VEarn} db=${db} me=${me}/>`:html`<${VProfile} set=${set} me=${me}/>`}
 </div>`;
}
