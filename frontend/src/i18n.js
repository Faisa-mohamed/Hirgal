import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
i18n.use(initReactI18next).init({
  resources: {
    en: { translation: { browse:'Browse marketplace', categories:'Categories', how:'How it works', signIn:'Sign in', join:'Join Hirgal', hero:'Discover the talent and creativity of Dadaab.', sub:'Shop locally made products and connect with skilled service providers in one welcoming marketplace.', explore:'Explore marketplace', become:'Become a seller', featured:'Explore the marketplace', all:'View all listings', products:'Products', services:'Services', sellers:'Local sellers', footer:'A shared marketplace for local talent and opportunity.' } },
    so: { translation: { browse:'Eeg suuqa', categories:'Qaybaha', how:'Sida ay u shaqayso', signIn:'Gal', join:'Ku biir Hirgal', hero:'Soo hel xirfadaha iyo hal-abuurka Dhadhaab.', sub:'Ka iibso alaabo gudaha lagu sameeyay, lana xiriir dadka bixiya adeegyada xirfadda leh.', explore:'Eeg suuqa', become:'Noqo iibiye', featured:'Suuqa ka dhex baadh', all:'Eeg dhammaan', products:'Alaabo', services:'Adeegyo', sellers:'Iibiyaal maxalli ah', footer:'Suuq mideeya xirfadaha iyo fursadaha bulshada.' } }
  },
  lng: 'en', fallbackLng: 'en', interpolation: { escapeValue: false }
});
export default i18n;
