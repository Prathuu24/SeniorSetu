/* Small date, time and text helpers */
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const nowStr=()=>new Date().toLocaleTimeString([], {hour:'numeric',minute:'2-digit'});
const dk=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const tmin=t=>{const [a,b]=t.split(':').map(Number);return a*60+b};
const mins=d=>d.getHours()*60+d.getMinutes();
const parts=t=>{const [H,M]=t.split(':').map(Number);return {hm:`${(H%12)||12}:${String(M).padStart(2,'0')}`,ap:H<12?'AM':'PM'}};
const fmt=t=>{const p=parts(t);return `${p.hm} ${p.ap}`};
const txt=(m,l)=>m.l[l]||m.l.en||Object.values(m.l)[0]||{n:'',d:''};
const logOf=(db,sid,k)=>(db.log[sid]||{})[k]||{};
