import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import { PressScale } from './PressScale';
import type { FeatureItem } from './types';

type FeatureCardProps = {
  item: FeatureItem;
  onPress?: () => void;
};

export const FeatureCard = memo(function FeatureCard({ item, onPress }: FeatureCardProps) {
  return (
    <PressScale
      accessibilityRole="button"
      accessibilityLabel={item.title}
      onPress={onPress}
      style={styles.card}>
      <View style={[styles.illustrationWash, { backgroundColor: item.color }]} />
      <View style={[styles.iconShell, { backgroundColor: item.color }]}>
        <MaterialCommunityIcons name={item.icon} size={34} color={item.accent} />
      </View>
      <View style={styles.featureArt} pointerEvents="none">
        <View style={[styles.artCircle, { backgroundColor: `${item.accent}16` }]} />
        <View style={[styles.artStem, { backgroundColor: item.accent }]} />
        <View style={[styles.artLeafLeft, { backgroundColor: item.accent }]} />
        <View style={[styles.artLeafRight, { backgroundColor: item.accent }]} />
      </View>
      <View style={styles.copy}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={[styles.subtitle, { color: item.accent }]}>{item.subtitle}</Text>
        <Text style={styles.description}>{item.description}</Text>
      </View>
      <View style={styles.arrowButton}>
        <MaterialCommunityIcons name="arrow-right" size={18} color={colors.primary} />
      </View>
    </PressScale>
  );
});

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderColor: colors.line,
    borderRadius: 24,
    borderWidth: 1,
    minHeight: 176,
    overflow: 'hidden',
    padding: 18,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 4,
  },
  illustrationWash: {
    borderBottomLeftRadius: 70,
    height: 118,
    opacity: 0.52,
    position: 'absolute',
    right: -28,
    top: -24,
    width: 156,
  },
  iconShell: {
    alignItems: 'center',
    borderRadius: 20,
    height: 58,
    justifyContent: 'center',
    width: 58,
  },
  featureArt: {
    height: 84,
    position: 'absolute',
    right: 16,
    top: 54,
    width: 104,
  },
  artCircle: {
    borderRadius: 36,
    height: 72,
    position: 'absolute',
    right: 0,
    top: 4,
    width: 72,
  },
  artStem: {
    borderRadius: 4,
    height: 50,
    left: 42,
    opacity: 0.85,
    position: 'absolute',
    top: 24,
    width: 6,
  },
  artLeafLeft: {
    borderBottomLeftRadius: 24,
    borderTopRightRadius: 24,
    height: 34,
    left: 23,
    opacity: 0.78,
    position: 'absolute',
    top: 23,
    transform: [{ rotate: '-28deg' }],
    width: 22,
  },
  artLeafRight: {
    borderBottomRightRadius: 24,
    borderTopLeftRadius: 24,
    height: 34,
    left: 47,
    opacity: 0.64,
    position: 'absolute',
    top: 34,
    transform: [{ rotate: '28deg' }],
    width: 22,
  },
  copy: {
    marginTop: 16,
    paddingRight: 76,
  },
  title: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 0,
    lineHeight: 23,
  },
  subtitle: {
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0,
    marginTop: 4,
  },
  description: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0,
    lineHeight: 18,
    marginTop: 6,
  },
  arrowButton: {
    alignItems: 'center',
    backgroundColor: '#EEF7EF',
    borderRadius: 17,
    bottom: 18,
    height: 34,
    justifyContent: 'center',
    position: 'absolute',
    right: 18,
    width: 34,
  },
});
