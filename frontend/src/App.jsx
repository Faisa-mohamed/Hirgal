import { Routes,Route,Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Marketplace from './pages/Marketplace';
import Auth from './pages/Auth';
import ListingDetail from './pages/ListingDetail';
import { CustomerDashboard,SellerDashboard,AdminDashboard } from './pages/Dashboard';
import { useAuth } from './context/AuthContext';
function Guard({children,roles}){const {user}=useAuth();if(!user)return <Navigate to="/login" replace/>;if(roles&&!roles.includes(user.role))return <Navigate to="/" replace/>;return children;}
export default function App(){return <><Navbar/><Routes><Route path="/" element={<Home/>}/><Route path="/marketplace" element={<Marketplace/>}/><Route path="/listing/:id" element={<ListingDetail/>}/><Route path="/login" element={<Auth mode="login"/>}/><Route path="/register" element={<Auth mode="register"/>}/><Route path="/account" element={<Guard roles={['customer']}><CustomerDashboard/></Guard>}/><Route path="/seller" element={<Guard roles={['seller']}><SellerDashboard/></Guard>}/><Route path="/admin" element={<Guard roles={['admin']}><AdminDashboard/></Guard>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes><footer className="footer"><div className="container footer-inner"><div className="brand"><span className="brand-mark">H</span><span>hirgal<small>LOCAL TALENT. REAL OPPORTUNITY.</small></span></div><p>A shared marketplace for local talent and opportunity.</p><span>© {new Date().getFullYear()} Hirgal · Dadaab, Kenya</span></div></footer></>}
