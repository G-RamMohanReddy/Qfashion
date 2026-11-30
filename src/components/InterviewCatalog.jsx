import { useEffect, useMemo, useRef, useState } from 'react';
import { categories, conceptProducts } from '../data/interview-concepts.js';
import './InterviewCatalog.css';
const money = value => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(value);

function ProductArt({ product, angle = false }) {
 const { kind, hex } = product;
 const metallic = ['Ink','Slate','Bone'].includes(product.colour) ? '#9ea5ad' : '#c0a36c';
 let art;
 if (kind === 'chain') art = <g fill="none" stroke={metallic} strokeWidth="11">{Array.from({length:15},(_,i) => { const a = Math.PI * i / 14; return <ellipse key={i} cx={200+94*Math.cos(a)} cy={180+120*Math.sin(a)} rx="18" ry="25" transform={'rotate('+(-90+i*180/14)+' '+(200+94*Math.cos(a))+' '+(180+120*Math.sin(a))+')'}/>;})}<path d="M106 180q0-57 94-57t94 57" strokeWidth="6"/><path d="M189 300l11 28 11-28" strokeWidth="7"/></g>;
 else if (kind === 'bracelet') art = <g>{Array.from({length:17},(_,i)=>{ const a=i*Math.PI*2/17; return <circle key={i} cx={200+89*Math.cos(a)} cy={244+81*Math.sin(a)} r="15" fill={i%4===0?metallic:hex} stroke="#fff" strokeOpacity=".5" strokeWidth="2"/>;})}<rect x="184" y="153" width="32" height="19" rx="5" fill={metallic}/></g>;
 else if (kind === 'sneaker') art = <g stroke="#25302b" strokeOpacity=".25" strokeWidth="2"><path d="M65 283l32-80 71 20 46-54 27 65 70 31q31 12 24 48H67z" fill={hex}/><path d="M65 300q120 20 272-5v27q-132 23-274 0z" fill="#e4dfd4"/><path d="M99 210l45 42 56 10 25-46M249 240l-30 54M89 277l58 20" fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="12"/><path d="M162 228l42 7m-48 7l42 7m-47 7l40 7" stroke="#edeae2" strokeWidth="6"/><path d="M84 326h230" strokeWidth="3"/></g>;
 else if (kind === 'cap') art=<g stroke="#223329" strokeOpacity=".3" strokeWidth="2"><path d="M91 265q-3-126 109-126t109 126z" fill={hex}/><path d="M108 259q115-10 209 15 44 16 5 39-82 25-183-16l-50-25z" fill={hex}/><path d="M200 141q-24 52-20 115m20-115q55 37 63 117" fill="none"/><text x="200" y="227" textAnchor="middle" fill="#f2ede2" fontSize="25" fontWeight="700">Q / 01</text></g>;
 else if (kind === 'bag') art=<g><path d="M133 222q-20-131 42-142t72 131" fill="none" stroke={hex} strokeWidth="17"/><rect x="112" y="202" width="179" height="148" rx="26" fill={hex}/><path d="M127 240h150M141 263h113" stroke="#f5eee0" strokeOpacity=".5" strokeWidth="3"/><rect x="149" y="279" width="104" height="43" rx="7" fill="#ffffff" fillOpacity=".11"/><text x="200" y="306" textAnchor="middle" fill="#f4efe3" fontSize="13" letterSpacing="3">Q STUDIO</text></g>;
 else if (['cargo','denim','shorts'].includes(kind)) art=<g stroke="#23332d" strokeOpacity=".35" strokeWidth="2"><path d={kind==='shorts'?'M124 115h151l18 206-87 0-7-107-10 107H99z':'M124 91h151l18 309h-88l-6-203-10 203H99z'} fill={hex}/><path d="M128 118h143m-73-26v73m-67-27l29 16m107-16l-29 16" fill="none" stroke="#eee7d8" strokeOpacity=".5"/>{kind!=='denim'&&<><rect x="111" y="207" width="57" height="56" rx="4" fill="#000" fillOpacity=".07"/><rect x="230" y="207" width="57" height="56" rx="4" fill="#000" fillOpacity=".07"/><path d="M112 219h55m64 0h55" stroke="#fff" strokeOpacity=".4"/></>}<circle cx="204" cy="110" r="4" fill="#d3cab9"/></g>;
 else {
  const long = ['hoodie','sweatshirt','jacket','longsleeve'].includes(kind);
  const vest = kind==='vest';
  art=<g stroke="#24342d" strokeOpacity=".27" strokeWidth="2">
   {kind==='hoodie'&&<path d="M144 148q-12-92 55-95t57 95" fill={hex}/>}
   <path d={vest?'M147 124q52 31 105 0l21 55-7 191H130l-6-191z':long?'M144 123l-51 33-42 190 56 15 31-133-7 142h137l-7-142 31 133 56-15-42-190-51-33q-55 34-110 0z':'M144 123l-57 32-39 80 59 28 29-51-5 158h137l-7-158 29 51 59-28-40-80-55-32q-54 34-110 0z'} fill={hex}/>
   <path d="M148 126q49 47 101 0" fill="none" stroke="#f5f0e3" strokeOpacity=".7" strokeWidth="9"/>
   {kind==='jacket'&&<><path d="M199 151v217" stroke="#e5ddcb" strokeWidth="6"/><text x="160" y="222" fontSize="39" fill="#eee6d6" fontWeight="800">Q</text></>}
   {kind==='shirt'&&<><path d="M200 150v220" stroke="#eee8db" strokeOpacity=".5"/><path d="M148 126l29 53 23-29 22 29 30-53" fill="#000" fillOpacity=".09"/>{[192,224,256,288,320].map(y=><circle key={y} cx="200" cy={y} r="3" fill="#f6f1e8"/>)}</>}
   {kind==='hoodie'&&<><path d="M162 293h76l16 45H146z" fill="#000" fillOpacity=".08"/><path d="M181 149v71m38-71v71" stroke="#eee5d4" strokeWidth="3"/></>}
   {!['shirt','jacket'].includes(kind)&&<><text x="200" y={kind==='hoodie'?245:215} textAnchor="middle" fill="#f6f0e2" fontSize={kind==='jersey'||vest?'45':'16'} fontWeight="800" letterSpacing="2">{kind==='jersey'||vest?'01':angle?'Q / STUDIO':'AFTER HOURS'}</text><path d="M170 238h60" stroke="#f5f0e2" strokeWidth="2" strokeOpacity=".6"/></>}
   <path d="M136 357h126" stroke="#fff" strokeOpacity=".18" strokeWidth="3"/>
  </g>;
 }
 return <svg role="img" aria-label={product.name+' concept illustration'+(angle?' alternate view':'')} viewBox="0 0 400 480"><ellipse cx="200" cy="418" rx="106" ry="12" fill="#16241c" fillOpacity=".06"/><g transform={angle?'translate(26 0) skewX(-6)':''}>{art}</g></svg>;
}

