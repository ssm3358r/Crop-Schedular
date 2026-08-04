import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { VideoCard } from '@/components/home/VideoCard';
import type { VideoItem } from '@/components/home/types';
import { colors } from '@/constants/colors';
import type { FrontendVideo } from '@/types/video';
import { fetchVideos } from '@/utils/videos';

function mapToCard(video: FrontendVideo): VideoItem {
  return {
    id: video.id,
    title: video.title,
    description: video.description,
    category: video.category,
    duration: video.duration,
    color: video.color,
    views: video.views,
    thumbnailUrl: video.thumbnailUrl,
    videoUrl: video.videoUrl,
    language: video.language,
    relatedCrop: video.relatedCrop,
    uploadedAt: video.uploadedAt,
  };
}

export default function LearningCenterScreen() {
  const [videos, setVideos] = useState<FrontendVideo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function loadVideos() {
      try {
        setLoading(true);
        const nextVideos = await fetchVideos();
        if (isMounted) {
          setVideos(nextVideos);
        }
      } catch {
        // The learning center is optional content. Keep the screen usable when
        // the API is temporarily unreachable instead of surfacing an unhandled
        // Axios rejection in React Native's error overlay.
        if (isMounted) {
          setVideos([]);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadVideos();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.titleBlock}>
            <Text style={styles.eyebrow}>FPS Learning Center</Text>
            <Text style={styles.title}>Watch expert farming videos</Text>
            <Text style={styles.subtitle}>Crop guidance, disease control, nutrition tips, and product demos from your admin team.</Text>
          </View>
          <View style={styles.heroBadge}>
            <MaterialCommunityIcons name="play-box-multiple-outline" size={30} color={colors.primary} />
          </View>
        </View>

        {loading ? (
          <View style={styles.loaderWrap}>
            <ActivityIndicator size="large" color={colors.primary} />
            <Text style={styles.loaderText}>Loading latest videos...</Text>
          </View>
        ) : videos.length ? (
          <View style={styles.videoList}>
            {videos.map((video) => (
              <VideoCard key={video.id} item={mapToCard(video)} onPress={() => router.push(`/video-player?id=${video.id}`)} />
            ))}
          </View>
        ) : (
          <View style={styles.emptyCard}>
            <MaterialCommunityIcons name="video-off-outline" size={34} color={colors.muted} />
            <Text style={styles.emptyTitle}>No videos available yet</Text>
            <Text style={styles.emptyText}>When admin uploads videos, they will appear here automatically.</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 32,
  },
  header: {
    backgroundColor: colors.card,
    borderColor: colors.line,
    borderRadius: 28,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 16,
    marginBottom: 24,
    padding: 20,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 4,
  },
  titleBlock: {
    flex: 1,
  },
  eyebrow: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  title: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '900',
    lineHeight: 30,
    marginTop: 8,
  },
  subtitle: {
    color: colors.muted,
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 21,
    marginTop: 8,
  },
  heroBadge: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: colors.mint,
    borderRadius: 22,
    height: 54,
    justifyContent: 'center',
    width: 54,
  },
  loaderWrap: {
    alignItems: 'center',
    paddingVertical: 44,
  },
  loaderText: {
    color: colors.muted,
    fontSize: 14,
    fontWeight: '700',
    marginTop: 12,
  },
  videoList: {
    gap: 14,
  },
  emptyCard: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.line,
    borderRadius: 24,
    borderWidth: 1,
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  emptyTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '900',
    marginTop: 12,
  },
  emptyText: {
    color: colors.muted,
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 21,
    marginTop: 8,
    textAlign: 'center',
  },
});
