import { Ionicons } from '@expo/vector-icons';
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import { useAuthStore } from '@/src/features/auth/store/auth.store';
import { useThemeStore } from '@/src/stores/theme.store';
import { darkTheme, lightTheme } from '@/src/theme/colors';

export default function HomeScreen() {
    const { theme } = useThemeStore();
    const { user } = useAuthStore();

    const colors = theme === 'dark' ? darkTheme : lightTheme;

    const userName = user?.displayName || 'Usuário';

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.content}
            >
                <View style={styles.header}>
                    <View>
                        <Text style={[styles.welcome, { color: colors.textSecondary }]}>
                            Bem-vindo de volta
                        </Text>

                        <Text style={[styles.username, { color: colors.text }]}>
                            {userName}
                        </Text>
                    </View>

                    <Pressable
                        style={[styles.settingsButton, { backgroundColor: colors.input }]}
                    // onPress={() => router.push('/(tabs)/settings' as const)}
                    >
                        <Ionicons name="settings-outline" size={22} color={colors.text} />
                    </Pressable>
                </View>

                <View style={[styles.heroCard, { backgroundColor: colors.primary }]}>
                    <View>
                        <Text style={styles.heroTitle}>Cadastro de Produtos</Text>

                        <Text style={styles.heroSubtitle}>
                            Gerencie seus produtos com formulários avançados, validações e organização profissional.
                        </Text>
                    </View>

                    <Ionicons name="cube-outline" size={54} color="#111111" />
                </View>

                <Text style={[styles.sectionTitle, { color: colors.text }]}>
                    Menu principal
                </Text>

                <View style={styles.grid}>
                    <Pressable
                        style={[styles.menuCard, { backgroundColor: colors.card }]}
                    // onPress={() => router.push('/(tabs)/products' as const)}
                    >
                        <View style={[styles.iconBox, { backgroundColor: colors.input }]}>
                            <Ionicons name="add-circle-outline" size={28} color={colors.primary} />
                        </View>

                        <Text style={[styles.menuTitle, { color: colors.text }]}>
                            Novo Produto
                        </Text>

                        <Text style={[styles.menuDescription, { color: colors.textSecondary }]}>
                            Criar cadastro completo
                        </Text>
                    </Pressable>

                    <Pressable
                        style={[styles.menuCard, { backgroundColor: colors.card }]}
                        onPress={() => { }}
                    >
                        <View style={[styles.iconBox, { backgroundColor: colors.input }]}>
                            <Ionicons name="list-outline" size={28} color={colors.primary} />
                        </View>

                        <Text style={[styles.menuTitle, { color: colors.text }]}>
                            Produtos
                        </Text>

                        <Text style={[styles.menuDescription, { color: colors.textSecondary }]}>
                            Consultar cadastrados
                        </Text>
                    </Pressable>

                    <Pressable
                        style={[styles.menuCard, { backgroundColor: colors.card }]}
                    // onPress={
                    //     () => router.push('/(tabs)/settings' as const)
                    // }
                    >
                        <View style={[styles.iconBox, { backgroundColor: colors.input }]}>
                            <Ionicons name="person-outline" size={28} color={colors.primary} />
                        </View>

                        <Text style={[styles.menuTitle, { color: colors.text }]}>
                            Perfil
                        </Text>

                        <Text style={[styles.menuDescription, { color: colors.textSecondary }]}>
                            Dados e preferências
                        </Text>
                    </Pressable>

                    <Pressable
                        style={[styles.menuCard, { backgroundColor: colors.card }]}
                        onPress={() => { }}
                    >
                        <View style={[styles.iconBox, { backgroundColor: colors.input }]}>
                            <Ionicons name="color-palette-outline" size={28} color={colors.primary} />
                        </View>

                        <Text style={[styles.menuTitle, { color: colors.text }]}>
                            Tema
                        </Text>

                        <Text style={[styles.menuDescription, { color: colors.textSecondary }]}>
                            Dark e Light
                        </Text>
                    </Pressable>
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },

    content: {
        padding: 24,
        paddingTop: 58,
        paddingBottom: 40,
    },

    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 28,
    },

    welcome: {
        fontSize: 15,
        marginBottom: 4,
    },

    username: {
        fontSize: 28,
        fontWeight: '800',
    },

    settingsButton: {
        width: 46,
        height: 46,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },

    heroCard: {
        minHeight: 170,
        borderRadius: 26,
        padding: 22,
        marginBottom: 28,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },

    heroTitle: {
        color: '#111111',
        fontSize: 24,
        fontWeight: '900',
        maxWidth: 210,
    },

    heroSubtitle: {
        color: '#2A2A2A',
        fontSize: 14,
        marginTop: 10,
        lineHeight: 20,
        maxWidth: 230,
    },

    sectionTitle: {
        fontSize: 20,
        fontWeight: '800',
        marginBottom: 16,
    },

    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 14,
    },

    menuCard: {
        width: '47.8%',
        minHeight: 150,
        borderRadius: 22,
        padding: 16,
    },

    iconBox: {
        width: 52,
        height: 52,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 18,
    },

    menuTitle: {
        fontSize: 16,
        fontWeight: '800',
        marginBottom: 6,
    },

    menuDescription: {
        fontSize: 13,
        lineHeight: 18,
    },
});