export default function InterviewCatalog() {
 const [category,setCategory] = useState('All');
 const [search,setSearch] = useState('');
 const [sort,setSort] = useState('edit');
 const [selected,setSelected] = useState(null);
 const [size,setSize] = useState('');
 const [angle,setAngle] = useState(false);
 const [saved,setSaved] = useState([]);
 const [savedOnly,setSavedOnly] = useState(false);
 const [notice,setNotice] = useState('');
 const dialog=useRef(null);
 const opener=useRef(null);
 const list=useMemo(()=>{
  let result=conceptProducts.filter(p=>(category==='All'||p.category===category)&&(!savedOnly||saved.includes(p.id))&&(p.name+' '+p.category).toLowerCase().includes(search.toLowerCase().trim()));
  if(sort==='low') result=[...result].sort((a,b)=>a.price-b.price);
  if(sort==='high') result=[...result].sort((a,b)=>b.price-a.price);
  return result;
 },[category,search,sort,saved,savedOnly]);
 useEffect(()=>{
  if(!selected)return;
  const bodyOverflow=document.body.style.overflow;
  document.body.style.overflow='hidden';
  dialog.current?.focus();
  const onKey=e=>{
   if(e.key==='Escape')setSelected(null);
   if(e.key==='Tab'){
    const nodes=dialog.current?.querySelectorAll('button,select,[href],[tabindex="0"]');
    if(!nodes?.length)return;
    const first=nodes[0],last=nodes[nodes.length-1];
    if(e.shiftKey&&(document.activeElement===first||document.activeElement===dialog.current)){e.preventDefault();last.focus();}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
   }
  };
  window.addEventListener('keydown',onKey);
  return()=>{document.body.style.overflow=bodyOverflow;window.removeEventListener('keydown',onKey);opener.current?.focus();};
 },[selected]);
 useEffect(()=>{if(!notice)return;const t=setTimeout(()=>setNotice(''),2500);return()=>clearTimeout(t);},[notice]);
 const toggle=p=>{setSaved(v=>v.includes(p.id)?v.filter(id=>id!==p.id):[...v,p.id]);};
 const open=(p,event)=>{opener.current=event.currentTarget;setSelected(p);setSize(p.sizes[0]);setAngle(false);};
 const reset=()=>{setCategory('All');setSearch('');setSavedOnly(false);};
 return <div className="qdemo">
  <a className="qd-skip" href="#qd-collection">Skip to collection</a>
  <div className="qd-strip">Q FASHION · PRELAUNCH COLLECTION <span>Concept assortment · ordering unavailable</span></div>
  <header className="qd-header"><a className="qd-logo" href="#top">q<span>.</span>fashion</a><nav aria-label="Collection navigation"><a href="#qd-collection">The collection</a><a href="#qd-how">Our approach</a></nav><button className="qd-saved" onClick={()=>{setSavedOnly(v=>!v);document.getElementById('qd-collection')?.scrollIntoView();}} aria-pressed={savedOnly}>♡ Saved <b>{saved.length}</b></button></header>
  <main id="top">
   <section className="qd-hero"><div><p className="qd-eyebrow">THE GUWAHATI STATE OF MIND</p><h1>Less ordinary.<br/>More <em>you.</em></h1><p className="qd-intro">Street silhouettes. Everyday accessories.<br/>A new direction for your local fashion story.</p><a className="qd-primary" href="#qd-collection">Explore the edit ↗</a><p className="qd-caption">160 concept listings · 16 categories · illustrated designs</p></div><figure><img src="/qfashion-streetwear-hero.jpg" alt="AI-generated styling inspiration with oversized tees and caps"/><figcaption>Styling inspiration · AI-generated</figcaption></figure></section>
   <div className="qd-marquee"><span>OVERSIZED ENERGY</span><span>✳</span><span>EVERYDAY DETAILS</span><span>✳</span><span>YOUR NEXT SILHOUETTE</span></div>
   <section className="qd-collection" id="qd-collection" aria-labelledby="qd-title"><div className="qd-section-head"><div><p className="qd-eyebrow">CURATED / COLLECTION PREVIEW</p><h2 id="qd-title">Find your next favourite.</h2></div><p>Express yourself, head to toe.</p></div>
    <div className="qd-tools"><label className="qd-search"><span>Search the collection</span><input type="search" placeholder="Try cargo, chain, cobalt…" value={search} onChange={e=>setSearch(e.target.value)}/></label><label className="qd-sort"><span>Sort by</span><select value={sort} onChange={e=>setSort(e.target.value)}><option value="edit">The Q edit</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label></div>
    <div className="qd-categories" aria-label="Filter by category">{['All',...categories].map(c=><button key={c} aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</button>)}</div>
    <div className="qd-results"><p role="status">{list.length} concept {list.length===1?'listing':'listings'}{savedOnly?' · saved selection':''}</p>{(category!=='All'||search||savedOnly)&&<button onClick={reset}>Clear filters ×</button>}<small>Indicative prices · no verified stock</small></div>
    <div className="qd-grid">{list.map(p=><article className="qd-card" key={p.id}><div className="qd-image"><button className="qd-product-open" onClick={e=>open(p,e)} aria-label={'View '+p.name}><ProductArt product={p}/></button><button className="qd-heart" onClick={()=>toggle(p)} aria-label={(saved.includes(p.id)?'Unsave ':'Save ')+p.name} aria-pressed={saved.includes(p.id)}>{saved.includes(p.id)?'♥':'♡'}</button><span className="qd-type">{p.category}</span></div><div className="qd-card-body"><div className="qd-colour"><i style={{background:p.hex}}/>{p.colour}<span>{p.sizes.length===1?'One size':p.sizes[0]+' – '+p.sizes.at(-1)}</span></div><h3><button onClick={e=>open(p,e)}>{p.name}</button></h3><p>{p.description}</p><strong>{money(p.price)}</strong><small>Concept price</small></div></article>)}</div>
    {!list.length&&<div className="qd-empty"><h3>No matches in this edit.</h3><p>Try a different category or search.</p><button className="qd-primary" onClick={reset}>Explore everything</button></div>}
   </section>
   <section className="qd-how" id="qd-how"><p className="qd-eyebrow">A LOCAL IDEA, THOUGHT THROUGH.</p><h2>From discovery<br/>to your everyday.</h2><div><article><b>01 / DISCOVER</b><h3>Start with your style.</h3><p>Explore colour, silhouette and category. Save the pieces you want to revisit.</p></article><article><b>02 / VERIFY</b><h3>Details before decisions.</h3><p>This concept assortment demonstrates discovery. Retailer availability, materials and sizing need confirmation before a listing can be sold.</p></article><article><b>03 / DELIVER</b><h3>A clear local journey.</h3><p>The live ordering flow uses a delivery address, serviceability check and a confirmed total. No payments or orders are taken in this preview.</p></article></div></section>
  </main>
  <footer className="qd-footer"><a className="qd-logo" href="#top">q<span>.</span>fashion</a><p>Concept catalogue · original unbranded designs · illustrative imagery</p><a href="mailto:qfashion.shop1@gmail.com">Talk to Q Fashion ↗</a></footer>
  {notice&&<div className="qd-toast" role="status">{notice}</div>}
  {selected&&<div className="qd-backdrop" onClick={e=>{if(e.target===e.currentTarget)setSelected(null);}}><section role="dialog" aria-modal="true" aria-labelledby="qd-product-title" className="qd-dialog" tabIndex={-1} ref={dialog}><button className="qd-close" aria-label="Close product details" onClick={()=>setSelected(null)}>×</button><div className="qd-detail-art"><ProductArt product={selected} angle={angle}/><div className="qd-angle"><button aria-pressed={!angle} onClick={()=>setAngle(false)}>Front illustration</button><button aria-pressed={angle} onClick={()=>setAngle(true)}>Alternate illustration</button></div></div><div className="qd-detail-copy"><p className="qd-eyebrow">{selected.category} / {selected.id}</p><h2 id="qd-product-title">{selected.name}</h2><p>{selected.description}</p><strong className="qd-detail-price">{money(selected.price)}</strong><p className="qd-muted">Indicative concept price</p><label className="qd-size">Explore a size<select value={size} onChange={e=>setSize(e.target.value)}>{selected.sizes.map(s=><option key={s}>{s}</option>)}</select></label><button className="qd-primary" onClick={()=>{toggle(selected);setNotice(saved.includes(selected.id)?'Removed from saved':'Saved to your collection');}}>{saved.includes(selected.id)?'♥ Saved':'♡ Save this design'}</button><div className="qd-detail-note"><b>Prelaunch concept</b><p>Illustration only. This design has no verified retailer, stock quantity or delivery commitment. Checkout is unavailable.</p></div><details><summary>Size information</summary><p>These selectors demonstrate the size journey. Garment measurements and fit must be verified with a retailer before sale.</p></details></div></section></div>}
 </div>;
}
