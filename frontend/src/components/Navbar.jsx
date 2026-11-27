import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ShoppingBag, Menu, Languages, UserCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
export default function Navbar() {
  const { t, i18n } = useTranslation(); const { user, logout } = useAuth(); const navigate = useNavigate();
  const switchLang = () => i18n.changeLanguage(i18n.language === 'en' ? 'so' : 'en');
  return <header className="nav-wrap"><nav className="nav container">
    <Link className="brand" to="/"><span className="brand-mark">H</span><span>hirgal<small>LOCAL TALENT. REAL OPPORTUNITY.</small></span></Link>
    <div className="nav-links"><NavLink to="/marketplace">{t('browse')}</NavLink><a href="/#categories">{t('categories')}</a><a href="/#how">{t('how')}</a></div>
    <div className="nav-actions"><button className="icon-btn" onClick={switchLang} title="Change language"><Languages size={18}/><span>{i18n.language.toUpperCase()}</span></button>
    {user ? <><button className="text-btn" onClick={()=>navigate(user.role==='seller'?'/seller':user.role==='admin'?'/admin':'/account')}><UserCircle size={18}/>{user.name.split(' ')[0]}</button><button className="outline-btn" onClick={()=>{logout();navigate('/')}}>Sign out</button></> : <><Link className="text-btn" to="/login">{t('signIn')}</Link><Link className="solid-btn" to="/register">{t('join')}</Link></>}
    </div><button className="mobile-menu" onClick={()=>navigate('/marketplace')}><Menu/></button>
  </nav></header>;
}
