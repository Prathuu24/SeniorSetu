<<<<<<< HEAD
/* Shared pieces: icons, logo, chips, alert list, status words */
const P={arrow:'M9 5l7 7-7 7',back:'M15 5l-7 7 7 7',speaker:'M4 9v6h4l5 4V5L8 9H4zM16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12',check:'M4 12.5l5 5L20 6.5',alert:'M12 3l10 18H2L12 3zM12 10v5M12 18v.5',plus:'M12 5v14M5 12h14',trash:'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13',phone:'M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z',mic:'M12 3a3 3 0 00-3 3v6a3 3 0 006 0V6a3 3 0 00-3-3zM6 11a6 6 0 0012 0M12 17v4'};
const Icon=({n,s=24})=>html`<svg viewBox="0 0 24 24" width=${s} height=${s} fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d=${P[n]}/></svg>`;
const Mark=()=>html`<svg viewBox="0 0 40 20" width="40" height="20" aria-hidden="true"><path d="M2 18C8 2 32 2 38 18M2 18h36M12 18v-8M20 18V5M28 18v-8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`;
const Brand=()=>html`<div class="t-l b flex items-center gap-2"><${Mark}/>SeniorSetu</div>`;
const Chip=({k,children})=>html`<span class=${'chip '+(k||'')}>${children}</span>`;

const BK=['Requested','Accepted','Completed','Declined'],PAYL=['Payment due','Payment sent','Paid'];
const bIdx=b=>({requested:0,accepted:1,done:2,declined:3}[b.status]);
const pIdx=b=>({unpaid:0,claimed:1,paid:2}[b.pay]);
const BKC=['','g','f','d'],PAYC=['','g','f'];

const AlertList=({items,n})=>items.length===0
 ?html`<p>No alerts yet. One is made when a senior presses Emergency, skips a dose, does not answer a reminder, or books a volunteer.</p>`
 :html`<ul>${items.slice(0,n).map(x=>html`<li key=${x.id} class="mb-2 rounded-md p-3" style=${{background:'var(--gray)'}}><b>${x.at}</b> ${x.type==='emergency'?html`<${Chip} k="f">EMERGENCY<//> `:null}${x.text}</li>`)}</ul>`;
=======
/* Shared icons and logo */
const P={arrow:'M9 5l7 7-7 7',back:'M15 5l-7 7 7 7',speaker:'M4 9v6h4l5 4V5L8 9H4zM16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12',check:'M4 12.5l5 5L20 6.5',alert:'M12 3l10 18H2L12 3zM12 10v5M12 18v.5',plus:'M12 5v14M5 12h14',trash:'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13',phone:'M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z',mic:'M12 3a3 3 0 00-3 3v6a3 3 0 006 0V6a3 3 0 00-3-3zM6 11a6 6 0 0012 0M12 17v4'};
const Icon=({n,s=24})=>html`<svg viewBox="0 0 24 24" width=${s} height=${s} fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d=${P[n]}/></svg>`;
const Mark=()=>html`<svg viewBox="0 0 40 20" width="40" height="20" aria-hidden="true"><path d="M2 18C8 2 32 2 38 18M2 18h36M12 18v-8M20 18V5M28 18v-8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`;
const Brand=()=>html`<div class="flex items-center gap-2 text-xl font-bold"><${Mark}/>SeniorSetu</div>`;
>>>>>>> 3f7c35ce380d8430865ca5aba983ffdb2070f0d4
