/* Caretaker dashboard: today, requests, medicines, alerts, account */
const LBL={taken:'Taken',skipped:'Skipped',missed:'Missed',due:'Due now',upcoming:'Later today'};
const SL=['Requested','Accepted','Completed'];

function MedRow({m,wl,td,st,update,remove}){
 const x=m.l[wl]||{n:'',d:''},fb=txt(m,wl);
 const setL=(k,v)=>update(m.id,{l:{...m.l,[wl]:{n:x.n||'',d:x.d||'',[k]:v.trim()}}});
 return html`<li class="rounded-md" style=${{border:'2px solid var(--ink)'}}><details>
  <summary class="flex items-center gap-3 p-3"><b class="w-24 tabular-nums">${fmt(m.time)}</b><span class="flex-1">${fb.n}</span><span class="font-bold">${m.start>td?'Tomorrow':LBL[st(m)]}</span></summary>
  <div class="grid gap-3 p-3 pt-0 sm:grid-cols-2">
   <label class="fld">Name in ${LANGS[wl].label}<input key=${wl+m.id+'n'} defaultValue=${x.n} placeholder=${fb.n} onBlur=${e=>setL('n',e.target.value)}/></label>
   <label class="fld">Instructions<input key=${wl+m.id+'d'} defaultValue=${x.d} placeholder=${fb.d} onBlur=${e=>setL('d',e.target.value)}/></label>
   <label class="fld">Time<input type="time" value=${m.time} onChange=${e=>e.target.value&&update(m.id,{time:e.target.value})}/></label>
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
 </div>`;
}
