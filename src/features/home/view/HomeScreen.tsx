import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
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
    const { firebaseUser, appUser } = useAuthStore();

    const colors = theme === 'dark' ? darkTheme : lightTheme;

    const userName = appUser?.name || firebaseUser?.displayName || 'Usuário';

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
                        onPress={() => router.push('/(tabs)/settings' as const)}
                    >
                        <Ionicons name="settings-outline" size={22} color={colors.text} />
                    </Pressable>
                </View>

                <View style={[styles.heroCard, { backgroundColor: colors.primary }]}>
                    <View>
                        <Text style={styles.heroTitle}>Domo CRM</Text>

                        <Text style={styles.heroSubtitle}>
                            Organize clientes, leads, oportunidades, atividades e vendas em um fluxo comercial completo.
                        </Text>
                    </View>

                    <Ionicons name="briefcase-outline" size={54} color="#111111" />
                </View>

                <Text style={[styles.sectionTitle, { color: colors.text }]}>
                    Próximas etapas
                </Text>

                <View style={styles.grid}>
                    <Pressable style={[styles.menuCard, { backgroundColor: colors.card }]}>
                        <View style={[styles.iconBox, { backgroundColor: colors.input }]}>
                            <Ionicons name="people-outline" size={28} color={colors.primary} />
                        </View>

                        <Text style={[styles.menuTitle, { color: colors.text }]}>
                            Clientes
                        </Text>

                        <Text style={[styles.menuDescription, { color: colors.textSecondary }]}>
                            Primeiro cadastro comercial do CRM
                        </Text>
                    </Pressable>

                    <Pressable style={[styles.menuCard, { backgroundColor: colors.card }]}>
                        <View style={[styles.iconBox, { backgroundColor: colors.input }]}>
                            <Ionicons name="person-add-outline" size={28} color={colors.primary} />
                        </View>

                        <Text style={[styles.menuTitle, { color: colors.text }]}>
                            Leads
                        </Text>

                        <Text style={[styles.menuDescription, { color: colors.textSecondary }]}>
                            Entrada de novos interessados
                        </Text>
                    </Pressable>

                    <Pressable style={[styles.menuCard, { backgroundColor: colors.card }]}>
                        <View style={[styles.iconBox, { backgroundColor: colors.input }]}>
                            <Ionicons name="trending-up-outline" size={28} color={colors.primary} />
                        </View>

                        <Text style={[styles.menuTitle, { color: colors.text }]}>
                            Oportunidades
                        </Text>

                        <Text style={[styles.menuDescription, { color: colors.textSecondary }]}>
                            Funil e negociação comercial
                        </Text>
                    </Pressable>

                    <Pressable style={[styles.menuCard, { backgroundColor: colors.card }]}>
                        <View style={[styles.iconBox, { backgroundColor: colors.input }]}>
                            <Ionicons name="calendar-outline" size={28} color={colors.primary} />
                        </View>

                        <Text style={[styles.menuTitle, { color: colors.text }]}>
                            Atividades
                        </Text>

                        <Text style={[styles.menuDescription, { color: colors.textSecondary }]}>
                            Agenda, tarefas e follow-ups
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