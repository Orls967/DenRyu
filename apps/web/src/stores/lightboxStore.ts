import { create } from 'zustand';

export interface LightboxItem {
  src: string;
  title: string;
}

interface LightboxState {
  items: LightboxItem[];
  index: number;
  open: (items: LightboxItem[], index?: number) => void;
  step: (delta: number) => void;
  close: () => void;
}

export const useLightboxStore = create<LightboxState>((set) => ({
  items: [],
  index: 0,
  open: (items, index = 0) => set({ items, index }),
  step: (delta) => set((s) => ({ index: (s.index + delta + s.items.length) % Math.max(1, s.items.length) })),
  close: () => set({ items: [], index: 0 }),
}));
