import { useThemeStore } from '@/src/stores/theme.store';
import { StyleSheet, Text, View } from 'react-native';
import { darkTheme, lightTheme } from '../../theme/colors';

type AppHeaderProps = {
    title: string;
    highlight?: string;
    subtitle?: string;
};

export function AppHeader({ title, highlight, subtitle }: AppHeaderProps) {
    const { theme } = useThemeStore();
    const colors = theme === 'dark' ? darkTheme : lightTheme;

    return (
        <View style={styles.container}>
            <Text style={[styles.title, { color: colors.text }]}>
                {title}{' '}
                {highlight && (
                    <Text style={{ color: colors.primary }}>{highlight}</Text>
                )}
            </Text>

            {subtitle && (
                <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                    {subtitle}
                </Text>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 28,
    },
    title: {
        fontSize: 30,
        fontWeight: '800',
    },
    subtitle: {
        fontSize: 15,
        marginTop: 8,
    },
});