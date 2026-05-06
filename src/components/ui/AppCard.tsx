import { useThemeStore } from '@/src/stores/theme.store';
import { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { darkTheme, lightTheme } from '../../theme/colors';

type AppCardProps = {
    children: ReactNode;
};

export function AppCard({ children }: AppCardProps) {
    const { theme } = useThemeStore();
    const colors = theme === 'dark' ? darkTheme : lightTheme;

    return (
        <View style={[styles.card, { backgroundColor: colors.card }]}>
            {children}
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        width: '100%',
        borderRadius: 18,
        padding: 20,
    },
});