import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, UserRole } from '@/types';

interface AppState {
    // Sidebar
    isSidebarOpen: boolean;
    setSidebarOpen: (open: boolean) => void;
    toggleSidebar: () => void;

    // Auth / RBAC
    user: User | null;
    setUser: (user: User | null) => void;
    userRole: UserRole | null;

    // Notifications
    notifications: AppNotification[];
    addNotification: (notification: Omit<AppNotification, 'id' | 'timestamp'>) => void;
    removeNotification: (id: string) => void;
    clearNotifications: () => void;
}

interface AppNotification {
    id: string;
    type: 'INFO' | 'SUCCESS' | 'WARNING' | 'ERROR';
    title: string;
    message: string;
    timestamp: string;
    read: boolean;
}

export const useAppStore = create<AppState>()(
    persist(
        (set) => ({
            isSidebarOpen: true,
            setSidebarOpen: (open) => set({ isSidebarOpen: open }),
            toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),

            user: {
                id: '1',
                name: 'John Doe',
                email: 'john@docflow.pro',
                role: 'ADMIN',
            },
            setUser: (user) => set({ user, userRole: user?.role || null }),
            userRole: 'ADMIN',

            notifications: [],
            addNotification: (notification) => set((state) => ({
                notifications: [
                    {
                        ...notification,
                        id: Math.random().toString(36).substring(7),
                        timestamp: new Date().toISOString(),
                        read: false,
                    },
                    ...state.notifications,
                ],
            })),
            removeNotification: (id) => set((state) => ({
                notifications: state.notifications.filter((n) => n.id !== id),
            })),
            clearNotifications: () => set({ notifications: [] }),
        }),
        {
            name: 'docflow-storage',
            partialize: (state) => ({ isSidebarOpen: state.isSidebarOpen }),
        }
    )
);
