import { create } from 'zustand';

interface AppState {
    hoveredSection: string | null;
    setHoveredSection: (section: string | null) => void;
}

export const useAppStore = create<AppState>((set) => ({
    hoveredSection: null,
    setHoveredSection: (section) => set({ hoveredSection: section }),
}));
