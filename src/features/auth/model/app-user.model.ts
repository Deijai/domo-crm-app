// src/features/auth/model/app-user.model.ts

export type UserRole = 'admin' | 'manager' | 'seller';

export type AppUser = {
    id: string;
    tenantId: string;
    companyId?: string;
    branchId?: string;
    teamId?: string;

    name: string;
    email: string;
    phone?: string;
    avatarUrl?: string;

    role: UserRole;
    active: boolean;

    createdAt: string;
    updatedAt: string;
    lastLoginAt?: string;
};