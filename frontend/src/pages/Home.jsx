import { Link } from 'react-router-dom';
import { ArrowRight, Shirt, Palette, Sparkles, Camera, House, Scissors } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useEffect, useState } from 'react';
import api from '../services/api';
import ListingCard from '../components/ListingCard';
const categories = [
  ['Fashion & Clothing','Traditional wear, tailoring and custom outfits',Shirt],
  ['Traditional Arts & Crafts','Handmade cultural crafts and ornaments',Palette],
  ['Beauty & Personal Care','Henna, makeup and hairstyling',Sparkles],
  ['Creative & Professional Skills','Photography, design and embroidery',Camera],
  ['Handmade & Home Products','Decor, accessories and household crafts',House],
  ['Tailoring & Other Services','Skilled local services and custom work',Scissors]
];
export default function Home() {
  const { t } = useTranslation(); const [items,setItems] = useState([]);
  useEffect(()=>{ api.get('/listings').then(r=>setItems(r.data.listings.slice(0,4))).catch(()=>{}); },[]);
  return <><section className="hero"><div className="hero-pattern"></div><div className="container hero-content"><div className="eyebrow"><span></span> MADE WITH SKILL. ROOTED IN DADAAB.</div><h1>{t('hero')}</h1><p>{t('sub')}</p><div className="hero-buttons"><Link className="solid-btn large" to="/marketplace">{t('explore')} <ArrowRight size={17}/></Link><Link className="light-btn large" to="/register?role=seller">{t('become')}</Link></div><div className="hero-note">A marketplace for refugee and host-community entrepreneurs</div></div><div className="hero-art"><div className="art-circle"></div><div className="art-card art-one"><span>✳</span><b>Made locally</b><small>Shared with pride</small></div><div className="art-card art-two"><span>✦</span><b>Skills have value</b><small>Discover local makers</small></div><div className="art-caption">YOUR COMMUNITY, YOUR MARKET</div></div></section>
  <section className="trust-strip"><div><strong>01</strong><span>Discover local talent</span></div><div><strong>02</strong><span>Connect with makers</span></div><div><strong>03</strong><span>Support local enterprise</span></div></section>
  <section className="section container" id="categories"><div className="section-heading"><div><div className="eyebrow">FIND SOMETHING SPECIAL</div><h2>{t('categories')}</h2><p>Explore the creativity, craftsmanship and services around you.</p></div><Link className="arrow-link" to="/marketplace">{t('all')} <ArrowRight size={16}/></Link></div><div className="category-grid">{categories.map(([name,desc,Icon])=><Link to={`/marketplace?category=${encodeURIComponent(name)}`} className="category-tile" key={name}><span className="category-icon"><Icon/></span><h3>{name}</h3><p>{desc}</p><ArrowRight className="category-arrow" size={17}/></Link>)}</div></section>
  <section className="featured-band"><div className="container"><div className="section-heading"><div><div className="eyebrow">THE HIRGAL MARKET</div><h2>{t('featured')}</h2><p>Find products and services shared by local sellers.</p></div><Link className="arrow-link" to="/marketplace">{t('all')} <ArrowRight size={16}/></Link></div>{items.length ? <div className="listing-grid">{items.map(x=><ListingCard item={x} key={x._id}/>)}</div> : <div className="empty-state">New listings will appear here as local sellers join Hirgal.<br/><Link to="/register?role=seller">Open your seller account <ArrowRight size={14}/></Link></div>}</div></section>
  <section className="how-section container" id="how"><div className="how-copy"><div className="eyebrow">SIMPLE. LOCAL. CONNECTED.</div><h2>A better way to find and support local talent.</h2><p>Hirgal brings customers and skilled entrepreneurs together in one shared marketplace. Browse, ask, order and arrange collection or delivery directly with the seller.</p><Link className="solid-btn" to="/marketplace">Start exploring <ArrowRight size={16}/></Link></div><div className="how-steps"><div><span>01</span><section><b>Explore</b><p>Discover products and services from local sellers.</p></section></div><div><span>02</span><section><b>Connect</b><p>Choose what you need and send an order or service request.</p></section></div><div><span>03</span><section><b>Agree and receive</b><p>Coordinate payment and fulfilment directly with the seller.</p></section></div></div></section></>;
}
