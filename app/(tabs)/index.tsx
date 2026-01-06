import { useState, useEffect } from 'react';
import { StyleSheet, FlatList, ActivityIndicator, RefreshControl } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { SafeAreaView } from 'react-native-safe-area-context';
import { fetchNews } from '@/src/services/newsApi';
import NewsCard from '@/components/NewsCard';

export default function HomeScreen() {
  const [news, setNews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const router = useRouter();

  const loadNews = async () => {
    const data = await fetchNews();
    setNews(data);
    setLoading(false);
  };

  useEffect(() => {
    loadNews();
    // Auto-refresh every 60 seconds
    const interval = setInterval(loadNews, 60000);
    return () => clearInterval(interval);
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadNews();
    setRefreshing(false);
  };

  const handlePress = (article: any) => {
    router.push({
      pathname: "/news/[id]",
      params: {
        id: article.id,
        title: article.title,
        source: article.source,
        image: article.image,
        published_at: article.published_at,
        content: article.content
      }
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ThemedView style={styles.header}>
        <ThemedText type="title">Crypto News</ThemedText>
      </ThemedView>

      {loading ? (
        <ActivityIndicator size="large" color="#fff" style={{ marginTop: 20 }} />
      ) : (
        <FlatList
          data={news}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <NewsCard article={item} onPress={() => handlePress(item)} />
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
  listContent: {
    paddingBottom: 20,
  }
});
