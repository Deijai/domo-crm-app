import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Toast from 'react-native-toast-message';

import { AppButton } from '../../../components/ui/AppButton';
import { AppHeader } from '../../../components/ui/AppHeader';
import { AppInput } from '../../../components/ui/AppInput';

import { useRouter } from 'expo-router';
import { useThemeStore } from '../../../stores/theme.store';
import { darkTheme, lightTheme } from '../../../theme/colors';
import { RegisterFormData, registerSchema } from '../model/auth.schema';
import { useAuthViewModel } from '../viewmodel/useAuthViewModel';

export default function RegisterScreen() {
    const { theme } = useThemeStore();
    const router = useRouter();
    const colors = theme === 'dark' ? darkTheme : lightTheme;

    const { register } = useAuthViewModel();

    const {
        control,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<RegisterFormData>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            fullname: '',
            email: '',
            password: '',
        },
    });

    async function onSubmit(data: RegisterFormData) {
        try {
            await register(data);

            Toast.show({
                type: 'success',
                text1: 'Conta criada com sucesso 🚀',
            });

            router.replace('/(tabs)/home' as const);
        } catch (error: any) {
            Toast.show({
                type: 'error',
                text1: 'Erro ao criar conta',
                text2: error.message,
            });
        }
    }

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <AppHeader
                title="Create"
                highlight="Account"
                subtitle="Let's start your journey"
            />

            <Controller
                control={control}
                name="fullname"
                render={({ field: { onChange, value } }) => (
                    <AppInput
                        placeholder="Fullname"
                        value={value}
                        onChangeText={onChange}
                        error={errors.fullname?.message}
                        autoCapitalize="words"
                    />
                )}
            />

            <Controller
                control={control}
                name="email"
                render={({ field: { onChange, value } }) => (
                    <AppInput
                        placeholder="Email"
                        value={value}
                        onChangeText={onChange}
                        error={errors.email?.message}
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />
                )}
            />

            <Controller
                control={control}
                name="password"
                render={({ field: { onChange, value } }) => (
                    <AppInput
                        placeholder="Password"
                        value={value}
                        onChangeText={onChange}
                        error={errors.password?.message}
                        isPassword
                    />
                )}
            />

            <AppButton
                title="Continue"
                onPress={handleSubmit(onSubmit)}
                loading={isSubmitting}
            />

            <View style={styles.footer}>
                <Text style={{ color: colors.textSecondary }}>
                    Already have an account?{' '}
                </Text>

                <Pressable onPress={() => router.back()}>
                    <Text style={{ color: colors.primary, fontWeight: '700' }}>
                        Log in
                    </Text>
                </Pressable>
            </View>

            <Toast />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 24,
        justifyContent: 'center',
    },

    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 30,
    },
});