import { useState, useEffect } from 'react';
import { StyleSheet, FlatList, ActivityIndicator, RefreshControl, Dimensions, View } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { SafeAreaView } from 'react-native-safe-area-context';
import { fetchMarketData } from '@/src/services/cryptoApi';
import CryptoListItem from '@/components/CryptoListItem';
import { LineChart } from 'react-native-chart-kit';

export default function MarketScreen() {
    const [coins, setCoins] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const loadMarket = async () => {
        const data = await fetchMarketData();
        setCoins(data);
        setLoading(false);
    };

    useEffect(() => {
        loadMarket();
        // Auto-refresh every 60 seconds
        const interval = setInterval(loadMarket, 60000);
        return () => clearInterval(interval);
    }, []);

    const onRefresh = async () => {
        setRefreshing(true);
        await loadMarket();
        setRefreshing(false);
    };

    return (
        <SafeAreaView style={styles.container}>
            <ThemedView style={styles.header}>
                <ThemedText type="title">Market</ThemedText>
            </ThemedView>

            <View style={styles.chartContainer}>
                <ThemedText type="subtitle" style={styles.chartTitle}>Global Trend (7d)</ThemedText>
                <LineChart
                    data={{
                        labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
                        datasets: [
                            {
                                data: [
                                    Math.random() * 100,
                                    Math.random() * 100,
                                    Math.random() * 100,
                                    Math.random() * 100,
                                    Math.random() * 100,
                                    Math.random() * 100,
                                    Math.random() * 100
                                ]
                            }
                        ]
                    }}
                    width={Dimensions.get("window").width - 32} // from react-native
                    height={180}
                    yAxisLabel="$"
                    yAxisSuffix="k"
                    yAxisInterval={1} // optional, defaults to 1
                    chartConfig={{
                        backgroundColor: "#151C24",
                        backgroundGradientFrom: "#151C24",
                        backgroundGradientTo: "#0B0E14",
                        decimalPlaces: 0,
                        color: (opacity = 1) => `rgba(59, 130, 246, ${opacity})`, // #3B82F6
                        labelColor: (opacity = 1) => `rgba(148, 163, 184, ${opacity})`, // #94A3B8
                        style: {
                            borderRadius: 16
                        },
                        propsForDots: {
                            r: "4",
                            strokeWidth: "2",
                            stroke: "#3B82F6"
                        }
                    }}
                    bezier
                    style={{
                        marginVertical: 8,
                        borderRadius: 16
                    }}
                />
            </View>

            {loading ? (
                <ActivityIndicator size="large" color="#3B82F6" style={{ marginTop: 20 }} />
            ) : (
                <FlatList
                    data={coins}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <CryptoListItem coin={item} onPress={() => { }} />
                    )}
                    refreshControl={
                        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#fff" />
                    }
                    contentContainerStyle={styles.listContent}
                />
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0B0E14',
    },
    header: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        backgroundColor: '#0B0E14',
        borderBottomWidth: 1,
        borderBottomColor: '#1F2937',
    },
    chartContainer: {
        alignItems: 'center',
        marginBottom: 10,
        paddingTop: 10,
        backgroundColor: '#0B0E14',
    },
    chartTitle: {
        alignSelf: 'flex-start',
        paddingHorizontal: 16,
        marginBottom: 8,
        color: '#94A3B8',
        fontSize: 14,
        fontWeight: '600',
    },
    listContent: {
        paddingBottom: 20,
    }
});
