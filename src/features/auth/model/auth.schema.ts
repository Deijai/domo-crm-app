import { z } from 'zod';

export const loginSchema = z.object({
    email: z
        .string()
        .min(1, 'Informe o e-mail')
        .email('E-mail inválido'),

    password: z
        .string()
        .min(6, 'A senha deve ter no mínimo 6 caracteres'),
});

export const registerSchema = z.object({
    fullname: z
        .string()
        .min(3, 'Informe seu nome completo'),

    email: z
        .string()
        .min(1, 'Informe o e-mail')
        .email('E-mail inválido'),

    password: z
        .string()
        .min(6, 'A senha deve ter no mínimo 6 caracteres'),
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;