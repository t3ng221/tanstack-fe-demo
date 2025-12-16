

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useUIStore = create(
  persist(
    (set) => ({
      // Active tab state
      activeTab: 'infinite-query',
      setActiveTab: (tab) => set({ activeTab: tab }),

      // Theme state
      isDarkMode: false,
      toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),

      // Sidebar state
      isSidebarOpen: true,
      toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),

      // Loading overlay state (for demonstrations)
      showLoadingOverlay: false,
      setShowLoadingOverlay: (show) => set({ showLoadingOverlay: show }),

      // Notifications/Toast state
      notifications: [],
      addNotification: (notification) =>
        set((state) => ({
          notifications: [
            ...state.notifications,
            { id: Date.now(), ...notification },
          ],
        })),
      removeNotification: (id) =>
        set((state) => ({
          notifications: state.notifications.filter((n) => n.id !== id),
        })),
    }),
    {
      name: 'ui-storage', // localStorage key
      partialPersist: true,
    }
  )
);


export const useSettingsStore = create(
  persist(
    (set) => ({
      // Demo settings
      showConsoleLog: true,
      toggleConsoleLog: () =>
        set((state) => ({ showConsoleLog: !state.showConsoleLog })),

      animationsEnabled: true,
      toggleAnimations: () =>
        set((state) => ({ animationsEnabled: !state.animationsEnabled })),

      // Pagination settings
      itemsPerPage: 10,
      setItemsPerPage: (count) => set({ itemsPerPage: count }),
    }),
    {
      name: 'settings-storage',
    }
  )
);
