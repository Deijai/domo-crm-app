// src/features/auth/viewmodel/useAuthViewModel.tsx

import { LoginFormData, RegisterFormData } from '../model/auth.schema';
import { AuthService } from '../service/auth.service';
import { useAuthStore } from '../store/auth.store';

export function useAuthViewModel() {
    const { setFirebaseUser, setAppUser, clearAuth } = useAuthStore();

    async function login(data: LoginFormData) {
        const response = await AuthService.login(data);

        setFirebaseUser(response.firebaseUser);
        setAppUser(response.appUser);
    }

    async function register(data: RegisterFormData) {
        const response = await AuthService.register(data);

        setFirebaseUser(response.firebaseUser);
        setAppUser(response.appUser);
    }

    async function logout() {
        await AuthService.logout();
        clearAuth();
    }

    return {
        login,
        register,
        logout,
    };
}