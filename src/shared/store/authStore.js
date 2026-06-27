import { create } from "zustand";
import { persist } from "zustand/middleware";

let _queryClient = null;
export const setQueryClientRef = (qc) => {
  _queryClient = qc;
};

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      role: null,

      _hasHydrated: false,
      setHasHydrated: (val) => set({ _hasHydrated: val }),

      setAuth: (token, user, role) => {
        set({ token, user, role });
      },

      logout: () => {
        set({ user: null, token: null, role: null });
        localStorage.removeItem("generatedTrip");

        _queryClient?.clear();
      },

      isAuthenticated: () => Boolean(get().token),
    }),
    {
      name: "masr-mate-auth",
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        role: state.role,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);
