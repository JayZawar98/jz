import { create } from 'zustand';
import { Project } from '@/data/projects';

interface AppState {
    isBooted: boolean;
    setBooted: (status: boolean) => void;
    selectedProject: Project | null;
    setSelectedProject: (project: Project | null) => void;
    viewMode: 'hub' | 'system';
    setViewMode: (mode: 'hub' | 'system') => void;
    orbitSpeedScale: number;
}

export const useAppStore = create<AppState>((set) => ({
    isBooted: false,
    setBooted: (status) => set({ isBooted: status }),
    selectedProject: null,
    setSelectedProject: (project) => set({
        selectedProject: project,
        viewMode: project ? 'system' : 'hub',
        orbitSpeedScale: project ? 0.2 : 1.0
    }),
    viewMode: 'hub',
    setViewMode: (mode) => set({ viewMode: mode }),
    orbitSpeedScale: 1.0,
}));
