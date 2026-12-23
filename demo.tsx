/**
 * AI-assisted sample applications for a portfolio review.
 * Synthetic data only. Not employer work or a claim of personal authorship.
 * Compile with React 19 + React DOM and esbuild (or adapt in a React project).
 */
import React, {useEffect, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
type Position = {symbol:string; name:string; sector:string; amount:number; change:number};
const positions:Position[]=[
 {symbol:'NRTH',name:'Northstar Energy',sector:'Energy',amount:28500,change:3.4},
 {symbol:'CTRA',name:'Citra Software',sector:'Technology',amount:36800,change:2.1},
 {symbol:'BLOM',name:'Bloom Health',sector:'Healthcare',amount:19750,change:-1.2},
 {symbol:'ATLS',name:'Atlas Grid',sector:'Energy',amount:12600,change:-0.8},
 {symbol:'LUMN',name:'Lumen Systems',sector:'Technology',amount:24320,change:4.6},
 {symbol:'VIVA',name:'Viva Care',sector:'Healthcare',amount:17240,change:1.3},
];
const usd=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
const signed=(n:number)=> (n>0?'+':'')+n.toFixed(1)+'%';
type SortKey='symbol'|'amount'|'change';
function MarketDashboard(){
 const [query,setQuery]=useState(''); const [sector,setSector]=useState('All');
 const [sort,setSort]=useState<{key:SortKey;asc:boolean}>({key:'amount',asc:false});
 const matches=positions.filter(p=>(sector==='All'||p.sector===sector)&&(p.symbol+' '+p.name).toLowerCase().includes(query.toLowerCase()));
 const rows=[...matches].sort((a,b)=>{const x=a[sort.key],y=b[sort.key];const d=typeof x==='number'&&typeof y==='number'?x-y:String(x).localeCompare(String(y));return sort.asc?d:-d});
 const value=rows.reduce((s,p)=>s+p.amount,0);
 const avg=rows.length?rows.reduce((s,p)=>s+p.change,0)/rows.length:0;
 const changeSort=(key:SortKey)=>setSort(s=>({key,asc:s.key===key?!s.asc:true}));
 const head=(key:SortKey,label:string)=><th scope="col" aria-sort={key===sort.key?sort.asc?'ascending':'descending':'none'}><button onClick={()=>changeSort(key)}>{label}{key===sort.key?(sort.asc?' ↑':' ↓'):''}</button></th>;
 return <div className="demo-content"><div className="demo-title"><div><h3>Portfolio explorer</h3><p>Filter positions and sort the data table; key figures update with your selection.</p></div><span className="demo-label">Fictional data</span></div>
 <div className="demo-kpis" aria-live="polite"><div className="kpi"><span>Filtered market value</span><strong>{usd.format(value)}</strong></div><div className="kpi"><span>Positions shown</span><strong>{rows.length}</strong></div><div className="kpi"><span>Avg. daily change</span><strong className={avg>=0?'gain':'loss'}>{signed(avg)}</strong></div></div>
 <div className="filters"><div className="field"><label htmlFor="find">Search positions</label><input id="find" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Ticker or company name"/></div><div className="field"><label htmlFor="sector">Sector</label><select id="sector" value={sector} onChange={e=>setSector(e.target.value)}>{['All','Technology','Energy','Healthcare'].map(s=><option key={s}>{s}</option>)}</select></div></div>
 <div className="demo-table-wrap" tabIndex={0} aria-label="Position table, horizontally scrollable"><table className="demo-table"><thead><tr>{head('symbol','Ticker')}<th scope="col">Company</th><th scope="col">Sector</th>{head('amount','Market value')}{head('change','Daily change')}</tr></thead><tbody>{rows.map(p=><tr key={p.symbol}><td><strong>{p.symbol}</strong></td><td>{p.name}</td><td>{p.sector}</td><td>{usd.format(p.amount)}</td><td className={p.change>=0?'gain':'loss'}>{signed(p.change)}</td></tr>)}{!rows.length&&<tr><td colSpan={5}>No matches. Try another search or sector.</td></tr>}</tbody></table></div><p className="demo-caption" role="status">{rows.length} sample positions shown · Values are illustrative, not market data.</p></div>
}
function ServiceWizard(){
 const [step,setStep]=useState(0); const [name,setName]=useState(''); const [email,setEmail]=useState(''); const [service,setService]=useState('Account update'); const [errors,setErrors]=useState<{name?:string;email?:string}>({});const [done,setDone]=useState(false);
 const heading=useRef<HTMLHeadingElement>(null); const nameRef=useRef<HTMLInputElement>(null); const emailRef=useRef<HTMLInputElement>(null);
 const prev=useRef(step);useEffect(()=>{if(prev.current!==step){heading.current?.focus();prev.current=step}},[step]);
 const reset=()=>{setStep(0);setName('');setEmail('');setService('Account update');setErrors({});setDone(false)};
 function next(e:React.FormEvent){e.preventDefault(); if(step===0){const nextErrors:{name?:string;email?:string}={}; if(!name.trim())nextErrors.name='Enter a sample name.'; if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))nextErrors.email='Enter an example email address.';setErrors(nextErrors);if(Object.keys(nextErrors).length){if(nextErrors.name)nameRef.current?.focus();else emailRef.current?.focus();return}} if(step<2)setStep(s=>s+1);else{setDone(true);setStep(3)}}
 return <div className="demo-content"><div className="demo-title"><div><h3>Service request</h3><p>A keyboard-friendly, multi-step form with inline validation and a review screen.</p></div><span className="demo-label">No data sent</span></div>
 <ol className="wizard-progress" aria-label="Form progress">{['Details','Service','Review'].map((s,i)=><li key={s} aria-current={step===i?'step':undefined}><b>{i+1}</b>{s}</li>)}</ol>
 {done?<div className="wizard-done"><h3 ref={heading} tabIndex={-1}>Sample request complete</h3><p role="status">Success! No information was transmitted or stored.</p><button className="primary" onClick={reset}>Start again</button></div>:<form onSubmit={next} noValidate className="wizard-form"><h3 ref={heading} tabIndex={-1}>{['Your sample details','Choose a service','Review sample request'][step]}</h3>
 {step===0&&<><p>Use fictional details for this demonstration.</p><div className="field"><label htmlFor="sample-name">Sample name (required)</label><input ref={nameRef} id="sample-name" value={name} onChange={e=>setName(e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name?'name-error':undefined} autoComplete="off" required/>{errors.name&&<span id="name-error" className="error" role="alert">{errors.name}</span>}</div><div className="field"><label htmlFor="sample-email">Sample email (required)</label><input ref={emailRef} id="sample-email" type="email" value={email} onChange={e=>setEmail(e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email?'email-error':undefined} autoComplete="off" required placeholder="demo@example.com"/>{errors.email&&<span id="email-error" className="error" role="alert">{errors.email}</span>}</div></>}
 {step===1&&<div className="field"><label htmlFor="sample-service">Service type</label><select id="sample-service" value={service} onChange={e=>setService(e.target.value)}>{['Account update','Payment inquiry','Document request'].map(s=><option key={s}>{s}</option>)}</select></div>}
 {step===2&&<dl><dt>Sample name</dt><dd>{name}</dd><dt>Sample email</dt><dd>{email}</dd><dt>Requested service</dt><dd>{service}</dd></dl>}
 <div className="wizard-buttons">{step>0&&<button className="secondary" type="button" onClick={()=>setStep(s=>s-1)}>Back</button>}<button className="primary" type="submit">{step===2?'Complete sample':'Continue'}</button></div></form>}</div>
}
function App(){const [tab,setTab]=useState(0);const tabs=useRef<(HTMLButtonElement|null)[]>([]);
 return <div className="demo-shell"><div className="demo-tabs" role="tablist" aria-label="Interactive samples">{['Market dashboard','Accessible form'].map((label,i)=><button key={label} ref={el=>{tabs.current[i]=el}} role="tab" type="button" id={'demo-tab-'+i} aria-controls={'demo-panel-'+i} aria-selected={tab===i} tabIndex={tab===i?0:-1} onClick={()=>setTab(i)} onKeyDown={e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();let next=e.key==='Home'?0:e.key==='End'?1:1-i;setTab(next);tabs.current[next]?.focus()}}}>{label}</button>)}</div><div id="demo-panel-0" role="tabpanel" aria-labelledby="demo-tab-0" hidden={tab!==0}><MarketDashboard/></div><div id="demo-panel-1" role="tabpanel" aria-labelledby="demo-tab-1" hidden={tab!==1}><ServiceWizard/></div></div>
}
const el=document.getElementById('demo-root'); if(el)createRoot(el).render(<App/>);
