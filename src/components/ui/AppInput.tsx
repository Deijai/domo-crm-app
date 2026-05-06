import { useThemeStore } from '@/src/stores/theme.store';
import { Ionicons } from '@expo/vector-icons';
import { ReactNode, useState } from 'react';
import {
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    TextInputProps,
    View,
} from 'react-native';
import { darkTheme, lightTheme } from '../../theme/colors';

type AppInputProps = TextInputProps & {
    label?: string;
    error?: string;
    leftIcon?: ReactNode;
    isPassword?: boolean;
};

export function AppInput({
    label,
    error,
    leftIcon,
    isPassword = false,
    secureTextEntry,
    ...rest
}: AppInputProps) {
    const { theme } = useThemeStore();
    const colors = theme === 'dark' ? darkTheme : lightTheme;

    const [showPassword, setShowPassword] = useState(false);

    return (
        <View style={styles.container}>
            {label && (
                <Text style={[styles.label, { color: colors.text }]}>
                    {label}
                </Text>
            )}

            <View
                style={[
                    styles.inputContainer,
                    {
                        backgroundColor: colors.input,
                        borderColor: error ? colors.danger : colors.border,
                    },
                ]}
            >
                {leftIcon && <View style={styles.icon}>{leftIcon}</View>}

                <TextInput
                    placeholderTextColor={colors.textSecondary}
                    style={[styles.input, { color: colors.text }]}
                    secureTextEntry={isPassword && !showPassword}
                    {...rest}
                />

                {isPassword && (
                    <Pressable onPress={() => setShowPassword(!showPassword)}>
                        <Ionicons
                            name={showPassword ? 'eye-off' : 'eye'}
                            size={20}
                            color={colors.textSecondary}
                        />
                    </Pressable>
                )}
            </View>

            {error && (
                <Text style={[styles.error, { color: colors.danger }]}>
                    {error}
                </Text>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
        marginBottom: 12,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 6,
    },
    inputContainer: {
        minHeight: 56,
        borderRadius: 5,
        borderWidth: 1,
        paddingHorizontal: 14,
        flexDirection: 'row',
        alignItems: 'center',
    },
    icon: {
        marginRight: 10,
    },
    input: {
        flex: 1,
        fontSize: 15,
    },
    error: {
        fontSize: 12,
        marginTop: 5,
    },
});