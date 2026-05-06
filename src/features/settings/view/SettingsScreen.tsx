import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    Alert,
    Image,
    Pressable,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    View,
} from 'react-native';
import Toast from 'react-native-toast-message';

import { AppButton } from '@/src/components/ui/AppButton';
import { AppInput } from '@/src/components/ui/AppInput';
import { useAuthStore } from '@/src/features/auth/store/auth.store';
import { useAuthViewModel } from '@/src/features/auth/viewmodel/useAuthViewModel';
import { useThemeStore } from '@/src/stores/theme.store';
import { darkTheme, lightTheme } from '@/src/theme/colors';
import { useSettingsViewModel } from '../viewmodel/useSettingsViewModel';

export default function SettingsScreen() {
    const { theme, toggleTheme } = useThemeStore();
    const { firebaseUser, appUser } = useAuthStore();

    const colors = theme === 'dark' ? darkTheme : lightTheme;

    const { updateUserProfile } = useSettingsViewModel();
    const { logout } = useAuthViewModel();

    const [name, setName] = useState('');
    const [photoURL, setPhotoURL] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setName(appUser?.name ?? firebaseUser?.displayName ?? '');
        setPhotoURL(appUser?.avatarUrl ?? firebaseUser?.photoURL ?? '');
    }, [appUser, firebaseUser]);

    async function handlePickImage() {
        const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (!permission.granted) {
            Toast.show({
                type: 'error',
                text1: 'Permissão necessária',
                text2: 'Permita acesso à galeria.',
            });
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.8,
        });

        if (!result.canceled) {
            setPhotoURL(result.assets[0].uri);
        }
    }

    async function handleSave() {
        try {
            setLoading(true);

            await updateUserProfile({
                displayName: name.trim(),
                photoURL,
            });

            Toast.show({
                type: 'success',
                text1: 'Perfil atualizado com sucesso',
            });
        } catch (error: any) {
            Toast.show({
                type: 'error',
                text1: 'Erro ao atualizar perfil',
                text2: error?.message ?? 'Tente novamente',
            });
        } finally {
            setLoading(false);
        }
    }

    async function handleLogout() {
        Alert.alert('Sair da conta', 'Tem certeza que deseja sair?', [
            {
                text: 'Cancelar',
                style: 'cancel',
            },
            {
                text: 'Sair',
                style: 'destructive',
                onPress: async () => {
                    await logout();
                    router.replace('/');
                },
            },
        ]);
    }

    const displayName = appUser?.name || firebaseUser?.displayName || 'Seu nome';
    const email = appUser?.email || firebaseUser?.email || '';
    const avatarSource = photoURL
        ? { uri: photoURL }
        : require('@/assets/images/default-avatar.png');

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.content}
            >
                <View style={styles.header}>
                    <View>
                        <Text style={[styles.title, { color: colors.text }]}>Perfil</Text>

                        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                            Conta e preferências
                        </Text>
                    </View>

                    <View style={[styles.headerIcon, { backgroundColor: colors.input }]}>
                        <Ionicons name="person-outline" size={24} color={colors.primary} />
                    </View>
                </View>

                <View style={[styles.profileCard, { backgroundColor: colors.card }]}>
                    <Pressable onPress={handlePickImage} style={styles.avatarWrapper}>
                        <Image source={avatarSource} style={styles.avatar} />

                        <View
                            style={[
                                styles.cameraButton,
                                { backgroundColor: colors.primary },
                            ]}
                        >
                            <Ionicons name="camera" size={18} color="#111111" />
                        </View>
                    </Pressable>

                    <View style={styles.profileInfo}>
                        <Text style={[styles.userName, { color: colors.text }]}>
                            {displayName}
                        </Text>

                        <Text
                            style={[styles.userEmail, { color: colors.textSecondary }]}
                            numberOfLines={1}
                        >
                            {email}
                        </Text>

                        <View style={[styles.badge, { backgroundColor: colors.input }]}>
                            <Ionicons
                                name="shield-checkmark-outline"
                                size={15}
                                color={colors.primary}
                            />

                            <Text style={[styles.badgeText, { color: colors.text }]}>
                                {appUser?.active ? 'Conta ativa' : 'Conta'}
                            </Text>
                        </View>
                    </View>
                </View>

                <View style={[styles.card, { backgroundColor: colors.card }]}>
                    <View style={styles.cardHeader}>
                        <View style={[styles.cardIcon, { backgroundColor: colors.input }]}>
                            <Ionicons name="create-outline" size={22} color={colors.primary} />
                        </View>

                        <View>
                            <Text style={[styles.cardTitle, { color: colors.text }]}>
                                Informações pessoais
                            </Text>

                            <Text style={[styles.cardSubtitle, { color: colors.textSecondary }]}>
                                Atualize seus dados básicos
                            </Text>
                        </View>
                    </View>

                    <AppInput
                        label="Nome"
                        placeholder="Informe seu nome"
                        value={name}
                        onChangeText={setName}
                    />

                    <AppInput label="E-mail" value={email} editable={false} />

                    <AppButton
                        title="Salvar alterações"
                        onPress={handleSave}
                        loading={loading}
                    />
                </View>

                <View style={[styles.card, { backgroundColor: colors.card }]}>
                    <View style={styles.cardHeader}>
                        <View style={[styles.cardIcon, { backgroundColor: colors.input }]}>
                            <Ionicons
                                name="color-palette-outline"
                                size={22}
                                color={colors.primary}
                            />
                        </View>

                        <View>
                            <Text style={[styles.cardTitle, { color: colors.text }]}>
                                Preferências
                            </Text>

                            <Text style={[styles.cardSubtitle, { color: colors.textSecondary }]}>
                                Personalize sua experiência
                            </Text>
                        </View>
                    </View>

                    <View style={[styles.preferenceBox, { backgroundColor: colors.input }]}>
                        <View style={styles.preferenceLeft}>
                            <View
                                style={[
                                    styles.preferenceIcon,
                                    { backgroundColor: colors.card },
                                ]}
                            >
                                <Ionicons
                                    name={theme === 'dark' ? 'moon-outline' : 'sunny-outline'}
                                    size={22}
                                    color={colors.primary}
                                />
                            </View>

                            <View style={styles.preferenceTextArea}>
                                <Text style={[styles.preferenceTitle, { color: colors.text }]}>
                                    Tema escuro
                                </Text>

                                <Text
                                    style={[
                                        styles.preferenceSubtitle,
                                        { color: colors.textSecondary },
                                    ]}
                                >
                                    Alternar entre modo dark e light
                                </Text>
                            </View>
                        </View>

                        <Switch
                            value={theme === 'dark'}
                            onValueChange={toggleTheme}
                            thumbColor={colors.primary}
                            trackColor={{
                                false: colors.border,
                                true: colors.primary,
                            }}
                        />
                    </View>
                </View>

                <Pressable
                    style={[
                        styles.logoutButton,
                        {
                            backgroundColor: colors.card,
                            borderColor: colors.danger,
                        },
                    ]}
                    onPress={handleLogout}
                >
                    <View style={[styles.logoutIcon, { backgroundColor: colors.input }]}>
                        <Ionicons name="log-out-outline" size={22} color={colors.danger} />
                    </View>

                    <View style={styles.logoutTextArea}>
                        <Text style={[styles.logoutTitle, { color: colors.danger }]}>
                            Sair da conta
                        </Text>

                        <Text style={[styles.logoutSubtitle, { color: colors.textSecondary }]}>
                            Encerrar sessão neste dispositivo
                        </Text>
                    </View>

                    <Ionicons
                        name="chevron-forward"
                        size={22}
                        color={colors.textSecondary}
                    />
                </Pressable>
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
        paddingBottom: 42,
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

    headerIcon: {
        width: 52,
        height: 52,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
    },

    profileCard: {
        borderRadius: 22,
        padding: 18,
        marginBottom: 14,
        flexDirection: 'row',
        alignItems: 'center',
    },

    avatarWrapper: {
        width: 86,
        height: 86,
    },

    avatar: {
        width: 86,
        height: 86,
        borderRadius: 28,
        backgroundColor: '#2A2A2D',
    },

    cameraButton: {
        position: 'absolute',
        right: -2,
        bottom: -2,
        width: 32,
        height: 32,
        borderRadius: 13,
        alignItems: 'center',
        justifyContent: 'center',
    },

    profileInfo: {
        flex: 1,
        marginLeft: 16,
    },

    userName: {
        fontSize: 22,
        fontWeight: '900',
    },

    userEmail: {
        fontSize: 14,
        marginTop: 4,
    },

    badge: {
        alignSelf: 'flex-start',
        height: 32,
        borderRadius: 12,
        paddingHorizontal: 10,
        marginTop: 12,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },

    badgeText: {
        fontSize: 13,
        fontWeight: '800',
    },

    card: {
        borderRadius: 22,
        padding: 18,
        marginBottom: 14,
    },

    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 18,
    },

    cardIcon: {
        width: 50,
        height: 50,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 14,
    },

    cardTitle: {
        fontSize: 17,
        fontWeight: '900',
    },

    cardSubtitle: {
        fontSize: 13,
        marginTop: 4,
    },

    preferenceBox: {
        minHeight: 76,
        borderRadius: 18,
        padding: 14,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },

    preferenceLeft: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        paddingRight: 12,
    },

    preferenceIcon: {
        width: 46,
        height: 46,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },

    preferenceTextArea: {
        flex: 1,
    },

    preferenceTitle: {
        fontSize: 15,
        fontWeight: '900',
    },

    preferenceSubtitle: {
        fontSize: 13,
        marginTop: 4,
    },

    logoutButton: {
        borderRadius: 22,
        padding: 18,
        borderWidth: 1,
        flexDirection: 'row',
        alignItems: 'center',
    },

    logoutIcon: {
        width: 50,
        height: 50,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 14,
    },

    logoutTextArea: {
        flex: 1,
    },

    logoutTitle: {
        fontSize: 16,
        fontWeight: '900',
    },

    logoutSubtitle: {
        fontSize: 13,
        marginTop: 4,
    },
});