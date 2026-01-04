import { useLocalSearchParams, Stack } from 'expo-router';
import { StyleSheet, ScrollView, Image, TouchableOpacity, Share } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { SafeAreaView } from 'react-native-safe-area-context';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function ArticleDetailScreen() {
    const params = useLocalSearchParams();
    const { title, source, image, content, published_at } = params;

    const onShare = async () => {
        try {
            await Share.share({
                message: `${title} - Read more on CryptoNews`,
            });
        } catch (error) {
            alert(error.message);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <Stack.Screen options={{
                headerShown: true,
                title: '',
                headerTintColor: '#fff',
                headerStyle: { backgroundColor: '#000' },
                headerRight: () => (
                    <TouchableOpacity onPress={onShare}>
                        <IconSymbol name="square.and.arrow.up" size={24} color="#fff" />
                    </TouchableOpacity>
                )
            }} />

            <ScrollView contentContainerStyle={styles.content}>
                {image && <Image source={{ uri: image }} style={styles.image} />}

                <ThemedView style={styles.body}>
                    <ThemedText type="title" style={styles.title}>{title}</ThemedText>

                    <ThemedView style={styles.meta}>
                        <ThemedText style={styles.source}>{source}</ThemedText>
                        <ThemedText style={styles.date}>{new Date(published_at).toLocaleDateString()}</ThemedText>
                    </ThemedView>

                    <ThemedText style={styles.text}>
                        {content || "No content available for this article."}
                    </ThemedText>
                </ThemedView>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    content: {
        paddingBottom: 40,
    },
    image: {
        width: '100%',
        height: 250,
        backgroundColor: '#1E1E1E',
    },
    body: {
        padding: 20,
    },
    title: {
        fontSize: 24,
        marginBottom: 16,
        lineHeight: 32,
    },
    meta: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 24,
        paddingBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#333',
    },
    source: {
        color: '#007AFF',
        fontWeight: 'bold',
    },
    date: {
        color: '#888',
    },
    text: {
        fontSize: 18,
        lineHeight: 28,
        color: '#ddd',
    },
});
