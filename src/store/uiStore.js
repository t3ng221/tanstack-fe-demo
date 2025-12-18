

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useUIStore = create(
  persist(
    (set) => ({
      // Active tab state
      activeTab: 'infinite-query',
      setActiveTab: (tab) => set({ activeTab: tab }), 
  
    }),
  )
);
