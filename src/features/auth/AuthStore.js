import { create } from 'zustand';

const useAuthStore = create((set) => ({
  token: localStorage.getItem('token') || sessionStorage.getItem('token') || null,

  user: (() => {
    const storedUser = localStorage.getItem('user') || sessionStorage.getItem('user');
    if (!storedUser || storedUser === "undefined") return null;
    try {
      return JSON.parse(storedUser);
    } catch (error) {
      console.error("Zustand: Error parsing user data", error);
      return null;
    }
  })(),

  setAuth: (token, user, rememberMe) => {
    const storage = rememberMe ? localStorage : sessionStorage;
    
    const otherStorage = rememberMe ? sessionStorage : localStorage;
    otherStorage.removeItem('token');
    otherStorage.removeItem('user');

    if (token) storage.setItem('token', token);
    
    if (user && user !== undefined) {
      storage.setItem('user', JSON.stringify(user));
    } else {
      storage.removeItem('user');
    }
    
    set({ token, user: user || null });
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user');
    set({ token: null, user: null });
  },
}));

export default useAuthStore;