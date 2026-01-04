import { useContext, useState } from 'react';
import { StyleSheet, Pressable, Alert, View, Switch } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link, useRouter } from 'expo-router';
import { UserContext } from '@/src/context/UserContext';
import { ThemeContext } from '@/src/context/ThemeContext';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function ProfileScreen() {
    const { user, logout } = useContext(UserContext);
    const { theme, toggleTheme } = useContext(ThemeContext);
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);
    const router = useRouter();

    const handleLogout = async () => {
        try {
            await logout();
            router.replace('/(tabs)'); // Optional: Redirect or just stay on profile
        } catch (error: any) {
            Alert.alert('Logout Error', error.message);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <ThemedView style={styles.content}>
                <ThemedText type="title">Profile</ThemedText>

                {user ? (
                    <ThemedView style={styles.userInfo}>
                        <IconSymbol name="person.circle.fill" size={80} color="#007AFF" style={{ marginBottom: 16 }} />
                        <ThemedText style={styles.email}>{user.email}</ThemedText>

                        <ThemedView style={styles.settingsList}>
                            <ThemedText style={styles.sectionHeader}>Settings</ThemedText>

                            <View style={styles.settingItem}>
                                <ThemedText>Notifications</ThemedText>
                                <Switch
                                    value={notificationsEnabled}
                                    onValueChange={setNotificationsEnabled}
                                    trackColor={{ false: "#767577", true: "#007AFF" }}
                                    thumbColor={notificationsEnabled ? "#fff" : "#f4f3f4"}
                                />
                            </View>

                            <View style={styles.settingItem}>
                                <ThemedText>Theme ({theme === 'dark' ? 'Dark' : 'Light'})</ThemedText>
                                <Switch
                                    value={theme === 'dark'}
                                    onValueChange={toggleTheme}
                                    trackColor={{ false: "#767577", true: "#007AFF" }}
                                    thumbColor={theme === 'dark' ? "#fff" : "#f4f3f4"}
                                />
                            </View>

                            <Link href="/auth/security" asChild>
                                <Pressable
                                    style={({ pressed }) => [styles.settingItem, pressed && styles.pressed]}
                                >
                                    <ThemedText>Account Security</ThemedText>
                                    <IconSymbol name="chevron.right" size={20} color="#888" />
                                </Pressable>
                            </Link>
                        </ThemedView>

                        <Pressable style={styles.logoutButton} onPress={handleLogout}>
                            <ThemedText style={styles.logoutText}>Log Out</ThemedText>
                        </Pressable>
                    </ThemedView>
                ) : (
                    <ThemedView style={styles.authContainer}>
                        <ThemedText style={styles.subtitle}>Sign in to save articles and sync preferences</ThemedText>
                        <Link href="/auth/login" asChild>
                            <Pressable style={styles.button}>
                                <ThemedText style={styles.buttonText}>Sign In</ThemedText>
                            </Pressable>
                        </Link>
                    </ThemedView>
                )}
            </ThemedView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    content: {
        padding: 16,
        flex: 1,
    },
    authContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    userInfo: {
        flex: 1,
        alignItems: 'center',
        marginTop: 40,
    },
    email: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 40,
    },
    subtitle: {
        marginTop: 8,
        marginBottom: 32,
        color: '#888',
        textAlign: 'center',
    },
    settingsList: {
        width: '100%',
        marginBottom: 40,
    },
    sectionHeader: {
        fontSize: 14,
        color: '#888',
        marginBottom: 10,
        textTransform: 'uppercase',
    },
    settingItem: {
        paddingVertical: 16,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: '#333',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    pressed: {
        opacity: 0.7,
        backgroundColor: '#111',
    },
    button: {
        backgroundColor: '#007AFF',
        paddingHorizontal: 32,
        paddingVertical: 12,
        borderRadius: 24,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    logoutButton: {
        padding: 16,
        width: '100%',
        alignItems: 'center',
    },
    logoutText: {
        color: '#FF3B30',
        fontSize: 16,
        fontWeight: '600',
    }
});
