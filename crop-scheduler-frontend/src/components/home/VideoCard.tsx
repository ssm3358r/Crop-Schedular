import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Image } from 'expo-image';
import { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import { formatViews } from '@/utils/videos';
import { PressScale } from './PressScale';
import type { VideoItem } from './types';

type VideoCardProps = {
  item: VideoItem;
  onPress?: () => void;
};

export const VideoCard = memo(function VideoCard({ item, onPress }: VideoCardProps) {
  return (
    <PressScale accessibilityRole="button" accessibilityLabel={item.title} onPress={onPress} style={styles.card}>
      <View style={[styles.thumbnail, { backgroundColor: item.color }]}> 
        {item.thumbnailUrl ? (
          <Image source={item.thumbnailUrl} contentFit="cover" style={styles.thumbnailImage} />
        ) : (
          <>
            <View style={styles.sun} />
            <View style={styles.hillBack} />
            <View style={styles.hillFront} />
            <View style={styles.plant}>
              <View style={styles.leafLeft} />
              <View style={styles.leafRight} />
            </View>
          </>
        )}
        <View style={styles.overlay} />
        <View style={styles.playButton}>
          <MaterialCommunityIcons name="play-circle" size={38} color="#FFFFFF" />
        </View>
        <View style={styles.durationBadge}>
          <Text style={styles.durationText}>{item.duration}</Text>
        </View>
      </View>
      <View style={styles.videoMeta}>
        <Text style={styles.category}>{item.category}</Text>
        <Text style={styles.title}>{item.title}</Text>
        <View style={styles.metaRow}>
          <MaterialCommunityIcons name="chart-line" size={14} color={colors.muted} />
          <Text style={styles.views}>{formatViews(item.views)}</Text>
        </View>
      </View>
    </PressScale>
  );
});

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.line,
    borderRadius: 24,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 14,
    minHeight: 118,
    overflow: 'hidden',
    padding: 12,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.07,
    shadowRadius: 18,
    elevation: 3,
  },
  thumbnail: {
    borderRadius: 20,
    height: 92,
    overflow: 'hidden',
    width: 118,
  },
  thumbnailImage: {
    height: '100%',
    width: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(14, 30, 18, 0.14)',
  },
  sun: {
    backgroundColor: '#FFD166',
    borderRadius: 13,
    height: 26,
    position: 'absolute',
    right: 14,
    top: 12,
    width: 26,
  },
  hillBack: {
    backgroundColor: '#CFE3BE',
    borderRadius: 50,
    bottom: -22,
    height: 64,
    left: -16,
    position: 'absolute',
    width: 100,
  },
  hillFront: {
    backgroundColor: colors.secondary,
    borderRadius: 55,
    bottom: -30,
    height: 78,
    position: 'absolute',
    right: -24,
    width: 122,
  },
  plant: {
    bottom: 30,
    position: 'absolute',
    right: 36,
  },
  leafLeft: {
    backgroundColor: colors.primary,
    borderBottomLeftRadius: 14,
    borderTopRightRadius: 14,
    height: 26,
    position: 'absolute',
    right: 0,
    transform: [{ rotate: '-25deg' }],
    width: 16,
  },
  leafRight: {
    backgroundColor: '#7CB342',
    borderBottomRightRadius: 14,
    borderTopLeftRadius: 14,
    height: 26,
    left: 2,
    position: 'absolute',
    transform: [{ rotate: '25deg' }],
    width: 16,
  },
  playButton: {
    alignItems: 'center',
    height: 44,
    justifyContent: 'center',
    left: 37,
    position: 'absolute',
    top: 24,
    width: 44,
  },
  durationBadge: {
    backgroundColor: 'rgba(31,47,39,0.78)',
    borderRadius: 10,
    bottom: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    position: 'absolute',
    right: 8,
  },
  durationText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0,
  },
  videoMeta: {
    flex: 1,
  },
  category: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0,
    textTransform: 'uppercase',
  },
  title: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: 0,
    lineHeight: 20,
    marginTop: 6,
  },
  metaRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 5,
    marginTop: 8,
  },
  views: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0,
  },
});

