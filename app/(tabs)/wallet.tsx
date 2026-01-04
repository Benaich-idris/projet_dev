import { useState, useEffect, useContext } from 'react';
import { StyleSheet, TextInput, Pressable, View, ActivityIndicator, Alert, ScrollView, RefreshControl } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { SafeAreaView } from 'react-native-safe-area-context';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { UserContext } from '@/src/context/UserContext';
import { db } from '@/src/config/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { fetchMarketData } from '@/src/services/cryptoApi';
import { Link } from 'expo-router';

// Map coin IDs to their display symbols and names
const SUPPORTED_COINS = [
    { id: 'bitcoin', symbol: 'BTC', name: 'Bitcoin' },
    { id: 'ethereum', symbol: 'ETH', name: 'Ethereum' },
    { id: 'solana', symbol: 'SOL', name: 'Solana' },
    { id: 'binancecoin', symbol: 'BNB', name: 'BNB' },
    { id: 'ripple', symbol: 'XRP', name: 'XRP' }
];

export default function WalletScreen() {
    const { user, loading: authLoading } = useContext(UserContext);
    const [holdings, setHoldings] = useState<Record<string, string>>({}); // { 'bitcoin': '0.5' }
    const [prices, setPrices] = useState<Record<string, number>>({});
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [saving, setSaving] = useState(false);

    const loadData = async () => {
        try {
            // 1. Fetch Market Prices
            const marketData = await fetchMarketData();
            const newPrices: Record<string, number> = {};
            marketData.forEach((coin: any) => {
                newPrices[coin.id] = coin.current_price;
            });
            setPrices(newPrices);

            // 2. Fetch User Holdings if logged in
            if (user) {
                console.log("Fetching portfolio for user:", user.uid);
                const docRef = doc(db, 'users', user.uid);
                const docSnap = await getDoc(docRef);

                if (docSnap.exists()) {
                    console.log("Found portfolio data:", docSnap.data().portfolio);
                    setHoldings(docSnap.data().portfolio || {});
                } else {
                    console.log("No portfolio document found.");
                    setHoldings({});
                }
            } else {
                setHoldings({});
            }
        } catch (error) {
            console.error("Error loading wallet data:", error);
            Alert.alert("Error", "Failed to load portfolio data.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!authLoading) {
            loadData();
        }
    }, [user, authLoading]);

    const onRefresh = async () => {
        setRefreshing(true);
        await loadData();
        setRefreshing(false);
    };

    const handleSave = async () => {
        if (!user) return;
        setSaving(true);
        console.log("Saving portfolio:", holdings);
        try {
            await setDoc(doc(db, 'users', user.uid), {
                portfolio: holdings
            }, { merge: true });
            console.log("Save success!");
            Alert.alert("Success", "Portfolio updated!");
        } catch (error) {
            console.error("Error saving portfolio:", error);
            Alert.alert("Error", "Failed to save portfolio.");
        } finally {
            setSaving(false);
        }
    };

    const updateHolding = (coinId: string, value: string) => {
        setHoldings(prev => ({
            ...prev,
            [coinId]: value
        }));
    };

    const calculateTotal = () => {
        let total = 0;
        SUPPORTED_COINS.forEach(coin => {
            const qty = parseFloat(holdings[coin.id] || '0');
            const price = prices[coin.id] || 0;
            if (!isNaN(qty)) {
                total += qty * price;
            }
        });
        return total;
    };

    const totalValue = calculateTotal();

    if (authLoading || loading) {
        return (
            <SafeAreaView style={styles.container}>
                <ActivityIndicator size="large" color="#007AFF" style={{ marginTop: 50 }} />
            </SafeAreaView>
        );
    }

    if (!user) {
        return (
            <SafeAreaView style={styles.container}>
                <ThemedView style={styles.centerContent}>
                    <ThemedText type="title" style={{ marginBottom: 16 }}>My Portfolio</ThemedText>
                    <ThemedText style={styles.subtitle}>Track your assets</ThemedText>
                    <ThemedText style={styles.description}>
                        Log in to manage your crypto portfolio and track your total wealth in real-time.
                    </ThemedText>
                    <Link href="/auth/login" asChild>
                        <Pressable style={styles.button}>
                            <ThemedText style={styles.buttonText}>Log In to Start</ThemedText>
                        </Pressable>
                    </Link>
                </ThemedView>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <ThemedView style={styles.header}>
                <ThemedText type="title">Portfolio</ThemedText>
                <Pressable onPress={handleSave} disabled={saving}>
                    {saving ? <ActivityIndicator color="#007AFF" /> : <ThemedText style={styles.saveText}>Save</ThemedText>}
                </Pressable>
            </ThemedView>

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#fff" />}
            >
                <ThemedView style={styles.balanceCard}>
                    <ThemedText style={styles.balanceLabel}>Total Balance</ThemedText>
                    <ThemedText style={styles.balanceValue}>
                        ${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </ThemedText>
                </ThemedView>

                <ThemedView style={styles.assetsList}>
                    <ThemedText type="subtitle" style={styles.assetsTitle}>Your Assets</ThemedText>

                    {SUPPORTED_COINS.map(coin => {
                        const price = prices[coin.id] || 0;
                        const qty = holdings[coin.id] || '';
                        const value = (parseFloat(qty) || 0) * price;

                        return (
                            <ThemedView key={coin.id} style={styles.assetRow}>
                                <View style={styles.assetInfo}>
                                    <ThemedText style={styles.assetSymbol}>{coin.symbol}</ThemedText>
                                    <ThemedText style={styles.assetPrice}>
                                        ${price.toLocaleString()}
                                    </ThemedText>
                                </View>

                                <View style={styles.assetInputContainer}>
                                    <TextInput
                                        style={styles.input}
                                        placeholder="0"
                                        placeholderTextColor="#555"
                                        keyboardType="numeric"
                                        value={qty}
                                        onChangeText={(text) => updateHolding(coin.id, text)}
                                    />
                                    <ThemedText style={styles.assetValue}>
                                        ${value.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                                    </ThemedText>
                                </View>
                            </ThemedView>
                        );
                    })}
                </ThemedView>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0B0E14',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 10,
        backgroundColor: '#0B0E14',
        borderBottomWidth: 1,
        borderBottomColor: '#1F2937',
    },
    saveText: {
        color: '#3B82F6',
        fontWeight: 'bold',
        fontSize: 16,
    },
    scrollContent: {
        padding: 16,
    },
    centerContent: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
    },
    balanceCard: {
        padding: 24,
        backgroundColor: '#151C24',
        borderRadius: 24,
        marginBottom: 24,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#2A303C',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 4,
    },
    balanceLabel: {
        color: '#94A3B8',
        fontSize: 14,
        marginBottom: 8,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    balanceValue: {
        fontSize: 42,
        fontWeight: 'bold',
        color: '#F8FAFC',
    },
    assetsList: {
        gap: 16,
    },
    assetsTitle: {
        marginBottom: 12,
        fontSize: 18,
        fontWeight: '600',
        color: '#F8FAFC',
    },
    assetRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        backgroundColor: '#151C24',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#2A303C',
    },
    assetInfo: {
        flex: 1,
    },
    assetSymbol: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#F8FAFC',
    },
    assetPrice: {
        color: '#64748B',
        fontSize: 13,
        marginTop: 4,
    },
    assetInputContainer: {
        alignItems: 'flex-end',
        width: 140,
    },
    input: {
        color: '#F8FAFC',
        fontSize: 20,
        fontWeight: '600',
        padding: 8,
        textAlign: 'right',
        width: '100%',
        backgroundColor: '#0B0E14',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#2A303C',
        marginBottom: 6,
    },
    assetValue: {
        color: '#3B82F6',
        fontSize: 13,
        fontWeight: 'bold',
    },
    subtitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 8,
        color: '#F8FAFC',
    },
    description: {
        textAlign: 'center',
        color: '#94A3B8',
        marginBottom: 32,
        lineHeight: 22,
    },
    button: {
        backgroundColor: '#3B82F6',
        paddingHorizontal: 32,
        paddingVertical: 12,
        borderRadius: 24,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
