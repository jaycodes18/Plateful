import { createContext, useContext, useState, useCallback } from 'react';
import {
  getUser, saveUser, clearUser,
  getActiveCity, setActiveCity,
} from '../utils/localStorage';
import { DEFAULT_CITY } from '../utils/cities';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => getUser());
  const [city, setCityState] = useState(() => getActiveCity() || DEFAULT_CITY);

  const login = useCallback((account) => {
    saveUser(account);
    setUser(account);
    if (account.city) {
      setActiveCity(account.city);
      setCityState(account.city);
    }
  }, []);

  const logout = useCallback(() => {
    clearUser();
    setUser(null);
  }, []);

  const setCity = useCallback((cityId) => {
    setActiveCity(cityId);
    setCityState(cityId);
  }, []);

  return (
    <AppContext.Provider value={{ user, city, login, logout, setCity }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
