import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { VideoView, useVideoPlayer } from 'expo-video';

import { colors } from '@/constants/colors';
import type { FrontendVideo } from '@/types/video';
import { fetchVideoById, formatVideoDate, formatViews } from '@/utils/videos';

export default function VideoPlayerScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const [video, setVideo] = useState<FrontendVideo | null>(null);
  const [loading, setLoading] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadVideo() {
      if (!id) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setIsPlaying(false);
        const nextVideo = await fetchVideoById(id);
        if (isMounted) {
          setVideo(nextVideo);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadVideo();

    return () => {
      isMounted = false;
    };
  }, [id]);

  const playVideo = () => {
    if (!video?.videoUrl) {
      Alert.alert('Video unavailable', 'This video does not have a playable URL yet.');
      return;
    }

    setIsPlaying(true);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <MaterialCommunityIcons name="arrow-left" size={20} color={colors.primary} />
          <Text style={styles.backText}>Back</Text>
        </Pressable>

        {loading ? (
          <View style={styles.loaderWrap}>
            <ActivityIndicator size="large" color={colors.primary} />
            <Text style={styles.loaderText}>Opening video...</Text>
          </View>
        ) : !video ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>Video not found</Text>
            <Text style={styles.emptyText}>This video may have been removed from the library.</Text>
          </View>
        ) : (
          <>
            <View style={styles.heroCard}>
              <View style={[styles.heroThumb, { backgroundColor: video.color }]}> 
                {isPlaying ? (
                  <InAppVideoPlayer source={video.videoUrl} />
                ) : video.thumbnailUrl ? (
                  <Image source={video.thumbnailUrl} contentFit="cover" style={styles.heroImage} />
                ) : null}
                {!isPlaying ? (
                  <>
                    <View style={styles.heroOverlay} />
                    <Pressable style={styles.playFab} onPress={playVideo}>
                      <MaterialCommunityIcons name="play" size={28} color="#FFFFFF" />
                    </Pressable>
                    <View style={styles.durationPill}>
                      <Text style={styles.durationText}>{video.duration}</Text>
                    </View>
                  </>
                ) : null}
              </View>

              <View style={styles.copyBlock}>
                <Text style={styles.category}>{video.category}</Text>
                <Text style={styles.title}>{video.title}</Text>
                <Text style={styles.description}>{video.description}</Text>

                <View style={styles.metaWrap}>
                  <View style={styles.metaChip}>
                    <MaterialCommunityIcons name="chart-line" size={16} color={colors.primary} />
                    <Text style={styles.metaText}>{formatViews(video.views)}</Text>
                  </View>
                  <View style={styles.metaChip}>
                    <MaterialCommunityIcons name="sprout" size={16} color={colors.primary} />
                    <Text style={styles.metaText}>{video.relatedCrop}</Text>
                  </View>
                  <View style={styles.metaChip}>
                    <MaterialCommunityIcons name="calendar-month-outline" size={16} color={colors.primary} />
                    <Text style={styles.metaText}>{formatVideoDate(video.publishedAt || video.uploadedAt)}</Text>
                  </View>
                </View>

                <Pressable style={styles.playButton} onPress={playVideo}>
                  <MaterialCommunityIcons name="play-circle" size={20} color="#FFFFFF" />
                  <Text style={styles.playText}>Play Video</Text>
                </Pressable>
              </View>
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function InAppVideoPlayer({ source }: { source: string }) {
  const player = useVideoPlayer(source, (currentPlayer) => {
    currentPlayer.loop = false;
    currentPlayer.play();
  });

  return <VideoView player={player} style={styles.videoPlayer} nativeControls contentFit="contain" />;
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 32,
  },
  backButton: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
    paddingVertical: 8,
  },
  backText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '800',
  },
  loaderWrap: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  loaderText: {
    color: colors.muted,
    fontSize: 14,
    fontWeight: '700',
    marginTop: 12,
  },
  emptyCard: {
    backgroundColor: colors.card,
    borderColor: colors.line,
    borderRadius: 24,
    borderWidth: 1,
    padding: 24,
  },
  emptyTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '900',
  },
  emptyText: {
    color: colors.muted,
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 21,
    marginTop: 8,
  },
  heroCard: {
    backgroundColor: colors.card,
    borderColor: colors.line,
    borderRadius: 28,
    borderWidth: 1,
    overflow: 'hidden',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 4,
  },
  heroThumb: {
    height: 240,
    overflow: 'hidden',
    position: 'relative',
  },
  heroImage: {
    height: '100%',
    width: '100%',
  },
  videoPlayer: {
    height: '100%',
    width: '100%',
  },
  heroOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(14, 30, 18, 0.26)',
  },
  playFab: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderColor: '#FFFFFF',
    borderRadius: 34,
    borderWidth: 4,
    height: 68,
    justifyContent: 'center',
    left: '50%',
    marginLeft: -34,
    marginTop: -34,
    position: 'absolute',
    top: '50%',
    width: 68,
  },
  durationPill: {
    backgroundColor: 'rgba(31,47,39,0.78)',
    borderRadius: 12,
    bottom: 14,
    paddingHorizontal: 10,
    paddingVertical: 5,
    position: 'absolute',
    right: 14,
  },
  durationText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '900',
  },
  copyBlock: {
    padding: 20,
  },
  category: {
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
  description: {
    color: colors.muted,
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 22,
    marginTop: 10,
  },
  metaWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 18,
  },
  metaChip: {
    alignItems: 'center',
    backgroundColor: colors.mint,
    borderRadius: 16,
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  metaText: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '800',
  },
  playButton: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 18,
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'center',
    marginTop: 22,
    minHeight: 52,
  },
  playText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '900',
  },
});

