import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
    id: string;
    full_name: string;
    email: string;
    role: string;
    avatar: string | null;
}

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    isCheckingAuth: boolean;
    setAuth: (user: User | null) => void;
    logout: () => void;
}

export const useAuthStore = create<AuthState>()
    (persist((set) => ({
        user: null,
        isAuthenticated: false,
        isCheckingAuth: true,

        setAuth: (userData) => set({
            user: userData,
            isAuthenticated: !!userData,
            isCheckingAuth: false
        }),

        logout: () => set({
            user: null,
            isAuthenticated: false,
            isCheckingAuth: false
        }),
    }),
        { name: 'firespear-auth' }
    ));

