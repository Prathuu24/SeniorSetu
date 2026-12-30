<<<<<<< HEAD
/* Data layer: saving, loading, dose status, alerts, trusted volunteers.
   To move to Firebase, replace load/save and the set() calls in App.js. */
const KEY='seniorsetu.v2',EMPTY={users:[],meds:[],log:{},bookings:[],alerts:[],sess:null};
=======
/* Data layer: saving, loading and dose/alert logic. To move to Firebase, replace load/save and the set() calls in App.js */
const KEY='seniorsetu.v1',EMPTY={users:[],meds:[],log:{},reqs:[],alerts:[],sess:null};
>>>>>>> 3f7c35ce380d8430865ca5aba983ffdb2070f0d4
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||EMPTY}catch(e){return EMPTY}};
const save=s=>{try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}};
const setLog=(db,sid,k,mid,s)=>({...db,log:{...db.log,[sid]:{...(db.log[sid]||{}),[k]:{...logOf(db,sid,k),[mid]:{s}}}}});
const addAlert=(db,a)=>({...db,alerts:[{id:uid(),at:nowStr(),ts:Date.now(),read:false,...a},...db.alerts]});
const stat=(db,sid,m,now)=>{const e=logOf(db,sid,dk(now))[m.id];return e?e.s:(mins(now)>=tmin(m.time)?'due':'upcoming')};
const medsFor=(db,sid,now)=>db.meds.filter(m=>m.sid===sid&&m.start<=dk(now)).sort((a,b)=>a.time.localeCompare(b.time));
const graceOf=(db,sid)=>{const s=db.users.find(u=>u.id===sid),c=s&&db.users.find(u=>u.id===s.cid);return c?c.grace:30};
<<<<<<< HEAD
/* Volunteers a caretaker has approved who currently offer a service */
const trusted=(db,cid,task)=>db.users.filter(u=>u.role==='volunteer'&&(u.approved||[]).includes(cid)&&u.on!==false&&(u.services||{})[task]!=null);
const avgRating=(db,vid)=>{const r=db.bookings.filter(b=>b.vid===vid&&b.rating);return r.length?{v:(r.reduce((a,b)=>a+b.rating,0)/r.length).toFixed(1),n:r.length}:null};
=======
>>>>>>> 3f7c35ce380d8430865ca5aba983ffdb2070f0d4
