import { useState, useContext } from 'react';
import { StyleSheet, TextInput, Pressable, Alert, View, ActivityIndicator } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useRouter } from 'expo-router';
import { UserContext } from '@/src/context/UserContext';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function SecurityScreen() {
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { changePassword } = useContext(UserContext);
    const router = useRouter();

    const handleUpdate = async () => {
        if (!newPassword || !confirmPassword) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }

        if (newPassword.length < 6) {
            Alert.alert('Error', 'Password must be at least 6 characters');
            return;
        }

        if (newPassword !== confirmPassword) {
            Alert.alert('Error', 'Passwords do not match');
            return;
        }

        setIsLoading(true);
        try {
            await changePassword(newPassword);
            Alert.alert('Success', 'Password updated successfully', [
                { text: 'OK', onPress: () => router.back() }
            ]);
        } catch (error: any) {
            if (error.code === 'auth/requires-recent-login' || error.message.includes('auth/requires-recent-login')) {
                Alert.alert(
                    'Security Check Required',
                    'To change your password, you need to have logged in recently. Please log out and log back in to verify your identity.',
                    [
                        {
                            text: 'Log Out Now',
                            onPress: async () => {
                                // We can use the context logout here if we imported it, 
                                // but simpler to just navigate back or let them handle it.
                                // Ideal: trigger logout via context.
                                // For now, let's just go back to profile or auth screen.
                                router.dismissAll();
                                router.replace('/auth/login');
                            }
                        },
                        { text: 'Cancel', style: 'cancel' }
                    ]
                );
            } else {
                Alert.alert('Update Failed', error.message);
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <ThemedView style={styles.container}>
            <View style={styles.header}>
                <Pressable onPress={() => router.back()} style={styles.backButton}>
                    <IconSymbol name="chevron.left" size={24} color="#007AFF" />
                    <ThemedText style={{ color: '#007AFF', marginLeft: 4 }}>Back</ThemedText>
                </Pressable>
                <ThemedText type="subtitle">Change Password</ThemedText>
                <View style={{ width: 60 }} />
            </View>

            <View style={styles.form}>
                <ThemedText style={styles.label}>New Password</ThemedText>
                <TextInput
                    style={styles.input}
                    placeholder="Enter new password"
                    placeholderTextColor="#666"
                    secureTextEntry
                    value={newPassword}
                    onChangeText={setNewPassword}
                />

                <ThemedText style={styles.label}>Confirm Password</ThemedText>
                <TextInput
                    style={styles.input}
                    placeholder="Confirm new password"
                    placeholderTextColor="#666"
                    secureTextEntry
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                />

                <Pressable
                    style={[styles.button, isLoading && styles.buttonDisabled]}
                    onPress={handleUpdate}
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <ActivityIndicator color="#fff" />
                    ) : (
                        <ThemedText style={styles.buttonText}>Update Password</ThemedText>
                    )}
                </Pressable>

                <ThemedText style={styles.helperText}>
                    Note: You may be required to re-login if your session has expired.
                </ThemedText>
            </View>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 32,
        marginTop: 16,
    },
    backButton: {
        flexDirection: 'row',
        alignItems: 'center',
        width: 60,
    },
    form: {
        gap: 16,
    },
    label: {
        marginBottom: 8,
        fontWeight: 'bold',
    },
    input: {
        backgroundColor: '#1E1E1E',
        color: '#fff',
        padding: 16,
        borderRadius: 12,
        fontSize: 16,
    },
    button: {
        backgroundColor: '#007AFF',
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 16,
    },
    buttonDisabled: {
        opacity: 0.7,
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
    helperText: {
        color: '#888',
        fontSize: 12,
        textAlign: 'center',
        marginTop: 16,
    }
});
