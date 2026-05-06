// src/features/auth/store/auth.store.ts

import { User } from 'firebase/auth';
import { create } from 'zustand';
import { AppUser } from '../model/app-user.model';

type AuthStore = {
    firebaseUser: User | null;
    appUser: AppUser | null;
    loading: boolean;
    initialized: boolean;

    setFirebaseUser: (user: User | null) => void;
    setAppUser: (user: AppUser | null) => void;
    setLoading: (loading: boolean) => void;
    setInitialized: (initialized: boolean) => void;
    clearAuth: () => void;
};

export const useAuthStore = create<AuthStore>((set) => ({
    firebaseUser: null,
    appUser: null,
    loading: true,
    initialized: false,

    setFirebaseUser: (firebaseUser) => set({ firebaseUser }),
    setAppUser: (appUser) => set({ appUser }),
    setLoading: (loading) => set({ loading }),
    setInitialized: (initialized) => set({ initialized }),

    clearAuth: () =>
        set({
            firebaseUser: null,
            appUser: null,
            loading: false,
            initialized: true,
        }),
}));