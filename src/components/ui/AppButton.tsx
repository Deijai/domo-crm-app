import { useThemeStore } from '@/src/stores/theme.store';
import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
import { darkTheme, lightTheme } from '../../theme/colors';

type AppButtonProps = {
    title: string;
    onPress: () => void;
    loading?: boolean;
    disabled?: boolean;
};

export function AppButton({
    title,
    onPress,
    loading = false,
    disabled = false,
}: AppButtonProps) {
    const { theme } = useThemeStore();
    const colors = theme === 'dark' ? darkTheme : lightTheme;

    const isDisabled = disabled || loading;

    return (
        <Pressable
            onPress={onPress}
            disabled={isDisabled}
            style={[
                styles.button,
                {
                    backgroundColor: colors.primary,
                    opacity: isDisabled ? 0.6 : 1,
                },
            ]}
        >
            {loading ? (
                <ActivityIndicator color="#111111" />
            ) : (
                <Text style={styles.title}>{title}</Text>
            )}
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        width: '100%',
        height: 56,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 16,
    },
    title: {
        color: '#111111',
        fontSize: 16,
        fontWeight: '700',
    },
});