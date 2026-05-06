import { auth, db } from '@/src/config/firebase';
import { useAuthStore } from '@/src/features/auth/store/auth.store';
import { updateProfile } from 'firebase/auth';
import { doc, updateDoc } from 'firebase/firestore';

type UpdateProfileData = {
    displayName?: string;
    photoURL?: string;
};

export function useSettingsViewModel() {
    const { appUser, setFirebaseUser, setAppUser } = useAuthStore();

    async function updateUserProfile(data: UpdateProfileData) {
        if (!auth.currentUser) {
            throw new Error('Usuário não autenticado');
        }

        const displayName = data.displayName?.trim();

        if (!displayName) {
            throw new Error('Informe o nome');
        }

        const photoURL = data.photoURL || '';

        await updateProfile(auth.currentUser, {
            displayName,
            photoURL,
        });

        await auth.currentUser.reload();

        setFirebaseUser(auth.currentUser);

        if (!appUser) {
            return;
        }

        const updatedAt = new Date().toISOString();

        const updatedAppUser = {
            ...appUser,
            name: displayName,
            avatarUrl: photoURL,
            updatedAt,
        };

        await updateDoc(doc(db, 'users', appUser.id), {
            name: displayName,
            avatarUrl: photoURL,
            updatedAt,
        });

        setAppUser(updatedAppUser);
    }

    return {
        updateUserProfile,
    };
}