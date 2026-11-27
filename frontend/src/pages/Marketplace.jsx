import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal } from 'lucide-react';
import api from '../services/api';
import ListingCard from '../components/ListingCard';
export default function Marketplace() {
  const [params] = useSearchParams(); const [items,setItems]=useState([]); const [q,setQ]=useState(''); const [type,setType]=useState(''); const [loading,setLoading]=useState(true);
  useEffect(()=>{setLoading(true);api.get('/listings',{params:{q,type,category:params.get('category')||''}}).then(r=>setItems(r.data.listings)).catch(()=>setItems([])).finally(()=>setLoading(false));},[q,type,params]);
  return <main className="container page"><div className="page-kicker">THE LOCAL MARKETPLACE</div><h1>Explore Hirgal</h1><p className="page-intro">Find locally made products and skilled services in Dadaab.</p><div className="filter-bar"><label className="search-box"><Search size={18}/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search products, services or skills..."/></label><label className="select-box"><SlidersHorizontal size={17}/><select value={type} onChange={e=>setType(e.target.value)}><option value="">All listings</option><option value="product">Products</option><option value="service">Services</option></select></label></div>{loading?<p>Loading listings...</p>:items.length?<div className="listing-grid">{items.map(x=><ListingCard item={x} key={x._id}/>)}</div>:<div className="empty-state">No listings found yet. Try another search, or check back when sellers have added their listings.</div>}</main>;
}
