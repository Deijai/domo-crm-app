// src/features/auth/service/auth.service.ts

import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    updateProfile,
    User,
} from 'firebase/auth';

import {
    doc,
    getDoc,
    setDoc,
    updateDoc,
} from 'firebase/firestore';

import { auth, db } from '../../../config/firebase';
import { AppUser } from '../model/app-user.model';
import { LoginFormData, RegisterFormData } from '../model/auth.schema';

const USERS_COLLECTION = 'users';
const TENANTS_COLLECTION = 'tenants';
export const DEFAULT_TENANT_ID = 'default_tenant';

function nowIso() {
    return new Date().toISOString();
}

async function ensureDefaultTenant() {
    const tenantRef = doc(db, TENANTS_COLLECTION, DEFAULT_TENANT_ID);
    const tenantSnap = await getDoc(tenantRef);

    if (tenantSnap.exists()) return;

    await setDoc(tenantRef, {
        id: DEFAULT_TENANT_ID,
        name: 'Domo CRM',
        document: '',
        active: true,
        createdAt: nowIso(),
        updatedAt: nowIso(),
    });
}

export const AuthService = {
    async login(data: LoginFormData): Promise<{ firebaseUser: User; appUser: AppUser }> {
        const response = await signInWithEmailAndPassword(
            auth,
            data.email,
            data.password
        );

        const userRef = doc(db, USERS_COLLECTION, response.user.uid);
        const userSnap = await getDoc(userRef);

        if (!userSnap.exists()) {
            throw new Error('Usuário não encontrado no CRM.');
        }

        const appUser = userSnap.data() as AppUser;

        if (!appUser.active) {
            await signOut(auth);
            throw new Error('Usuário inativo.');
        }

        const lastLoginAt = nowIso();

        await updateDoc(userRef, {
            lastLoginAt,
            updatedAt: lastLoginAt,
        });

        return {
            firebaseUser: response.user,
            appUser: {
                ...appUser,
                lastLoginAt,
            },
        };
    },

    async register(data: RegisterFormData): Promise<{ firebaseUser: User; appUser: AppUser }> {
        await ensureDefaultTenant();

        const response = await createUserWithEmailAndPassword(
            auth,
            data.email,
            data.password
        );

        await updateProfile(response.user, {
            displayName: data.fullname,
        });

        const createdAt = nowIso();

        const appUser: AppUser = {
            id: response.user.uid,
            tenantId: DEFAULT_TENANT_ID,
            name: data.fullname,
            email: data.email,
            role: 'admin',
            active: true,
            createdAt,
            updatedAt: createdAt,
        };

        await setDoc(doc(db, USERS_COLLECTION, response.user.uid), appUser);

        return {
            firebaseUser: response.user,
            appUser,
        };
    },

    async logout(): Promise<void> {
        await signOut(auth);
    },
};
