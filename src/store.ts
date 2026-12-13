import { create } from 'zustand'
import type { CategoryId } from './data/menuData'

interface UIState {
  /** true once the preloader curtain has opened (or was skipped). Hero waits on it. */
  introDone: boolean
  setIntroDone: () => void
  activeCategory: CategoryId
  setCategory: (c: CategoryId) => void
  menuOpen: boolean
  setMenuOpen: (o: boolean) => void
}

export const useUI = create<UIState>((set) => ({
  introDone: false,
  setIntroDone: () => set({ introDone: true }),
  activeCategory: 'burgers',
  setCategory: (activeCategory) => set({ activeCategory }),
  menuOpen: false,
  setMenuOpen: (menuOpen) => set({ menuOpen }),
}))
