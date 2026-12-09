/* Role choice, login and sign-up for Senior and Caretaker */
function Auth({db,set}){
 const [role,setRole]=useState(null),[mode,setMode]=useState('in'),[al,setAl]=useState('en'),[err,setErr]=useState('');
 const [f,setF]=useState({name:'',pin:'',phone:'',code:''});
 useEffect(()=>{document.documentElement.style.fontSize=role==='senior'?'22px':'16px'},[role]);
 const t=T[role==='senior'?al:'en'],sen=role==='senior',fl=k=>e=>setF({...f,[k]:e.target.value});
 const go=()=>{
  const name=f.name.trim(),pin=f.pin.trim();setErr('');
  const hit=db.users.find(u=>u.role===role&&u.name.toLowerCase()===name.toLowerCase());
  if(mode==='in'){if(!hit||hit.pin!==pin){setErr('Name or PIN is not right.');return}set(p=>({...p,sess:hit.id}));return}
  if(!name){setErr('Please enter a name.');return}
  if(hit){setErr('That name is already used. Try logging in.');return}
  if(sen){
   if(!/^\d{4}$/.test(pin)){setErr('PIN must be 4 digits.');return}
   const c=db.users.find(u=>u.role==='caretaker'&&u.code===f.code.trim().toUpperCase());
   if(!c){setErr('That family code was not found. Ask your caretaker for it.');return}
   const u={id:uid(),role:'senior',name,pin,lang:al,cid:c.id};set(p=>({...p,users:[...p.users,u],sess:u.id}));
  }else{
   if(pin.length<4){setErr('Password needs at least 4 characters.');return}
   const u={id:uid(),role:'caretaker',name,pin,phone:f.phone.trim(),grace:30,code:Math.random().toString(36).slice(2,8).toUpperCase()};
   set(p=>({...p,users:[...p.users,u],sess:u.id}));
  }
 };
 if(!role) return html`<main class="mx-auto max-w-xl px-6 py-10">
  <${Brand}/>
  <h1 class="mt-10 text-4xl font-bold leading-tight">A bridge between seniors and the people who help.</h1>
  <p class="mt-3 text-lg">Medicine reminders and everyday help, in Kannada, Hindi or English.</p>
  <div class="mt-10 grid gap-3">
   <button class="btn s !justify-between !py-5 text-2xl" onClick=${()=>setRole('senior')}>I am a senior<${Icon} n="arrow" s=${30}/></button>
   <button class="btn !justify-between !py-5 text-2xl" onClick=${()=>setRole('caretaker')}>I am a caretaker<${Icon} n="arrow" s=${30}/></button>
  </div></main>`;
 return html`<main class="mx-auto max-w-xl px-6 py-8">
  <button class="mb-6 flex items-center gap-1 font-bold" onClick=${()=>{setRole(null);setErr('')}}><${Icon} n="back" s=${20}/>${T[sen?al:'en'].back}</button>
  ${sen&&html`<div class="mb-5 flex gap-5" role="group" aria-label="Language">${Object.entries(LANGS).map(([k,v])=>html`<button key=${k} onClick=${()=>setAl(k)} class="py-1" style=${{fontWeight:al===k?700:400,borderBottom:al===k?'4px solid var(--ink)':'4px solid transparent'}}>${v.label}</button>`)}</div>`}
  <h1 class="text-4xl font-bold">${mode==='in'?t.login:t.create}</h1>
  <p class="mb-6 mt-1">${sen?'Senior':'Caretaker'}</p>
  <div class="grid gap-4">
   <label class="fld">${t.name}<input value=${f.name} onInput=${fl('name')} autocomplete="off"/></label>
   ${mode==='up'&&!sen&&html`<label class="fld">Your phone number<input type="tel" value=${f.phone} onInput=${fl('phone')} placeholder="+91 …"/></label>`}
   <label class="fld">${sen?t.pin:'Password'}<input type="password" inputmode=${sen?'numeric':'text'} maxlength=${sen?4:40} value=${f.pin} onInput=${fl('pin')}/></label>
   ${mode==='up'&&sen&&html`<label class="fld">${t.code}<input value=${f.code} onInput=${fl('code')} autocapitalize="characters" autocomplete="off"/></label>`}
   ${err&&html`<p class="font-bold" role="alert" style=${{borderLeft:'6px solid var(--ink)',paddingLeft:'.7rem'}}>${err}</p>`}
   <button class=${'btn '+(sen?'s':'')+' text-xl'} onClick=${go}>${mode==='in'?t.login:t.create}</button>
   <button class="font-bold underline" onClick=${()=>{setMode(mode==='in'?'up':'in');setErr('')}}>${mode==='in'?t.create:t.login}</button>
  </div></main>`;
}
