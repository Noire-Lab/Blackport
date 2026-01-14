import { create } from 'zustand';

export type Store = {
  theme: 'dark' | 'light';
  setTheme: (obj: 'dark' | 'light') => void;
};

export const useThemeStore = create<Store>((set) => ({
  theme: 'light',
  setTheme: (payload) => set((state) => ({ theme: payload })),
}));
