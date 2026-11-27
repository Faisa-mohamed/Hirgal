import { Link } from 'react-router-dom';
import { MapPin, BadgeCheck } from 'lucide-react';
export default function ListingCard({ item }) {
  const image = item.images?.[0];
  return <Link className="listing-card" to={`/listing/${item._id}`}>
    <div className="listing-image">{image ? <img src={image} alt={item.title}/> : <div className="image-placeholder">Hirgal</div>}<span className="type-pill">{item.type}</span></div>
    <div className="listing-info"><div className="listing-category">{item.category}</div><h3>{item.title}</h3><p className="seller-line">{item.owner?.name || 'Local seller'} {item.owner?.isVerifiedSeller && <BadgeCheck size={14}/>}</p><div className="listing-bottom"><strong>KES {Number(item.price).toLocaleString()}</strong><span><MapPin size={13}/> {item.area || 'Dadaab'}</span></div></div>
  </Link>;
}
