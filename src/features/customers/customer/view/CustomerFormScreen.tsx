// src/features/customers/view/CustomerFormScreen.tsx

import { Ionicons } from '@expo/vector-icons';
import { zodResolver } from '@hookform/resolvers/zod';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import {
    ActivityIndicator,
    Pressable,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    View,
} from 'react-native';

import { AppButton } from '@/src/components/ui/AppButton';
import { AppInput } from '@/src/components/ui/AppInput';
import { CustomerFormData, customerSchema } from '@/src/features/customers/customer/schema/customer.schema';
import { useCustomerViewModel } from '@/src/features/customers/customer/viewmodel/useCustomerViewModel';
import { useThemeStore } from '@/src/stores/theme.store';
import { darkTheme, lightTheme } from '@/src/theme/colors';

export default function CustomerFormScreen() {
    const { id } = useLocalSearchParams<{ id?: string }>();

    const isEditing = Boolean(id);

    const { theme } = useThemeStore();
    const colors = theme === 'dark' ? darkTheme : lightTheme;

    const {
        loading,
        findCustomerById,
        createCustomer,
        updateCustomer,
    } = useCustomerViewModel();

    const {
        control,
        handleSubmit,
        reset,
        watch,
        setValue,
        formState: { errors, isSubmitting },
    } = useForm<CustomerFormData>({
        resolver: zodResolver(customerSchema),
        defaultValues: {
            name: '',
            fantasyName: '',
            type: 'company',
            document: '',
            email: '',
            phone: '',
            whatsapp: '',
            website: '',
            creditLimit: '',
            notes: '',
            active: true,
        },
    });

    const type = watch('type');
    const active = watch('active');

    useEffect(() => {
        async function loadCustomer() {
            if (!id) return;

            const customer = await findCustomerById(String(id));

            if (!customer) return;

            reset({
                name: customer.name,
                fantasyName: customer.fantasyName ?? '',
                type: customer.type,
                document: customer.document ?? '',
                email: customer.email ?? '',
                phone: customer.phone ?? '',
                whatsapp: customer.whatsapp ?? '',
                website: customer.website ?? '',
                segmentId: customer.segmentId ?? '',
                statusId: customer.statusId ?? '',
                creditLimit: String(customer.creditLimit ?? ''),
                notes: customer.notes ?? '',
                active: customer.active,
            });
        }

        loadCustomer();
    }, [id]);

    async function onSubmit(data: CustomerFormData) {
        if (isEditing && id) {
            await updateCustomer(String(id), data);
        } else {
            await createCustomer(data);
        }

        router.back();
    }

    if (loading && isEditing) {
        return (
            <View
                style={[
                    styles.loadingContainer,
                    { backgroundColor: colors.background },
                ]}
            >
                <ActivityIndicator color={colors.primary} size="large" />
            </View>
        );
    }

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.content}
            >
                <View style={styles.header}>
                    <Pressable
                        style={[styles.backButton, { backgroundColor: colors.input }]}
                        onPress={() => router.back()}
                    >
                        <Ionicons name="arrow-back" size={22} color={colors.text} />
                    </Pressable>

                    <View style={styles.headerTextArea}>
                        <Text style={[styles.title, { color: colors.text }]}>
                            {isEditing ? 'Editar cliente' : 'Novo cliente'}
                        </Text>

                        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                            {isEditing
                                ? 'Atualize os dados comerciais'
                                : 'Cadastre um novo cliente no CRM'}
                        </Text>
                    </View>
                </View>

                <View style={[styles.card, { backgroundColor: colors.card }]}>
                    <Text style={[styles.sectionTitle, { color: colors.text }]}>
                        Dados principais
                    </Text>

                    <Controller
                        control={control}
                        name="name"
                        render={({ field: { value, onChange } }) => (
                            <AppInput
                                label="Nome"
                                placeholder="Nome do cliente"
                                value={value}
                                onChangeText={onChange}
                                error={errors.name?.message}
                            />
                        )}
                    />

                    <Controller
                        control={control}
                        name="fantasyName"
                        render={({ field: { value, onChange } }) => (
                            <AppInput
                                label="Nome fantasia"
                                placeholder="Nome fantasia"
                                value={value}
                                onChangeText={onChange}
                                error={errors.fantasyName?.message}
                            />
                        )}
                    />

                    <Text style={[styles.label, { color: colors.text }]}>Tipo</Text>

                    <View style={styles.typeRow}>
                        <Pressable
                            style={[
                                styles.typeButton,
                                {
                                    backgroundColor:
                                        type === 'company' ? colors.primary : colors.input,
                                },
                            ]}
                            onPress={() => setValue('type', 'company')}
                        >
                            <Text
                                style={[
                                    styles.typeText,
                                    { color: type === 'company' ? '#111111' : colors.text },
                                ]}
                            >
                                Empresa
                            </Text>
                        </Pressable>

                        <Pressable
                            style={[
                                styles.typeButton,
                                {
                                    backgroundColor:
                                        type === 'person' ? colors.primary : colors.input,
                                },
                            ]}
                            onPress={() => setValue('type', 'person')}
                        >
                            <Text
                                style={[
                                    styles.typeText,
                                    { color: type === 'person' ? '#111111' : colors.text },
                                ]}
                            >
                                Pessoa
                            </Text>
                        </Pressable>
                    </View>

                    <Controller
                        control={control}
                        name="document"
                        render={({ field: { value, onChange } }) => (
                            <AppInput
                                label={type === 'company' ? 'CNPJ' : 'CPF'}
                                placeholder={type === 'company' ? 'Informe o CNPJ' : 'Informe o CPF'}
                                value={value}
                                onChangeText={onChange}
                                error={errors.document?.message}
                            />
                        )}
                    />
                </View>

                <View style={[styles.card, { backgroundColor: colors.card }]}>
                    <Text style={[styles.sectionTitle, { color: colors.text }]}>
                        Contato
                    </Text>

                    <Controller
                        control={control}
                        name="email"
                        render={({ field: { value, onChange } }) => (
                            <AppInput
                                label="E-mail"
                                placeholder="cliente@email.com"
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
                        name="phone"
                        render={({ field: { value, onChange } }) => (
                            <AppInput
                                label="Telefone"
                                placeholder="Telefone"
                                value={value}
                                onChangeText={onChange}
                                error={errors.phone?.message}
                                keyboardType="phone-pad"
                            />
                        )}
                    />

                    <Controller
                        control={control}
                        name="whatsapp"
                        render={({ field: { value, onChange } }) => (
                            <AppInput
                                label="WhatsApp"
                                placeholder="WhatsApp"
                                value={value}
                                onChangeText={onChange}
                                error={errors.whatsapp?.message}
                                keyboardType="phone-pad"
                            />
                        )}
                    />

                    <Controller
                        control={control}
                        name="website"
                        render={({ field: { value, onChange } }) => (
                            <AppInput
                                label="Website"
                                placeholder="https://site.com"
                                value={value}
                                onChangeText={onChange}
                                error={errors.website?.message}
                                autoCapitalize="none"
                            />
                        )}
                    />
                </View>

                <View style={[styles.card, { backgroundColor: colors.card }]}>
                    <Text style={[styles.sectionTitle, { color: colors.text }]}>
                        Comercial
                    </Text>

                    <Controller
                        control={control}
                        name="creditLimit"
                        render={({ field: { value, onChange } }) => (
                            <AppInput
                                label="Limite de crédito"
                                placeholder="0,00"
                                value={value}
                                onChangeText={onChange}
                                error={errors.creditLimit?.message}
                                keyboardType="decimal-pad"
                            />
                        )}
                    />

                    <Controller
                        control={control}
                        name="notes"
                        render={({ field: { value, onChange } }) => (
                            <AppInput
                                label="Observações"
                                placeholder="Observações sobre o cliente"
                                value={value}
                                onChangeText={onChange}
                                error={errors.notes?.message}
                                multiline
                            />
                        )}
                    />

                    <View style={[styles.activeBox, { backgroundColor: colors.input }]}>
                        <View>
                            <Text style={[styles.activeTitle, { color: colors.text }]}>
                                Cliente ativo
                            </Text>

                            <Text style={[styles.activeSubtitle, { color: colors.textSecondary }]}>
                                Clientes inativos não entram em novos fluxos
                            </Text>
                        </View>

                        <Switch
                            value={active}
                            onValueChange={(value) => setValue('active', value)}
                            thumbColor={colors.primary}
                            trackColor={{
                                false: colors.border,
                                true: colors.primary,
                            }}
                        />
                    </View>
                </View>

                <AppButton
                    title={isEditing ? 'Salvar alterações' : 'Criar cliente'}
                    onPress={handleSubmit(onSubmit)}
                    loading={isSubmitting}
                />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },

    loadingContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },

    content: {
        padding: 10,
        paddingTop: 58,
        paddingBottom: 42,
    },

    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 22,
    },

    backButton: {
        width: 48,
        height: 48,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 14,
    },

    headerTextArea: {
        flex: 1,
    },

    title: {
        fontSize: 27,
        fontWeight: '900',
    },

    subtitle: {
        fontSize: 14,
        marginTop: 4,
    },

    card: {
        borderRadius: 22,
        padding: 18,
        marginBottom: 14,
    },

    sectionTitle: {
        fontSize: 18,
        fontWeight: '900',
        marginBottom: 16,
    },

    label: {
        fontSize: 14,
        fontWeight: '800',
        marginBottom: 10,
    },

    typeRow: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 16,
    },

    typeButton: {
        flex: 1,
        height: 48,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },

    typeText: {
        fontSize: 14,
        fontWeight: '900',
    },

    activeBox: {
        minHeight: 76,
        borderRadius: 18,
        padding: 14,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    activeTitle: {
        fontSize: 15,
        fontWeight: '900',
    },

    activeSubtitle: {
        fontSize: 13,
        marginTop: 4,
        maxWidth: 230,
    },
});