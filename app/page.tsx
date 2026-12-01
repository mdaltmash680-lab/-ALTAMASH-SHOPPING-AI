"use client";
import { useEffect, useMemo, useState } from "react";
import { Heart, Search, ShieldCheck, TrendingDown, Bell, ArrowUpRight, Sparkles } from "lucide-react";
import { categories, products, type Product } from "@/lib/products";

const money=(n:number)=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(n);
function History({values}:{values:number[]}) {
  const max=Math.max(...values), min=Math.min(...values), range=max-min||1;
  const pts=values.map((v,i)=>`${(i/(values.length-1))*100},${38-((v-min)/range)*30}`).join(" ");
  return <svg viewBox="0 0 100 42" role="img" aria-label="Illustrative sample price history chart" className="history-chart"><polyline points={pts} fill="none" stroke="#176b4d" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>{values.map((v,i)=><circle key={i} cx={(i/(values.length-1))*100} cy={38-((v-min)/range)*30} r="1.8" fill="#176b4d"/>)}</svg>;
}
function ProductCard({product,onCompare,saved,onSave}:{product:Product;onCompare:(p:Product)=>void;saved:boolean;onSave:(id:string)=>void}) {
  const discount=Math.round((1-product.samplePrice/product.sampleMrp)*100);
  const lowest=[...product.offers].sort((a,b)=>a.price-b.price)[0];
  return <article className="product-card">
    <div className="product-art"><span className="product-emoji">{product.image}</span>{product.tag&&<span className="product-tag">{product.tag}</span>}<button className={`save-button ${saved?"saved":""}`} onClick={()=>onSave(product.id)} aria-label={saved?"Remove from watchlist":"Save to watchlist"}><Heart size={17} fill={saved?"currentColor":"none"}/></button></div>
    <div className="product-info"><div className="category-label">{product.category}</div><h3>{product.name}</h3><div className="rating">★ {product.rating.toFixed(1)} <span>({product.reviewCount.toLocaleString("en-IN")} sample ratings)</span></div>
      <div className="price-row"><span className="price">{money(product.samplePrice)}</span><span className="mrp">{money(product.sampleMrp)}</span><span className="discount">{discount}% off*</span></div>
      <div className="offer-line"><span>Lowest sample offer</span><strong>{money(lowest.price)} · {lowest.merchant}</strong></div>
      <button className="compare-button" onClick={()=>onCompare(product)}>Compare {product.offers.length} stores <ArrowUpRight size={14}/></button>
    </div>
  </article>;
}
export default function Home(){
  const [query,setQuery]=useState(""); const [category,setCategory]=useState("All"); const [sort,setSort]=useState("recommended");
  const [saved,setSaved]=useState<string[]>([]); const [selected,setSelected]=useState<Product|null>(null); const [watchOnly,setWatchOnly]=useState(false);\n  useEffect(()=>{ try { const raw=window.localStorage.getItem("altamash-shopping-watchlist"); if(raw){ const parsed:unknown=JSON.parse(raw); if(Array.isArray(parsed)) setSaved(parsed.filter((x):x is string=>typeof x==="string")); } } catch { /* Ignore malformed or unavailable browser storage. */ } },[]);\n  useEffect(()=>{ try { window.localStorage.setItem("altamash-shopping-watchlist",JSON.stringify(saved)); } catch { /* Watchlist remains usable for this session if storage is blocked. */ } },[saved]);
  const filtered=useMemo(()=>products.filter(p=>(category==="All"||p.category===category)&&(!watchOnly||saved.includes(p.id))&&(p.name.toLowerCase().includes(query.toLowerCase())||p.category.toLowerCase().includes(query.toLowerCase()))).sort((a,b)=>sort==="price"?Math.min(...a.offers.map(o=>o.price))-Math.min(...b.offers.map(o=>o.price)):sort==="discount"?(b.sampleMrp-b.samplePrice)/b.sampleMrp-(a.sampleMrp-a.samplePrice)/a.sampleMrp:0),[query,category,sort,watchOnly,saved]);
  const toggleSave=(id:string)=>setSaved(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id]);
  return <main><header className="container topbar"><a className="brand" href="#"><span className="brand-mark">A</span><span>ALTAMASH <b>SHOPPING AI</b></span></a><nav className="nav-links"><a href="#products">Explore</a><a href="#how">How it works</a><button className="nav-watch" onClick={()=>{setWatchOnly(v=>!v);document.getElementById("products")?.scrollIntoView({behavior:"smooth"});}}><Heart size={15}/> Watchlist ({saved.length})</button></nav></header>
    <section className="container hero"><div className="hero-content"><span className="eyebrow"><Sparkles size={13}/> SMARTER SHOPPING STARTS HERE</span><h1>Find the right deal.<br/><em>Not just a low price.</em></h1><p>Explore products, compare sample offers across stores and keep an eye on prices — all in one place.</p>
      <div className="search-wrap"><Search size={19} color="#738078"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search headphones, shoes, smart watches..." aria-label="Search products"/><button className="search-button" onClick={()=>document.getElementById("products")?.scrollIntoView({behavior:"smooth"})}>Search</button></div>
      <div className="stats"><div><strong>5 stores</strong>Sample merchant coverage</div><div><strong>Price insights</strong>Illustrative history</div><div><strong>Free to explore</strong>No account required</div></div></div><div className="hero-orbit">₹</div></section>
    <div className="container"><div className="demo-note"><ShieldCheck size={17}/><span><b>Demo mode:</b> Prices, ratings, discounts and history are sample data, not live retailer offers. Verify prices on the store before buying.</span></div>
      <section id="products"><div className="section-head"><div><h2>{watchOnly?"Your watchlist":"Explore products"}</h2><p>Compare sample offers from popular shopping stores</p></div><span className="result-count">{filtered.length} products</span></div>
        <div className="filters">{categories.map(c=><button key={c} className={`chip ${category===c?"active":""}`} onClick={()=>{setCategory(c);setWatchOnly(false);}}>{c}</button>)}<select className="sort-select" value={sort} onChange={e=>setSort(e.target.value)} aria-label="Sort products"><option value="recommended">Recommended</option><option value="price">Lowest sample price</option><option value="discount">Highest sample discount</option></select></div>
        <div className="product-grid">{filtered.length?filtered.map(p=><ProductCard key={p.id} product={p} onCompare={setSelected} saved={saved.includes(p.id)} onSave={toggleSave}/>):<div className="empty-state">No products found. Try another search or category.</div>}</div>
      </section>
      <section id="how" className="feature-strip"><div className="feature"><span className="feature-icon"><Search size={19}/></span><h3>Discover products</h3><p>Search and browse a curated sample catalogue across everyday categories.</p></div><div className="feature"><span className="feature-icon"><TrendingDown size={19}/></span><h3>Compare offers</h3><p>See sample merchant prices side by side before you decide where to shop.</p></div><div className="feature"><span className="feature-icon"><Bell size={19}/></span><h3>Save for later</h3><p>Keep products in a watchlist stored locally in this browser.</p></div></section>
      <footer className="footer"><span>© 2026 ALTAMASH SHOPPING AI · MVP</span><span>*All pricing and discount figures are illustrative demo data.</span></footer>
    </div>
    {selected&&<div className="modal-backdrop" onClick={()=>setSelected(null)}><section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={e=>e.stopPropagation()}><div className="modal-head"><div><div className="category-label">SAMPLE PRICE COMPARISON</div><h3 id="modal-title">{selected.name}</h3></div><button className="close-button" onClick={()=>setSelected(null)} aria-label="Close comparison">×</button></div><div className="modal-demo">These are illustrative sample prices, not verified live offers.</div><div className="history-title">Illustrative price history <span>Past sample points</span></div><History values={selected.history}/><div className="offer-list">{[...selected.offers].sort((a,b)=>a.price-b.price).map((o,i)=><div className="offer-row" key={o.merchant}><div><b>{o.merchant}</b><small>{i===0?"Lowest sample price":"Sample offer"}</small></div><strong>{money(o.price)}</strong><a href={o.url} target="_blank" rel="noreferrer">Visit store ↗</a></div>)}</div><button className="modal-done" onClick={()=>setSelected(null)}>Done</button></section></div>}
  </main>;
}
