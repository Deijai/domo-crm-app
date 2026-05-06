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
import { LoginFormData, loginSchema } from '../model/auth.schema';
import { useAuthViewModel } from '../viewmodel/useAuthViewModel';

export default function LoginScreen() {
    const { theme } = useThemeStore();
    const router = useRouter();
    const colors = theme === 'dark' ? darkTheme : lightTheme;

    const { login } = useAuthViewModel();

    const {
        control,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
    });

    async function onSubmit(data: LoginFormData) {
        try {
            await login(data);

            Toast.show({
                type: 'success',
                text1: 'Login realizado com sucesso 🚀',
            });
            router.replace('/(tabs)/home' as const);
        } catch (error: any) {
            Toast.show({
                type: 'error',
                text1: 'Erro ao fazer login',
                text2: error.message,
            });
        }
    }

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>

            <AppHeader
                title="Welcome"
                highlight="Back"
                subtitle="Let's continue your journey"
            />

            {/* EMAIL */}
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

            {/* PASSWORD */}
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

            {/* FORGOT PASSWORD */}
            <Pressable style={styles.forgot}>
                <Text style={{ color: colors.textSecondary }}>
                    Forgot password?
                </Text>
            </Pressable>

            {/* BUTTON */}
            <AppButton
                title="Continue"
                onPress={handleSubmit(onSubmit)}
                loading={isSubmitting}
            />

            {/* FOOTER */}
            <View style={styles.footer}>
                <Text style={{ color: colors.textSecondary }}>
                    New here?{' '}
                </Text>

                <Pressable onPress={() => router.push('/register')}>
                    <Text style={{ color: colors.primary, fontWeight: '600' }}>
                        Create an account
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

    forgot: {
        alignItems: 'flex-end',
        marginTop: 8,
    },

    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 30,
    },
});