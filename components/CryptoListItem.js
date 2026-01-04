import React from 'react';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';

export default function CryptoListItem({ coin, onPress }) {
    const isPositive = coin.price_change_percentage_24h >= 0;

    return (
        <Pressable style={styles.container} onPress={onPress}>
            <View style={styles.left}>
                <Text style={styles.rank}>{coin.market_cap_rank}</Text>
                <Image source={{ uri: coin.image }} style={styles.image} />
                <View style={styles.titlesWrapper}>
                    <Text style={styles.name}>{coin.name}</Text>
                    <Text style={styles.symbol}>{coin.symbol.toUpperCase()}</Text>
                </View>
            </View>
            <View style={styles.right}>
                <Text style={styles.price}>
                    ${coin.current_price.toLocaleString()}
                </Text>
                <Text style={[styles.change, { color: isPositive ? '#4CAF50' : '#F44336' }]}>
                    {isPositive ? '+' : ''}{coin.price_change_percentage_24h.toFixed(2)}%
                </Text>
            </View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 16,
        paddingVertical: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: '#333',
    },
    left: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    rank: {
        color: '#888',
        marginRight: 8,
        fontWeight: 'bold',
        width: 20,
    },
    image: {
        height: 32,
        width: 32,
        marginRight: 8,
        borderRadius: 16,
    },
    titlesWrapper: {
        flexDirection: 'column',
    },
    name: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    symbol: {
        color: '#888',
        fontSize: 14,
        textTransform: 'uppercase',
    },
    right: {
        alignItems: 'flex-end',
    },
    price: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    change: {
        fontSize: 14,
        marginTop: 2,
    },
});
