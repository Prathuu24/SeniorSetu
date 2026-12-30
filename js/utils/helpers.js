<<<<<<< HEAD
/* Small helpers: ids, dates, times, money, UPI links, family codes */
=======
/* Small date, time and text helpers */
>>>>>>> 3f7c35ce380d8430865ca5aba983ffdb2070f0d4
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const nowStr=()=>new Date().toLocaleTimeString([], {hour:'numeric',minute:'2-digit'});
const dk=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const tmin=t=>{const [a,b]=t.split(':').map(Number);return a*60+b};
const mins=d=>d.getHours()*60+d.getMinutes();
const parts=t=>{const [H,M]=t.split(':').map(Number);return {hm:`${(H%12)||12}:${String(M).padStart(2,'0')}`,ap:H<12?'AM':'PM'}};
const fmt=t=>{const p=parts(t);return `${p.hm} ${p.ap}`};
const txt=(m,l)=>m.l[l]||m.l.en||Object.values(m.l)[0]||{n:'',d:''};
const logOf=(db,sid,k)=>(db.log[sid]||{})[k]||{};
<<<<<<< HEAD
const rs=n=>'₹'+Number(n).toLocaleString('en-IN');
const tn=k=>T.en.tasks[TASKS.indexOf(k)],wn=k=>T.en.times[WHENS.indexOf(k)];
/* No 0, O, 1, I or L, so a code can never be misread */
const CODE_CHARS='ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const makeCode=()=>Array.from({length:6},()=>CODE_CHARS[Math.floor(Math.random()*CODE_CHARS.length)]).join('');
const UPI_OK=/^[\w.\-]{2,}@[A-Za-z]{2,}$/;
/* Opens GPay, PhonePe, Paytm etc. on a phone. Free: no payment gateway needed. */
const upiLink=(v,amt)=>`upi://pay?pa=${v.upi}&pn=${encodeURIComponent(v.name)}&am=${amt}&cu=INR&tn=${encodeURIComponent('SeniorSetu booking')}`;
=======
>>>>>>> 3f7c35ce380d8430865ca5aba983ffdb2070f0d4
