<<<<<<< HEAD
/* App root: session, clock, missed-dose escalation, routing by role */
=======
/* App root: session, clock, missed-dose escalation, role routing */
>>>>>>> 3f7c35ce380d8430865ca5aba983ffdb2070f0d4
function App(){
 const [db,set]=useState(load),[now,setNow]=useState(new Date());
 const me=db.users.find(u=>u.id===db.sess);
 useEffect(()=>{save(db)},[db]);
 useEffect(()=>{const i=setInterval(()=>setNow(new Date()),10000);return()=>clearInterval(i)},[]);
 useEffect(()=>{if(me)document.documentElement.style.fontSize=me.role==='senior'?'22px':'16px'},[me&&me.role]);
<<<<<<< HEAD
 /* Escalate unanswered doses to the caretaker, for every senior, while the app is open */
=======
 /* escalate unanswered doses to the caretaker, for every senior, while the app is open */
>>>>>>> 3f7c35ce380d8430865ca5aba983ffdb2070f0d4
 useEffect(()=>{
  const td=dk(now),nm=mins(now);
  const late=db.meds.filter(m=>m.fresh!==td&&m.start<=td&&!logOf(db,m.sid,td)[m.id]&&nm-tmin(m.time)>=graceOf(db,m.sid));
  if(!late.length)return;
  set(p=>{let q=p;for(const m of late){if(logOf(q,m.sid,td)[m.id])continue;const s=p.users.find(u=>u.id===m.sid);if(!s)continue;
   q=setLog(q,m.sid,td,m.id,'missed');q=addAlert(q,{sid:m.sid,type:'warn',text:`${s.name} has not responded to ${txt(m,'en').n} due at ${fmt(m.time)}.`})}return q});
 },[now,db.meds]);
 if(!me)return html`<${Auth} db=${db} set=${set}/>`;
<<<<<<< HEAD
 if(me.role==='senior')return html`<${Senior} db=${db} set=${set} me=${me} now=${now}/>`;
 if(me.role==='volunteer')return html`<${Vol} db=${db} set=${set} me=${me}/>`;
 return html`<${Care} db=${db} set=${set} me=${me} now=${now}/>`;
=======
 return me.role==='senior'?html`<${Senior} db=${db} set=${set} me=${me} now=${now}/>`:html`<${Care} db=${db} set=${set} me=${me} now=${now}/>`;
>>>>>>> 3f7c35ce380d8430865ca5aba983ffdb2070f0d4
}
ReactDOM.createRoot(document.getElementById('root')).render(html`<${App}/>`);
