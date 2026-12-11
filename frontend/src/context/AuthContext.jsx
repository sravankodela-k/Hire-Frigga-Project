import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api from '../services/api';
const Context = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (!localStorage.getItem('hiretrack_token')) { setLoading(false); return; }
    api.get('/auth/me').then(r => setUser(r.data.user)).catch(() => localStorage.removeItem('hiretrack_token')).finally(() => setLoading(false));
  }, []);
  const authenticate = data => { localStorage.setItem('hiretrack_token', data.token); setUser(data.user); };
  const logout = () => { localStorage.removeItem('hiretrack_token'); setUser(null); };
  const value = useMemo(() => ({ user, loading, authenticate, logout }), [user, loading]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}
export const useAuth = () => useContext(Context);
