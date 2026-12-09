/* Senior experience: home, medicines, ask for help, my requests, emergency */
const Row=({n,label,sub,onClick})=>html`<button onClick=${onClick} class="flex w-full items-center gap-5 py-5 text-left" style=${{borderBottom:'3px solid var(--ink)'}}>
 <span class="w-10 text-5xl font-bold">${n}</span>
 <span class="flex-1"><span class="block text-2xl font-bold">${label}</span>${sub&&html`<span class="block text-lg">${sub}</span>`}</span><${Icon} n="arrow" s=${32}/></button>`;

function Ask({set,me,t,home}){
 const [step,setStep]=useState(1),[task,setTask]=useState(null),[when,setWhen]=useState(null),[said,setSaid]=useState(''),[msg,setMsg]=useState(''),[on,setOn]=useState(false);
 const mic=()=>{const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){setMsg('Voice input is not supported in this browser.');return}
  const r=new SR();r.lang=LANGS[me.lang].voice;setMsg('');
  r.onresult=e=>{const x=e.results[0][0].transcript;setSaid(x);const k=TASKS.find(k=>GUESS[k].test(x));if(k){setTask(k);setStep(2)}};
  r.onend=()=>setOn(false);r.onerror=()=>{setOn(false);setMsg('Could not hear you. Please try again.')};setOn(true);r.start()};
 const send=()=>{set(p=>{const q={...p,reqs:[{id:uid(),sid:me.id,task,when,note:said,status:'requested',by:'senior',ts:Date.now()},...p.reqs]};
  return addAlert(q,{sid:me.id,type:'info',text:`${me.name} asked for help: ${T.en.tasks[TASKS.indexOf(task)]} (${T.en.times[WHENS.indexOf(when)]}).`})});home('mine')};
 return html`<div>
  <button class="mb-4 flex items-center gap-1 text-lg font-bold" onClick=${()=>step>1?setStep(step-1):home('home')}><${Icon} n="back" s=${24}/>${t.back}</button>
  <p class="text-xl font-bold">${t.step} ${step} ${t.of} 3</p>
  ${step===1&&html`<h2 class="mb-4 mt-1 text-3xl font-bold">${t.pickTask}</h2>
   <div class="grid gap-3">${TASKS.map((k,i)=>html`<button key=${k} class="btn o !justify-start text-2xl" onClick=${()=>{setTask(k);setStep(2)}}>${t.tasks[i]}</button>`)}
   <button class="btn s text-2xl" onClick=${mic}><${Icon} n="mic" s=${30}/>${on?'…':t.speak}</button></div>
   ${said&&html`<p class="mt-3 text-lg">${t.heard}: “${said}”</p>`}${msg&&html`<p class="mt-3 text-lg">${msg}</p>`}`}
  ${step===2&&html`<h2 class="mb-4 mt-1 text-3xl font-bold">${t.pickTime}</h2>
   <div class="grid gap-3">${WHENS.map((k,i)=>html`<button key=${k} class="btn o !justify-start text-2xl" onClick=${()=>{setWhen(k);setStep(3)}}>${t.times[i]}</button>`)}</div>`}
  ${step===3&&html`<div class="pad mt-3"><p class="text-3xl font-bold">${t.tasks[TASKS.indexOf(task)]}</p><p class="text-2xl">${t.times[WHENS.indexOf(when)]}</p>${said&&html`<p class="mt-2 text-lg">“${said}”</p>`}</div>
   <button class="btn s mt-4 text-2xl" style=${{minHeight:'4.5rem'}} onClick=${send}>${t.send}</button>`}
 </div>`;
}

