import { createContext, useContext, useMemo, useState } from 'react';
import api from '../services/api';
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('hirgal_user')); } catch { return null; }
  });
  const [token, setToken] = useState(() => localStorage.getItem('hirgal_token'));
  const save = (data) => {
    setUser(data.user); setToken(data.token);
    localStorage.setItem('hirgal_user', JSON.stringify(data.user));
    localStorage.setItem('hirgal_token', data.token);
  };
  const login = async (identifier, password) => save((await api.post('/auth/login', { identifier, password })).data);
  const register = async (payload) => save((await api.post('/auth/register', payload)).data);
  const logout = () => { setUser(null); setToken(null); localStorage.removeItem('hirgal_user'); localStorage.removeItem('hirgal_token'); };
  const value = useMemo(() => ({ user, token, login, register, logout }), [user, token]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
