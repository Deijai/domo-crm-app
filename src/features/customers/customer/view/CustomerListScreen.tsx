// src/features/customers/view/CustomerListScreen.tsx

import { Ionicons } from '@expo/vector-icons';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    Pressable,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import { AppInput } from '@/src/components/ui/AppInput';
import { useThemeStore } from '@/src/stores/theme.store';
import { darkTheme, lightTheme } from '@/src/theme/colors';
import { Customer } from '../model/customer.model';
import { useCustomerViewModel } from '../viewmodel/useCustomerViewModel';

export default function CustomerListScreen() {
    const { theme } = useThemeStore();
    const colors = theme === 'dark' ? darkTheme : lightTheme;

    const {
        customers,
        loading,
        refreshing,
        loadingMore,
        search,
        activeFilter,
        loadCustomers,
        refreshCustomers,
        loadMoreCustomers,
        changeSearch,
        changeActiveFilter,
    } = useCustomerViewModel();

    const [localSearch, setLocalSearch] = useState(search);

    useFocusEffect(
        useCallback(() => {
            loadCustomers(true);
        }, [search, activeFilter])
    );

    useEffect(() => {
        const timeout = setTimeout(() => {
            changeSearch(localSearch);
        }, 450);

        return () => clearTimeout(timeout);
    }, [localSearch]);

    function renderItem({ item }: { item: Customer }) {
        return (
            <Pressable
                style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1 }]}
                onPress={() =>
                    router.push({
                        pathname: '/(tabs)/customers/form',
                        params: { id: item.id },
                    } as never)
                }
            >
                <View style={styles.cardHeader}>
                    <View style={[styles.avatarBox, { backgroundColor: colors.input }]}>
                        <Ionicons name="business-outline" size={24} color={colors.primary} />
                    </View>

                    <View style={styles.cardInfo}>
                        <Text style={[styles.customerName, { color: colors.text }]}>
                            {item.name}
                        </Text>

                        <Text
                            style={[styles.customerEmail, { color: colors.textSecondary }]}
                            numberOfLines={1}
                        >
                            {item.email || item.phone || 'Sem contato informado'}
                        </Text>
                    </View>

                    <Ionicons
                        name="chevron-forward"
                        size={22}
                        color={colors.textSecondary}
                    />
                </View>

                <View style={styles.metaRow}>
                    <View style={[styles.badge, { backgroundColor: colors.input }]}>
                        <Text style={[styles.badgeText, { color: colors.text }]}>
                            {item.type === 'company' ? 'Empresa' : 'Pessoa'}
                        </Text>
                    </View>

                    <View style={[styles.badge, { backgroundColor: colors.input }]}>
                        <Text
                            style={[
                                styles.badgeText,
                                { color: item.active ? colors.primary : colors.danger },
                            ]}
                        >
                            {item.active ? 'Ativo' : 'Inativo'}
                        </Text>
                    </View>
                </View>
            </Pressable>
        );
    }

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <View style={styles.header}>
                <View>
                    <Text style={[styles.title, { color: colors.text }]}>Clientes</Text>

                    <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                        Gerencie sua carteira comercial
                    </Text>
                </View>

                <Pressable
                    style={[styles.addButton, { backgroundColor: colors.primary }]}
                    onPress={() => router.push('/(tabs)/customers/form' as never)}
                >
                    <Ionicons name="add" size={28} color="#111111" />
                </Pressable>
            </View>

            <View style={styles.searchArea}>
                <AppInput
                    placeholder="Buscar cliente..."
                    value={localSearch}
                    onChangeText={setLocalSearch}
                />
            </View>

            <View style={styles.filters}>
                <Pressable
                    style={[
                        styles.filterButton,
                        {
                            backgroundColor:
                                activeFilter === true ? colors.primary : colors.card,
                        },
                    ]}
                    onPress={() => changeActiveFilter(true)}
                >
                    <Text
                        style={[
                            styles.filterText,
                            { color: activeFilter === true ? '#111111' : colors.text },
                        ]}
                    >
                        Ativos
                    </Text>
                </Pressable>

                <Pressable
                    style={[
                        styles.filterButton,
                        {
                            backgroundColor:
                                activeFilter === false ? colors.primary : colors.card,
                        },
                    ]}
                    onPress={() => changeActiveFilter(false)}
                >
                    <Text
                        style={[
                            styles.filterText,
                            { color: activeFilter === false ? '#111111' : colors.text },
                        ]}
                    >
                        Inativos
                    </Text>
                </Pressable>

                <Pressable
                    style={[
                        styles.filterButton,
                        {
                            backgroundColor:
                                activeFilter === null ? colors.primary : colors.card,
                        },
                    ]}
                    onPress={() => changeActiveFilter(null)}
                >
                    <Text
                        style={[
                            styles.filterText,
                            { color: activeFilter === null ? '#111111' : colors.text },
                        ]}
                    >
                        Todos
                    </Text>
                </Pressable>
            </View>

            {loading && customers.length === 0 ? (
                <View style={styles.loadingArea}>
                    <ActivityIndicator color={colors.primary} size="large" />
                </View>
            ) : (
                <FlatList
                    data={customers}
                    keyExtractor={(item) => item.id}
                    renderItem={renderItem}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.listContent}
                    refreshing={refreshing}
                    onRefresh={refreshCustomers}
                    onEndReached={loadMoreCustomers}
                    onEndReachedThreshold={0.3}
                    ListFooterComponent={
                        loadingMore ? (
                            <View style={styles.footerLoading}>
                                <ActivityIndicator color={colors.primary} />
                            </View>
                        ) : null
                    }
                    ListEmptyComponent={
                        <View style={styles.emptyArea}>
                            <Ionicons
                                name="people-outline"
                                size={46}
                                color={colors.textSecondary}
                            />

                            <Text style={[styles.emptyTitle, { color: colors.text }]}>
                                Nenhum cliente encontrado
                            </Text>

                            <Text
                                style={[styles.emptySubtitle, { color: colors.textSecondary }]}
                            >
                                Cadastre seu primeiro cliente para iniciar o CRM.
                            </Text>
                        </View>
                    }
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 24,
        paddingTop: 58,
    },

    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 22,
    },

    title: {
        fontSize: 30,
        fontWeight: '900',
    },

    subtitle: {
        fontSize: 14,
        marginTop: 4,
    },

    addButton: {
        width: 52,
        height: 52,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
    },

    searchArea: {
        marginBottom: 12,
    },

    filters: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 16,
    },

    filterButton: {
        height: 42,
        borderRadius: 14,
        paddingHorizontal: 18,
        alignItems: 'center',
        justifyContent: 'center',
    },

    filterText: {
        fontSize: 14,
        fontWeight: '800',
    },

    listContent: {
        paddingBottom: 120,
    },

    card: {
        borderRadius: 22,
        padding: 16,
        marginBottom: 12,
    },

    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    avatarBox: {
        width: 52,
        height: 52,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 14,
    },

    cardInfo: {
        flex: 1,
    },

    customerName: {
        fontSize: 17,
        fontWeight: '900',
    },

    customerEmail: {
        fontSize: 13,
        marginTop: 4,
    },

    metaRow: {
        flexDirection: 'row',
        gap: 8,
        marginTop: 14,
    },

    badge: {
        height: 32,
        borderRadius: 12,
        paddingHorizontal: 10,
        justifyContent: 'center',
    },

    badgeText: {
        fontSize: 12,
        fontWeight: '800',
    },

    loadingArea: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },

    footerLoading: {
        paddingVertical: 24,
    },

    emptyArea: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 80,
    },

    emptyTitle: {
        fontSize: 18,
        fontWeight: '900',
        marginTop: 14,
    },

    emptySubtitle: {
        fontSize: 14,
        textAlign: 'center',
        marginTop: 6,
        lineHeight: 20,
    },
});