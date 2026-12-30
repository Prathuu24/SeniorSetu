<<<<<<< HEAD
/* Caretaker dashboard: today, bookings, medicines, volunteers, alerts, account */
const LBL={taken:'Taken',skipped:'Skipped',missed:'Missed',due:'Due now',upcoming:'Later today'};

function MedRow({m,wl,td,st,now,update,remove}){
 const x=m.l[wl]||{n:'',d:''},fb=txt(m,wl);
 const setL=(k,v)=>update(m.id,{l:{...m.l,[wl]:{n:x.n||'',d:x.d||'',[k]:v.trim()}}});
 const late=mins(now)-tmin(m.time),s=st(m);
 return html`<li class="mb-2 rounded-md" style=${{background:'var(--gray)'}}><details>
  <summary class="flex items-center gap-3 p-3"><b class="w-24 tabular-nums">${fmt(m.time)}</b><span class="grow">${fb.n}</span><b>${m.start>td?'Tomorrow':(s==='due'&&late>=2?`${late} min late`:LBL[s])}</b></summary>
=======
/* Caretaker dashboard: today, requests, medicines, alerts, account */
const LBL={taken:'Taken',skipped:'Skipped',missed:'Missed',due:'Due now',upcoming:'Later today'};
const SL=['Requested','Accepted','Completed'];

function MedRow({m,wl,td,st,update,remove}){
 const x=m.l[wl]||{n:'',d:''},fb=txt(m,wl);
 const setL=(k,v)=>update(m.id,{l:{...m.l,[wl]:{n:x.n||'',d:x.d||'',[k]:v.trim()}}});
 return html`<li class="rounded-md" style=${{border:'2px solid var(--ink)'}}><details>
  <summary class="flex items-center gap-3 p-3"><b class="w-24 tabular-nums">${fmt(m.time)}</b><span class="flex-1">${fb.n}</span><span class="font-bold">${m.start>td?'Tomorrow':LBL[st(m)]}</span></summary>
>>>>>>> 3f7c35ce380d8430865ca5aba983ffdb2070f0d4
  <div class="grid gap-3 p-3 pt-0 sm:grid-cols-2">
   <label class="fld">Name in ${LANGS[wl].label}<input key=${wl+m.id+'n'} defaultValue=${x.n} placeholder=${fb.n} onBlur=${e=>setL('n',e.target.value)}/></label>
   <label class="fld">Instructions<input key=${wl+m.id+'d'} defaultValue=${x.d} placeholder=${fb.d} onBlur=${e=>setL('d',e.target.value)}/></label>
   <label class="fld">Time<input type="time" value=${m.time} onChange=${e=>e.target.value&&update(m.id,{time:e.target.value})}/></label>
<<<<<<< HEAD
   <div class="flex items-end gap-2"><button class="btn o" onClick=${()=>speak(T[wl].say(fb.n,fb.d,fmt(m.time)),wl)}><${Icon} n="speaker" s=${20}/>Hear it</button>
   <button class="btn o auto" aria-label="Delete" onClick=${()=>remove(m.id)}><${Icon} n="trash" s=${20}/></button></div>
  </div></details></li>`;
}

function CToday({db,now,sen}){
 const td=dk(now),meds=medsFor(db,sen.id,now),st=m=>stat(db,sen.id,m,now);
 let a=0,b=0;for(let i=0;i<7;i++){const d=new Date(now);d.setDate(d.getDate()-i);const k=dk(d);for(const m of db.meds.filter(m=>m.sid===sen.id)){if(m.start>k)continue;const e=logOf(db,sen.id,k)[m.id];const s=e?e.s:(k<td?'missed':null);if(s){b++;if(s==='taken')a++}}}
 const open=db.bookings.filter(x=>x.sid===sen.id&&(['requested','accepted'].includes(x.status)||(x.status==='done'&&x.pay!=='paid')));
 return html`<section class="screen"><h1 class="t-xl b">${sen.name}’s day</h1>
  <p class="mt-1">${meds.length?['taken','skipped','missed'].map(k=>meds.filter(m=>st(m)===k).length+' '+LBL[k].toLowerCase()).join(' · ')+` · ${meds.filter(m=>['due','upcoming'].includes(st(m))).length} to come`:'No medicines scheduled.'}${b?` · ${Math.round(a/b*100)}% taken this week`:''}</p>
  ${meds.map(m=>{const s=st(m),late=mins(now)-tmin(m.time);return html`<div key=${m.id} class="mt-2 flex gap-3 rounded-md p-3" style=${{background:'var(--gray)'}}><b class="w-24 tabular-nums">${fmt(m.time)}</b><span class="grow">${txt(m,'en').n}</span><b>${s==='due'&&late>=2?`${late} min late`:LBL[s]}</b></div>`})}
  <h2 class="t-l b mb-2 mt-8">Open bookings</h2>
  ${open.length===0?html`<p>None.</p>`:open.map(x=>{const v=db.users.find(u=>u.id===x.vid)||{name:'?'};return html`<p key=${x.id} class="mb-1">${tn(x.task)} with ${v.name}, ${wn(x.when).toLowerCase()} · <${Chip} k=${BKC[bIdx(x)]}>${BK[bIdx(x)]}<//> ${x.status==='done'&&x.pay!=='paid'?html`<${Chip}>${PAYL[pIdx(x)]}<//>`:null}</p>`})}
  <h2 class="t-l b mb-2 mt-8">Latest alerts</h2><${AlertList} items=${db.alerts.filter(x=>x.sid===sen.id)} n=${3}/></section>`;
}

function CBook({db,set,me,sen}){
 const [task,setTask]=useState('groceries'),[vid,setVid]=useState(null),[when,setWhen]=useState('morning'),[method,setMethod]=useState('cash'),[note,setNote]=useState('');
 const vols=trusted(db,me.id,task),vol=vols.find(v=>v.id===vid)||vols[0];
 const bks=db.bookings.filter(b=>b.sid===sen.id&&b.status!=='cancelled');
 const upB=(id,p)=>set(q=>({...q,bookings:q.bookings.map(b=>b.id===id?{...b,...p}:b)}));
 const add=()=>{if(!vol)return;set(q=>({...q,bookings:[{id:uid(),sid:sen.id,vid:vol.id,task,when,note:note.trim(),price:vol.services[task],method,pay:'unpaid',status:'requested',by:'caretaker',ts:Date.now()},...q.bookings]}));setNote('')};
 return html`<section class="screen"><h1 class="t-xl b">Book help for ${sen.name}</h1>
  <div class="pad mt-3 grid gap-3 sm:grid-cols-2">
   <label class="fld">Service<select value=${task} onChange=${e=>{setTask(e.target.value);setVid(null)}}>${TASKS.map(k=>html`<option key=${k} value=${k}>${tn(k)}</option>`)}</select></label>
   <label class="fld">Volunteer<select value=${vol?vol.id:''} onChange=${e=>setVid(e.target.value)}>${vols.length?vols.map(v=>html`<option key=${v.id} value=${v.id}>${v.name}, ${v.area}, ${rs(v.services[task])}</option>`):html`<option value="">No approved volunteer yet</option>`}</select></label>
   <label class="fld">When<select value=${when} onChange=${e=>setWhen(e.target.value)}>${WHENS.map(k=>html`<option key=${k} value=${k}>${wn(k)}</option>`)}</select></label>
   <label class="fld">Payment<select value=${method} onChange=${e=>setMethod(e.target.value)}><option value="cash">Cash after the work</option><option value="upi">UPI</option></select></label>
   <label class="fld sm:col-span-2">Note for the volunteer (optional)<input value=${note} onInput=${e=>setNote(e.target.value)} placeholder="Items, shop, doctor name"/></label>
   ${!vols.length&&html`<p class="sm:col-span-2">Approve a volunteer who offers this service in the Volunteers tab.</p>`}
   <button class="btn sm:col-span-2" disabled=${!vol} onClick=${add}><${Icon} n="plus" s=${20}/>${vol?`Send booking, ${rs(vol.services[task])}`:'Send booking'}</button></div>
  <div class="mt-6">${bks.length===0?html`<p>No bookings yet.</p>`:bks.map(b=>{const v=db.users.find(u=>u.id===b.vid)||{name:'?'},i=bIdx(b);return html`<article key=${b.id} class="pad mb-3">
   <p class="b">${tn(b.task)} · ${wn(b.when).toLowerCase()} · ${rs(b.price)}</p>
   <p>${v.name}${v.phone?` · ${v.phone}`:''} · ${b.method==='upi'?'UPI':'Cash'} · asked by ${b.by==='senior'?sen.name:'you'}</p>
   ${b.note&&html`<p class="quote">“${b.note}”</p>`}
   <div class="mt-2 flex flex-wrap gap-2"><${Chip} k=${BKC[i]}>${BK[i]}<//>${i>=1&&i<3&&html`<${Chip} k=${PAYC[pIdx(b)]}>${PAYL[pIdx(b)]}<//>`}${i===2&&b.rating?html`<${Chip}>Rated ${b.rating}/5<//>`:null}</div>
   <div class="mt-3 flex flex-wrap gap-2">
    ${i===0&&html`<button class="btn o auto" onClick=${()=>upB(b.id,{status:'cancelled'})}>Cancel booking</button>`}
    ${(i===1||i===2)&&b.method==='upi'&&b.pay==='unpaid'&&html`<a class="btn auto" href=${upiLink(v,b.price)}>Pay ${rs(b.price)} by UPI</a><button class="btn o auto" onClick=${()=>upB(b.id,{pay:'claimed'})}>I have paid</button>`}
   </div></article>`})}</div></section>`;
}

function CMeds({db,set,sen,now,td}){
 const [wl,setWl]=useState(sen.lang),[n,setN]=useState(''),[d,setD]=useState(''),[t,setT]=useState(''),[err,setErr]=useState('');
 useEffect(()=>{setWl(sen.lang)},[sen.id]);
 const st=m=>stat(db,sen.id,m,now),nm=mins(now);
 const all=db.meds.filter(m=>m.sid===sen.id).sort((a,b)=>a.time.localeCompare(b.time));
 const add=()=>{if(!n.trim()||!t){setErr('Enter a medicine name and a time.');return}
  set(q=>({...q,meds:[...q.meds,{id:uid(),sid:sen.id,time:t,start:td,fresh:tmin(t)<=nm?td:null,l:{[wl]:{n:n.trim(),d:d.trim()}}}]}));setN('');setD('');setT('');setErr('')};
 return html`<section class="screen"><h1 class="t-xl b">Medicines for ${sen.name}</h1>
  <div class="tabs mt-3 !mb-3" role="group" aria-label="Writing language"><span>Writing in</span>${Object.entries(LANGS).map(([k,v])=>html`<button key=${k} class="pill" aria-pressed=${wl===k} onClick=${()=>setWl(k)}>${v.label}</button>`)}</div>
  <div class="pad grid gap-3 sm:grid-cols-2"><label class="fld sm:col-span-2">Medicine name in ${LANGS[wl].label}<input value=${n} onInput=${e=>setN(e.target.value)}/></label>
   <label class="fld">Time<input type="time" value=${t} onInput=${e=>setT(e.target.value)}/></label><label class="fld">Instructions (optional)<input value=${d} onInput=${e=>setD(e.target.value)} placeholder="After food"/></label>
   ${err&&html`<p class="b sm:col-span-2" role="alert">${err}</p>`}<button class="btn sm:col-span-2" onClick=${add}><${Icon} n="plus" s=${20}/>Add medicine</button></div>
  <ul class="mt-5">${all.map(m=>html`<${MedRow} key=${m.id} m=${m} wl=${wl} td=${td} st=${st} now=${now} update=${(id,p)=>set(q=>({...q,meds:q.meds.map(x=>x.id===id?{...x,...p}:x)}))} remove=${id=>set(q=>({...q,meds:q.meds.filter(x=>x.id!==id)}))}/>`)}</ul></section>`;
}

function CVols({db,set,me}){
 const vols=db.users.filter(u=>u.role==='volunteer');
 const toggle=v=>set(q=>({...q,users:q.users.map(u=>u.id===v.id?{...u,approved:(u.approved||[]).includes(me.id)?u.approved.filter(x=>x!==me.id):[...(u.approved||[]),me.id]}:u)}));
 return html`<section class="screen"><h1 class="t-xl b">Volunteers</h1>
  <p class="mt-1 mb-4">Only volunteers you approve can be booked by the people you care for. Speak to a volunteer, or check with someone who knows them, before approving.</p>
  ${vols.length===0?html`<p>No volunteers have signed up yet. They choose “I am a volunteer” on the first screen.</p>`:vols.map(v=>{const ok=(v.approved||[]).includes(me.id),r=avgRating(db,v.id),sv=Object.entries(v.services||{});return html`<article key=${v.id} class="pad mb-3">
   <p class="t-l b">${v.name} ${ok&&html`<${Chip} k="f">Approved<//>`}</p>
   <p>${v.area} · ${v.phone} · UPI <span class="code">${v.upi}</span>${r?` · ${r.v}/5 (${r.n})`:''}${v.on===false?' · Not taking bookings':''}</p>
   <p class="mt-1">${sv.length?sv.map(([k,p])=>`${tn(k)} ${rs(p)}`).join(', '):'No services listed yet.'}</p>
   <button class=${'btn mt-3 auto '+(ok?'o':'')} onClick=${()=>toggle(v)}>${ok?'Remove approval':'Approve this volunteer'}</button></article>`})}</section>`;
}

function CAcct({db,set,me,seniors}){
 return html`<section class="screen"><h1 class="t-xl b">Account</h1>
  <div class="pad mt-3"><p>Family code</p><p class="t-xl b code">${me.code}</p><p class="mt-1">Give this code to your parent. They choose “I am a senior”, then Create account, and enter it.</p></div>
  <label class="fld mt-5">Alert me when a dose is unanswered for<select value=${me.grace} onChange=${e=>set(p=>({...p,users:p.users.map(u=>u.id===me.id?{...u,grace:Number(e.target.value)}:u)}))}><option value="1">1 minute (for testing)</option><option value="15">15 minutes</option><option value="30">30 minutes</option><option value="60">1 hour</option></select></label>
  ${seniors.map(s=>html`<label key=${s.id} class="fld mt-5">${s.name}’s home address (shown to a volunteer only after they accept)<input defaultValue=${s.address||''} onBlur=${e=>set(p=>({...p,users:p.users.map(u=>u.id===s.id?{...u,address:e.target.value.trim()}:u)}))}/></label>`)}
  <p class="mt-5">Accounts and data are saved in this browser only. Payments go straight from you to the volunteer by cash or UPI; this app never holds money.</p>
  <button class="b underline mt-4" onClick=${()=>{if(confirm('Erase every account and all data in this browser?'))set(EMPTY)}}>Erase all data</button></section>`;
}

function Care({db,set,me,now}){
 const seniors=db.users.filter(u=>u.cid===me.id),td=dk(now);
 const [tab,setTab]=useState('today'),[sid,setSid]=useState(null);
 const sen=seniors.find(u=>u.id===sid)||seniors[0];
 const mine=db.alerts.filter(a=>seniors.some(s=>s.id===a.sid)),unread=mine.filter(a=>!a.read).length;
 const tabs=[['today','Today'],['book','Bookings'],['meds','Medicines'],['vols','Volunteers'],['alerts','Alerts'+(unread?` (${unread})`:'')],['acct','Account']];
 const needs=['today','book','meds'].includes(tab);
 return html`<div class="wrap">
  <div class="mb-5 flex items-center justify-between"><${Brand}/><button class="b underline" onClick=${()=>set(p=>({...p,sess:null}))}>Log out</button></div>
  <nav class="tabs" aria-label="Sections">${tabs.map(([k,l])=>html`<button key=${k} class="pill" aria-current=${tab===k} onClick=${()=>setTab(k)}>${l}</button>`)}</nav>
  ${seniors.length>1&&needs&&html`<div class="tabs" role="group" aria-label="Person">${seniors.map(s=>html`<button key=${s.id} class="pill" aria-pressed=${s.id===sen.id} onClick=${()=>setSid(s.id)}>${s.name}</button>`)}</div>`}
  ${needs&&!sen?html`<section class="screen"><h1 class="t-xl b">Welcome, ${me.name}</h1><div class="pad mt-4"><p>Your family code</p><p class="t-xl b code">${me.code}</p>
    <p class="mt-2">Waiting for your parent to join. They choose “I am a senior”, then Create account, and enter this code.</p></div></section>`
  :tab==='today'?html`<${CToday} db=${db} now=${now} sen=${sen}/>`
  :tab==='book'?html`<${CBook} db=${db} set=${set} me=${me} sen=${sen}/>`
  :tab==='meds'?html`<${CMeds} db=${db} set=${set} sen=${sen} now=${now} td=${td}/>`
  :tab==='vols'?html`<${CVols} db=${db} set=${set} me=${me}/>`
  :tab==='alerts'?html`<section class="screen"><div class="mb-3 flex items-baseline justify-between"><h1 class="t-xl b">Alerts</h1>${unread>0&&html`<button class="b underline" onClick=${()=>set(q=>({...q,alerts:q.alerts.map(x=>seniors.some(s=>s.id===x.sid)?{...x,read:true}:x)}))}>Mark all read</button>`}</div><${AlertList} items=${mine} n=${30}/></section>`
  :html`<${CAcct} db=${db} set=${set} me=${me} seniors=${seniors}/>`}
=======
   <div class="flex items-end gap-2"><button class="btn o flex-1 !min-h-[3rem]" onClick=${()=>speak(T[wl].say(fb.n,fb.d,fmt(m.time)),wl)}><${Icon} n="speaker" s=${20}/>Hear it</button>
   <button class="btn o !w-auto !min-h-[3rem]" aria-label="Delete" onClick=${()=>remove(m.id)}><${Icon} n="trash" s=${20}/></button></div>
  </div></details></li>`;
}

function Care({db,set,me,now}){
 const seniors=db.users.filter(u=>u.cid===me.id),td=dk(now),nm=mins(now);
 const [tab,setTab]=useState('today'),[sid,setSid]=useState(null),[wl,setWl]=useState('en'),[acc,setAcc]=useState(null),[hf,setHf]=useState({n:'',p:''});
 const [nm1,setN]=useState(''),[nd,setD]=useState(''),[nt,setT]=useState(''),[err,setErr]=useState('');
 const [rt,setRt]=useState('medicine'),[rw,setRw]=useState('morning'),[rn,setRn]=useState('');
 const sen=seniors.find(u=>u.id===sid)||seniors[0];
 useEffect(()=>{if(sen)setWl(sen.lang)},[sen&&sen.id]);
 const mine=db.alerts.filter(a=>seniors.some(s=>s.id===a.sid)),unread=mine.filter(a=>!a.read).length;
 const meds=sen?medsFor(db,sen.id,now):[],st=m=>stat(db,sen.id,m,now);
 const allMeds=sen?db.meds.filter(m=>m.sid===sen.id).sort((a,b)=>a.time.localeCompare(b.time)):[];
 let a=0,b=0;if(sen)for(let i=0;i<7;i++){const d=new Date(now);d.setDate(d.getDate()-i);const k=dk(d);for(const m of db.meds.filter(m=>m.sid===sen.id)){if(m.start>k)continue;const e=logOf(db,sen.id,k)[m.id];const s=e?e.s:(k<td?'missed':null);if(s){b++;if(s==='taken')a++}}}
 const reqs=sen?db.reqs.filter(r=>r.sid===sen.id&&r.status!=='cancelled'):[];
 const setReq=(id,p)=>set(q=>({...q,reqs:q.reqs.map(r=>r.id===id?{...r,...p}:r)}));
 const upMed=(id,p)=>set(q=>({...q,meds:q.meds.map(m=>m.id===id?{...m,...p}:m)}));
 const addMed=()=>{if(!nm1.trim()||!nt){setErr('Enter a medicine name and a time.');return}
  set(q=>({...q,meds:[...q.meds,{id:uid(),sid:sen.id,time:nt,start:td,fresh:tmin(nt)<=nm?td:null,l:{[wl]:{n:nm1.trim(),d:nd.trim()}}}]}));setN('');setD('');setT('');setErr('')};
 const addReq=()=>{set(q=>({...q,reqs:[{id:uid(),sid:sen.id,task:rt,when:rw,note:rn.trim(),status:'requested',by:'caretaker',ts:Date.now()},...q.reqs]}));setRn('')};
 const tabs=[['today','Today'],['req','Requests'],['meds','Medicines'],['alerts','Alerts'+(unread?` (${unread})`:'')],['acct','Account']];
 const Alerts=({n})=>mine.length===0?html`<p>No alerts yet. One is made when a senior asks for help, skips a dose, presses Emergency or does not answer a reminder.</p>`
  :html`<ul>${mine.slice(0,n).map(x=>html`<li key=${x.id} class="py-3" style=${{borderTop:'2px solid var(--gray)'}}><b>${x.at}</b> ${x.type==='emergency'?html`<b class="rounded px-2" style=${{background:'var(--ink)',color:'var(--bg)'}}>EMERGENCY</b> `:null}${x.text}</li>`)}</ul>`;
 return html`<div class="mx-auto max-w-2xl px-5 pb-12 pt-5">
  <div class="mb-4 flex items-center justify-between"><${Brand}/><button class="font-bold underline" onClick=${()=>set(p=>({...p,sess:null}))}>Log out</button></div>
  <nav class="mb-6 flex gap-5 overflow-x-auto" style=${{borderBottom:'2px solid var(--ink)'}} aria-label="Sections">${tabs.map(([k,l])=>html`<button key=${k} class="tab" aria-current=${tab===k} onClick=${()=>setTab(k)}>${l}</button>`)}</nav>
  ${tab==='acct'?html`<section><h1 class="text-2xl font-bold">Account</h1>
    <div class="pad mt-3"><p>Family code</p><p class="text-4xl font-bold tracking-widest">${me.code}</p><p class="mt-1">Give this code to your parent. They choose “I am a senior”, then Create account, and enter it.</p></div>
    <label class="fld mt-5">Alert me when a dose is unanswered for<select value=${me.grace} onChange=${e=>set(p=>({...p,users:p.users.map(u=>u.id===me.id?{...u,grace:Number(e.target.value)}:u)}))}><option value="1">1 minute (for testing)</option><option value="15">15 minutes</option><option value="30">30 minutes</option><option value="60">1 hour</option></select></label>
    <p class="mt-5">Accounts and data are saved in this browser only. Use a different browser profile to try the senior and caretaker logins side by side.</p>
    <button class="mt-4 font-bold underline" onClick=${()=>{if(confirm('Erase every account and all data in this browser?')){set(EMPTY)}}}>Erase all data</button></section>`
  :!sen?html`<section><h1 class="text-2xl font-bold">Welcome, ${me.name}</h1><div class="pad mt-4"><p>Your family code</p><p class="text-4xl font-bold tracking-widest">${me.code}</p>
    <p class="mt-2">Waiting for your parent to join. They choose “I am a senior”, then Create account, and enter this code.</p></div></section>`
  :html`<div>
   ${seniors.length>1&&html`<div class="mb-4 flex flex-wrap gap-4">${seniors.map(s=>html`<button key=${s.id} class="tab" aria-current=${s.id===sen.id} onClick=${()=>setSid(s.id)}>${s.name}</button>`)}</div>`}
   ${tab==='today'&&html`<section><h1 class="text-2xl font-bold">${sen.name}’s day</h1>
    <p class="mt-1">${meds.length?['taken','skipped','missed'].map(k=>meds.filter(m=>st(m)===k).length+' '+LBL[k].toLowerCase()).join(' · ')+` · ${meds.filter(m=>['due','upcoming'].includes(st(m))).length} to come`:'No medicines scheduled.'}${b?` · ${Math.round(a/b*100)}% taken this week`:''}</p>
    ${meds.length>0&&html`<ul class="mt-3">${meds.map(m=>html`<li key=${m.id} class="flex gap-3 py-2" style=${{borderTop:'2px solid var(--gray)'}}><b class="w-24 tabular-nums">${fmt(m.time)}</b><span class="flex-1">${txt(m,'en').n}</span><b>${LBL[st(m)]}</b></li>`)}</ul>`}
    <h2 class="mb-2 mt-8 text-xl font-bold">Open requests</h2>
    ${reqs.filter(r=>r.status!=='done').length===0?html`<p>None.</p>`:reqs.filter(r=>r.status!=='done').map(r=>html`<p key=${r.id} class="py-1">${T.en.tasks[TASKS.indexOf(r.task)]}, ${T.en.times[WHENS.indexOf(r.when)].toLowerCase()} · <b>${SL[['requested','accepted','done'].indexOf(r.status)]}</b></p>`)}
    <h2 class="mb-2 mt-8 text-xl font-bold">Latest alerts</h2><${Alerts} n=${3}/></section>`}
   ${tab==='req'&&html`<section><h1 class="text-2xl font-bold">Help requests</h1>
    <div class="pad mt-3 grid gap-3 sm:grid-cols-2"><p class="font-bold sm:col-span-2">Request help for ${sen.name}</p>
     <label class="fld">Task<select value=${rt} onChange=${e=>setRt(e.target.value)}>${TASKS.map((k,i)=>html`<option key=${k} value=${k}>${T.en.tasks[i]}</option>`)}</select></label>
     <label class="fld">When<select value=${rw} onChange=${e=>setRw(e.target.value)}>${WHENS.map((k,i)=>html`<option key=${k} value=${k}>${T.en.times[i]}</option>`)}</select></label>
     <label class="fld sm:col-span-2">Note (optional)<input value=${rn} onInput=${e=>setRn(e.target.value)}/></label>
     <button class="btn sm:col-span-2" onClick=${addReq}><${Icon} n="plus" s=${20}/>Send request</button></div>
    <ul class="mt-5">${reqs.length===0?html`<p>No requests yet.</p>`:reqs.map(r=>{const i=['requested','accepted','done'].indexOf(r.status);return html`<li key=${r.id} class="py-4" style=${{borderTop:'2px solid var(--ink)'}}>
     <div class="flex justify-between gap-3"><b class="text-lg">${T.en.tasks[TASKS.indexOf(r.task)]} · ${T.en.times[WHENS.indexOf(r.when)].toLowerCase()}</b><b>${SL[i]}</b></div>
     <p>Asked by ${r.by==='senior'?sen.name:'you'}${r.note?` · “${r.note}”`:''}${r.helper?` · Helper: ${r.helper}`:''}${r.rating?` · Rated ${r.rating}/5`:''}</p>
     ${acc===r.id?html`<div class="pad mt-3 grid gap-3 sm:grid-cols-2"><label class="fld">Helper name<input value=${hf.n} onInput=${e=>setHf({...hf,n:e.target.value})}/></label><label class="fld">Helper phone<input type="tel" value=${hf.p} onInput=${e=>setHf({...hf,p:e.target.value})}/></label>
      <button class="btn sm:col-span-2" onClick=${()=>{setReq(r.id,{status:'accepted',helper:hf.n.trim()||me.name,hphone:hf.p.trim()||me.phone});setAcc(null)}}>Confirm</button></div>`
     :html`<div class="mt-3 flex gap-3">${i===0&&html`<button class="btn !w-auto" onClick=${()=>{setAcc(r.id);setHf({n:me.name,p:me.phone||''})}}>Accept</button>`}${i===1&&html`<button class="btn !w-auto" onClick=${()=>setReq(r.id,{status:'done'})}>Mark complete</button>`}${i<2&&html`<button class="btn o !w-auto" onClick=${()=>setReq(r.id,{status:'cancelled'})}>Cancel</button>`}</div>`}</li>`})}</ul></section>`}
   ${tab==='meds'&&html`<section><h1 class="text-2xl font-bold">Medicines for ${sen.name}</h1>
    <div class="mt-2 flex gap-4" role="group" aria-label="Writing language"><span>Writing in</span>${Object.entries(LANGS).map(([k,v])=>html`<button key=${k} onClick=${()=>setWl(k)} style=${{fontWeight:wl===k?700:400,borderBottom:wl===k?'3px solid var(--ink)':'3px solid transparent'}}>${v.label}</button>`)}</div>
    <div class="pad mt-3 grid gap-3 sm:grid-cols-2"><label class="fld sm:col-span-2">Medicine name in ${LANGS[wl].label}<input value=${nm1} onInput=${e=>setN(e.target.value)}/></label>
     <label class="fld">Time<input type="time" value=${nt} onInput=${e=>setT(e.target.value)}/></label><label class="fld">Instructions (optional)<input value=${nd} onInput=${e=>setD(e.target.value)} placeholder="After food"/></label>
     ${err&&html`<p class="font-bold sm:col-span-2" role="alert">${err}</p>`}<button class="btn sm:col-span-2" onClick=${addMed}><${Icon} n="plus" s=${20}/>Add medicine</button></div>
    <ul class="mt-5 grid gap-2">${allMeds.map(m=>html`<${MedRow} key=${m.id} m=${m} wl=${wl} td=${td} st=${st} update=${upMed} remove=${id=>set(q=>({...q,meds:q.meds.filter(x=>x.id!==id)}))}/>`)}</ul></section>`}
   ${tab==='alerts'&&html`<section><div class="mb-2 flex items-baseline justify-between"><h1 class="text-2xl font-bold">Alerts</h1>${unread>0&&html`<button class="font-bold underline" onClick=${()=>set(q=>({...q,alerts:q.alerts.map(x=>({...x,read:true}))}))}>Mark all read</button>`}</div><${Alerts} n=${30}/></section>`}
  </div>`}
>>>>>>> 3f7c35ce380d8430865ca5aba983ffdb2070f0d4
 </div>`;
}
