/* Senior experience: home, medicines, book a volunteer, my bookings, emergency */
const Row=({n,label,sub,onClick})=>html`<button onClick=${onClick} class="row">
 <span class="t-xl b rn">${n}</span><span class="grow"><span class="t-l b block">${label}</span>${sub&&html`<span class="block">${sub}</span>`}</span><${Icon} n="arrow" s=${30}/></button>`;

function Book({db,set,me,t,go}){
 const [step,setStep]=useState(1),[task,setTask]=useState(null),[vid,setVid]=useState(null),[when,setWhen]=useState(null),[method,setMethod]=useState('cash'),[said,setSaid]=useState(''),[msg,setMsg]=useState(''),[on,setOn]=useState(false);
 const vols=task?trusted(db,me.cid,task):[],vol=db.users.find(u=>u.id===vid),price=vol&&vol.services[task];
 const mic=()=>{const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){setMsg('Voice input is not supported in this browser.');return}
  const r=new SR();r.lang=LANGS[me.lang].voice;setMsg('');
  r.onresult=e=>{const x=e.results[0][0].transcript;setSaid(x);const k=TASKS.find(k=>GUESS[k].test(x));if(k){setTask(k);setStep(2)}};
  r.onend=()=>setOn(false);r.onerror=()=>{setOn(false);setMsg('Could not hear you. Please try again.')};setOn(true);r.start()};
 const send=()=>{set(p=>{const b={id:uid(),sid:me.id,vid,task,when,note:said,price,method,pay:'unpaid',status:'requested',by:'senior',ts:Date.now()};
  return addAlert({...p,bookings:[b,...p.bookings]},{sid:me.id,type:'info',text:`${me.name} booked ${vol.name}: ${tn(task)}, ${wn(when).toLowerCase()}, ${rs(price)} by ${method==='upi'?'UPI':'cash'}.`})});go('mine')};
 return html`<div class="screen">
  <button class="t-l b mb-4 flex items-center gap-1" onClick=${()=>step>1?setStep(step-1):go('home')}><${Icon} n="back" s=${26}/>${t.back}</button>
  <p class="b">${t.step} ${step} ${t.of} 3</p>
  ${step===1&&html`<h2 class="t-xl b mb-4 mt-1">${t.pickTask}</h2>
   ${TASKS.map((k,i)=>html`<button key=${k} class="btn o big mb-3" style=${{justifyContent:'flex-start'}} onClick=${()=>{setTask(k);setStep(2)}}>${t.tasks[i]}</button>`)}
   <button class="btn s big" onClick=${mic}><${Icon} n="mic" s=${30}/>${on?'…':t.speak}</button>
   ${said&&html`<p class="quote mt-3">“${said}”</p>`}${msg&&html`<p class="mt-3">${msg}</p>`}`}
  ${step===2&&html`<h2 class="t-xl b mb-4 mt-1">${t.pickWho}</h2>
   ${vols.length===0?html`<p class="t-l">${t.noVol}</p>`:vols.map(v=>{const r=avgRating(db,v.id);return html`<button key=${v.id} class="row" onClick=${()=>{setVid(v.id);setStep(3)}}>
    <span class="grow"><span class="t-l b block">${v.name}</span><span class="block">${v.area}${r?` · ${r.v}/5 (${r.n})`:''}</span></span>
    <span class="t-l b">${rs(v.services[task])}</span></button>`})}`}
  ${step===3&&html`<h2 class="t-xl b mb-3 mt-1">${t.pickTime}</h2>
   ${WHENS.map((k,i)=>html`<button key=${k} class="prow t-l b" aria-pressed=${when===k} onClick=${()=>setWhen(k)}>${t.times[i]}</button>`)}
   <h2 class="t-l b mb-3 mt-6">${t.payHow}</h2>
   ${[['cash',t.cash,t.cashSub],['upi',t.upi,t.upiSub]].map(([k,l,s])=>html`<button key=${k} class="prow" aria-pressed=${method===k} onClick=${()=>setMethod(k)}><span class="t-l b block">${l}</span><span class="block">${s}</span></button>`)}
   <div class="pad mt-4"><p class="t-l b">${t.tasks[TASKS.indexOf(task)]} · ${vol.name}</p><p>${t.total}: <b class="t-l">${rs(price)}</b></p></div>
   <button class="btn s big mt-4" disabled=${!when} onClick=${send}>${t.confirm}</button>`}
 </div>`;
}