function Senior({db,set,me,now}){
 const t=T[me.lang],lang=me.lang,td=dk(now),care=db.users.find(u=>u.id===me.cid)||{};
 const [scr,setScr]=useState('home'),[early,setEarly]=useState(null),[sent,setSent]=useState(false),[note,setNote]=useState('');
 const list=medsFor(db,me.id,now),st=m=>stat(db,me.id,m,now);
 const due=list.find(m=>st(m)==='due'),up=list.find(m=>st(m)==='upcoming'),cur=due||(early&&list.find(m=>m.id===early&&st(m)==='upcoming'));
 const doneN=list.filter(m=>st(m)!=='due'&&st(m)!=='upcoming').length;
 const reqs=db.reqs.filter(r=>r.sid===me.id&&r.status!=='cancelled');
 const open=reqs.filter(r=>r.status!=='done').length;
 const act=(m,s)=>{window.speechSynthesis&&window.speechSynthesis.cancel();setNote('');setEarly(null);
  if(s==='help'){setSent(true);set(p=>addAlert(p,{sid:me.id,type:'warn',text:`${me.name} needs help with ${txt(m,'en').n} (${fmt(m.time)}). Please call now.`}));return}
  setSent(false);set(p=>{let q=setLog(p,me.id,td,m.id,s);if(s==='skipped')q=addAlert(q,{sid:me.id,type:'info',text:`${me.name} skipped ${txt(m,'en').n} (${fmt(m.time)}).`});return q})};
 const setLang=l=>set(p=>({...p,users:p.users.map(u=>u.id===me.id?{...u,lang:l}:u)}));
 const alertNow=()=>{set(p=>addAlert(p,{sid:me.id,type:'emergency',text:`EMERGENCY: ${me.name} pressed the emergency button.`}));setScr('emok')};
 const rate=(id,n)=>set(p=>({...p,reqs:p.reqs.map(r=>r.id===id?{...r,rating:n}:r)}));
 return html`<div class="mx-auto max-w-xl px-6 pb-10 pt-5">
  <div class="mb-6 flex items-center justify-between"><${Brand}/><button class="font-bold underline" onClick=${()=>set(p=>({...p,sess:null}))}>${t.out}</button></div>
  ${scr==='home'&&html`<div>
   <div class="mb-3 flex gap-5" role="group" aria-label="Language">${Object.entries(LANGS).map(([k,v])=>html`<button key=${k} onClick=${()=>setLang(k)} class="py-1 text-lg" style=${{fontWeight:lang===k?700:400,borderBottom:lang===k?'4px solid var(--ink)':'4px solid transparent'}}>${v.label}</button>`)}</div>
   <h1 class="mb-4 text-4xl font-bold">${t.hello}, ${me.name}</h1>
   <div style=${{borderTop:'3px solid var(--ink)'}}>
    <${Row} n="1" label=${t.meds} sub=${due?`${t.due}: ${txt(due,lang).n}`:null} onClick=${()=>setScr('meds')}/>
    <${Row} n="2" label=${t.ask} onClick=${()=>setScr('ask')}/>
    <${Row} n="3" label=${t.mine} sub=${open?`${open}`:null} onClick=${()=>setScr('mine')}/>
   </div>
   <button class="btn mt-8 text-2xl" style=${{minHeight:'4.5rem'}} onClick=${()=>setScr('em')}><${Icon} n="alert" s=${32}/>${t.em}</button>
  </div>`}
  ${scr==='ask'&&html`<${Ask} set=${set} me=${me} t=${t} home=${setScr}/>`}
  ${['meds','mine'].includes(scr)&&html`<button class="mb-4 flex items-center gap-1 text-lg font-bold" onClick=${()=>setScr('home')}><${Icon} n="back" s=${24}/>${t.back}</button>`}
  ${scr==='meds'&&html`<div>
   <h1 class="mb-4 text-3xl font-bold">${t.meds}${list.length>0&&html`<span class="ml-3 text-xl font-normal">${doneN} ${t.of} ${list.length}</span>`}</h1>
   ${list.length===0?html`<p class="text-2xl">${t.noMeds}</p>`
   :cur?html`<section aria-live="polite">
     <div class="rounded-md p-6" style=${{background:'var(--slate)',color:'var(--bg)'}}>
      <p class="text-xl font-bold">${t.now}</p>
      <p class="mt-1 font-bold leading-none tabular-nums" style=${{fontSize:'clamp(4rem,20vw,6.5rem)'}}>${parts(cur.time).hm}<span class="ml-2 text-3xl">${parts(cur.time).ap}</span></p>
      <h2 class="mt-4 text-3xl font-bold leading-tight">${txt(cur,lang).n}</h2>
      ${txt(cur,lang).d&&html`<p class="mt-1 text-xl">${txt(cur,lang).d}</p>`}
     </div>
     <button class="btn o mt-3 text-xl" onClick=${()=>setNote(speak(t.say(txt(cur,lang).n,txt(cur,lang).d,fmt(cur.time)),lang))}><${Icon} n="speaker" s=${28}/>${t.listen}</button>
     <button class="btn mt-3 text-3xl" style=${{minHeight:'6rem'}} onClick=${()=>act(cur,'taken')}><${Icon} n="check" s=${36}/>${t.taken}</button>
     <div class="mt-3 grid grid-cols-2 gap-3"><button class="btn o text-xl" onClick=${()=>act(cur,'skipped')}>${t.skip}</button><button class="btn o text-xl" onClick=${()=>act(cur,'help')}><${Icon} n="alert" s=${22}/>${t.help}</button></div>
     ${sent&&html`<p class="mt-4 text-xl font-bold">${t.helpSent}</p>`}${note&&html`<p class="mt-3 text-base">${note}</p>`}
    </section>`
   :up?html`<div class="pad"><p class="text-xl">${t.next}</p><p class="mt-1 text-5xl font-bold tabular-nums">${fmt(up.time)}</p><p class="mt-1 text-2xl font-bold">${txt(up,lang).n}</p>
     <button class="btn o mt-4 text-xl" onClick=${()=>setEarly(up.id)}>${t.takeNow}</button></div>`
   :html`<div class="pad"><p class="text-3xl font-bold">${t.done}</p></div>`}
  </div>`}
  ${scr==='mine'&&html`<div><h1 class="mb-4 text-3xl font-bold">${t.mine}</h1>
   ${reqs.length===0?html`<p class="text-2xl">${t.noReq}</p>`:reqs.map(r=>{const i=['requested','accepted','done'].indexOf(r.status);return html`<article key=${r.id} class="pad mb-4">
    <p class="text-2xl font-bold">${t.tasks[TASKS.indexOf(r.task)]}</p><p class="text-xl">${t.times[WHENS.indexOf(r.when)]}</p>
    <ol class="mt-3 flex gap-2 text-base font-bold">${t.st.map((s,j)=>html`<li key=${j} class="flex-1 rounded px-2 py-1 text-center" style=${j<=i?{background:'var(--ink)',color:'var(--bg)'}:{border:'2px solid var(--ink)'}}>${s}</li>`)}</ol>
    ${i>=1&&(r.helper||care.name)&&html`<p class="mt-3 text-xl">${t.helper}: <b>${r.helper||care.name}</b></p>
     ${(r.hphone||care.phone)&&html`<a class="btn s mt-2 text-xl" href=${'tel:'+(r.hphone||care.phone)}><${Icon} n="phone" s=${24}/>${t.call}</a>`}`}
    ${i===2&&html`<p class="mt-3 text-xl font-bold">${t.rate}</p><div class="mt-1 flex gap-2">${[1,2,3,4,5].map(n=>html`<button key=${n} aria-label=${n+' / 5'} onClick=${()=>rate(r.id,n)} class="flex-1 rounded py-2 text-2xl font-bold" style=${r.rating>=n?{background:'var(--ink)',color:'var(--bg)'}:{border:'2px solid var(--ink)'}}>${n}</button>`)}</div>`}
   </article>`})}</div>`}
  ${scr==='em'&&html`<div><h1 class="mb-6 text-4xl font-bold">${t.emQ}</h1>
   <button class="btn text-3xl" style=${{minHeight:'6rem'}} onClick=${alertNow}><${Icon} n="alert" s=${36}/>${t.emYes}</button>
   <button class="btn o mt-3 text-2xl" onClick=${()=>setScr('home')}>${t.emNo}</button></div>`}
  ${scr==='emok'&&html`<div><h1 class="mb-6 text-4xl font-bold">${t.emOk}</h1>
   ${care.phone&&html`<a class="btn s text-2xl" href=${'tel:'+care.phone}><${Icon} n="phone" s=${28}/>${t.call} ${care.name}</a>
   <a class="btn o mt-3 text-xl" href=${`sms:${care.phone}?body=${encodeURIComponent('Emergency: '+me.name+' needs help now.')}`}>SMS</a>`}
   <button class="btn o mt-3 text-xl" onClick=${()=>setScr('home')}>${t.back}</button></div>`}
 </div>`;
}
