import React from 'react';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';

export default function NewsCard({ article, onPress }) {
    // Parsing date roughly for display
    const date = new Date(article.published_at).toLocaleDateString();

    return (
        <Pressable style={styles.card} onPress={onPress}>
            <View style={styles.content}>
                <Text style={styles.title} numberOfLines={2}>{article.title}</Text>
                <Text style={styles.summary} numberOfLines={2}>{article.content}</Text>
                <View style={styles.footer}>
                    <Text style={styles.source}>{article.source}</Text>
                    <Text style={styles.date}>{date}</Text>
                </View>
            </View>
            {article.image && (
                <Image source={{ uri: article.image }} style={styles.image} />
            )}
        </Pressable>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#151C24',
        borderRadius: 16,
        padding: 16,
        marginVertical: 8,
        marginHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#2A303C',
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    content: {
        flex: 1,
        marginRight: 16,
        justifyContent: 'center', // Changed from space-between to center or flex-start
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#F8FAFC',
        marginBottom: 8,
        lineHeight: 22,
    },
    summary: {
        fontSize: 14,
        color: '#94A3B8',
        marginBottom: 12,
        lineHeight: 20,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    source: {
        color: '#3B82F6',
        fontSize: 12,
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    date: {
        color: '#64748B',
        fontSize: 12,
    },
    image: {
        width: 100,
        height: 100,
        borderRadius: 12,
        backgroundColor: '#1F2937',
    },
});