function Senior({db,set,me,now}){
 const t=T[me.lang],lang=me.lang,td=dk(now),care=db.users.find(u=>u.id===me.cid)||{};
 const [scr,setScr]=useState('home'),[early,setEarly]=useState(null),[sent,setSent]=useState(false),[note,setNote]=useState('');
 const list=medsFor(db,me.id,now),st=m=>stat(db,me.id,m,now);
 const due=list.find(m=>st(m)==='due'),up=list.find(m=>st(m)==='upcoming'),cur=due||(early&&list.find(m=>m.id===early&&st(m)==='upcoming'));
 const doneN=list.filter(m=>!['due','upcoming'].includes(st(m))).length;
 const bks=db.bookings.filter(b=>b.sid===me.id&&b.status!=='cancelled');
 const open=bks.filter(b=>['requested','accepted'].includes(b.status)||(b.status==='done'&&b.pay!=='paid')).length;
 const act=(m,s)=>{window.speechSynthesis&&window.speechSynthesis.cancel();setNote('');setEarly(null);
  if(s==='help'){setSent(true);set(p=>addAlert(p,{sid:me.id,type:'warn',text:`${me.name} needs help with ${txt(m,'en').n} (${fmt(m.time)}). Please call now.`}));return}
  setSent(false);set(p=>{let q=setLog(p,me.id,td,m.id,s);if(s==='skipped')q=addAlert(q,{sid:me.id,type:'info',text:`${me.name} skipped ${txt(m,'en').n} (${fmt(m.time)}).`});return q})};
 const setLang=l=>set(p=>({...p,users:p.users.map(u=>u.id===me.id?{...u,lang:l}:u)}));
 const alertNow=()=>{set(p=>addAlert(p,{sid:me.id,type:'emergency',text:`${me.name} pressed the emergency button.`}));setScr('emok')};
 const upB=(id,p)=>set(q=>({...q,bookings:q.bookings.map(b=>b.id===id?{...b,...p}:b)}));
 const late=cur?mins(now)-tmin(cur.time):0;
 return html`<div class="wrap">
  <div class="mb-6 flex items-center justify-between"><${Brand}/><button class="b underline" onClick=${()=>set(p=>({...p,sess:null}))}>${t.out}</button></div>
  ${scr==='home'&&html`<div class="screen">
   <div class="tabs" role="group" aria-label="Language">${Object.entries(LANGS).map(([k,v])=>html`<button key=${k} class="pill" aria-pressed=${lang===k} onClick=${()=>setLang(k)}>${v.label}</button>`)}</div>
   <h1 class="t-xl b mb-5">${t.hello}, ${me.name}</h1>
   <${Row} n="1" label=${t.meds} sub=${due?`${t.due}: ${txt(due,lang).n}`:null} onClick=${()=>setScr('meds')}/>
   <${Row} n="2" label=${t.book} onClick=${()=>setScr('book')}/>
   <${Row} n="3" label=${t.mine} sub=${open?String(open):null} onClick=${()=>setScr('mine')}/>
   <button class="btn big mt-6" style=${{minHeight:'5rem'}} onClick=${()=>setScr('em')}><${Icon} n="alert" s=${32}/>${t.em}</button>
  </div>`}
  ${scr==='book'&&html`<${Book} db=${db} set=${set} me=${me} t=${t} go=${setScr}/>`}
  ${['meds','mine'].includes(scr)&&html`<button class="t-l b mb-4 flex items-center gap-1" onClick=${()=>setScr('home')}><${Icon} n="back" s=${26}/>${t.back}</button>`}
  ${scr==='meds'&&html`<div class="screen">
   <h1 class="t-xl b mb-4">${t.meds}${list.length>0&&html`<span class="t-m ml-3 font-normal">${doneN} ${t.of} ${list.length}</span>`}</h1>
   ${list.length===0?html`<p class="t-l">${t.noMeds}</p>`
   :cur?html`<section aria-live="polite">
     <div class="rounded-md p-6" style=${{background:'var(--slate)',color:'var(--bg)'}}>
      <p class="t-l b">${t.now}${due&&html` · ${late<2?t.due:t.late(late)}`}</p>
      <p class="t-xxl b mt-1 tabular-nums">${parts(cur.time).hm}<span class="t-l ml-2">${parts(cur.time).ap}</span></p>
      <h2 class="t-xl b mt-4">${txt(cur,lang).n}</h2>
      ${txt(cur,lang).d&&html`<p class="t-l mt-1">${txt(cur,lang).d}</p>`}
     </div>
     <button class="btn o mt-3" onClick=${()=>setNote(speak(t.say(txt(cur,lang).n,txt(cur,lang).d,fmt(cur.time)),lang))}><${Icon} n="speaker" s=${26}/>${t.listen}</button>
     <button class="btn big mt-3" style=${{minHeight:'6rem'}} onClick=${()=>act(cur,'taken')}><${Icon} n="check" s=${34}/>${t.taken}</button>
     <button class="btn o mt-3" onClick=${()=>act(cur,'skipped')}>${t.skip}</button>
     <button class="btn o mt-3" onClick=${()=>act(cur,'help')}><${Icon} n="alert" s=${22}/>${t.help}</button>
     ${sent&&html`<p class="t-l b mt-4">${t.helpSent}</p>`}${note&&html`<p class="t-s mt-3">${note}</p>`}
    </section>`
   :up?html`<div class="pad"><p>${t.next}</p><p class="t-xl b tabular-nums">${fmt(up.time)}</p><p class="t-l b">${txt(up,lang).n}</p>
     <button class="btn o mt-4" onClick=${()=>setEarly(up.id)}>${t.takeNow}</button></div>`
   :html`<div class="pad"><p class="t-xl b">${t.done}</p></div>`}
  </div>`}
  ${scr==='mine'&&html`<div class="screen"><h1 class="t-xl b mb-4">${t.mine}</h1>
   ${bks.length===0?html`<p class="t-l">${t.noBook}</p>`:bks.map(b=>{const v=db.users.find(u=>u.id===b.vid)||{name:'?'},i=bIdx(b),paid=b.pay==='paid';return html`<article key=${b.id} class="pad mb-4">
    <p class="t-l b">${t.tasks[TASKS.indexOf(b.task)]} · ${rs(b.price)}</p><p>${t.times[WHENS.indexOf(b.when)]} · ${v.name}</p>
    <div class="mt-3 flex flex-wrap gap-2">${i===3?html`<${Chip} k="d">${t.st[3]}<//>`:[0,1,2].map(j=>html`<${Chip} key=${j} k=${j<=i?'f':''}>${t.st[j]}<//>`)}
     ${i!==3&&i>=1&&html`<${Chip} k=${PAYC[pIdx(b)]}>${t.ps[pIdx(b)]}<//>`}</div>
    ${i>=1&&i<3&&v.phone&&html`<a class="btn mt-3" href=${'tel:'+v.phone}><${Icon} n="phone" s=${22}/>${t.call} ${v.name}</a>`}
    ${i>=1&&i<3&&!paid&&b.method==='cash'&&html`<p class="t-l b mt-3">${t.owe(rs(b.price),v.name)}</p>`}
    ${i>=1&&i<3&&!paid&&b.method==='upi'&&b.pay==='unpaid'&&html`<a class="btn s big mt-3" href=${upiLink(v,b.price)}>${t.payNow}</a>
     <button class="btn o mt-3" onClick=${()=>upB(b.id,{pay:'claimed'})}>${t.iPaid}</button>`}
    ${i===2&&html`<p class="t-l b mt-4">${t.rate}</p><div class="mt-1 flex gap-2">${[1,2,3,4,5].map(n=>html`<button key=${n} aria-label=${n+' / 5'} class=${'btn auto grow '+(b.rating>=n?'':'o')} onClick=${()=>upB(b.id,{rating:n})}>${n}</button>`)}</div>`}
   </article>`})}</div>`}
  ${scr==='em'&&html`<div class="screen"><h1 class="t-xl b mb-6">${t.emQ}</h1>
   <button class="btn big" style=${{minHeight:'6rem'}} onClick=${alertNow}><${Icon} n="alert" s=${34}/>${t.emYes}</button>
   <button class="btn o big mt-3" onClick=${()=>setScr('home')}>${t.emNo}</button></div>`}
  ${scr==='emok'&&html`<div class="screen"><h1 class="t-xl b mb-6">${t.emOk}</h1>
   ${care.phone&&html`<a class="btn s big" href=${'tel:'+care.phone}><${Icon} n="phone" s=${28}/>${t.call} ${care.name}</a>
   <a class="btn o mt-3" href=${`sms:${care.phone}?body=${encodeURIComponent('Emergency: '+me.name+' needs help now.')}`}>SMS</a>`}
   <button class="btn o mt-3" onClick=${()=>setScr('home')}>${t.back}</button></div>`}
 </div>`;
}
