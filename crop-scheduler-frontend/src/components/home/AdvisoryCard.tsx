import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import { PressScale } from './PressScale';
import type { AdvisoryItem } from './types';

type AdvisoryCardProps = {
  item: AdvisoryItem;
};

export const AdvisoryCard = memo(function AdvisoryCard({ item }: AdvisoryCardProps) {
  const isCritical = item.title.toLowerCase().includes('alert');

  return (
    <PressScale accessibilityRole="button" accessibilityLabel={item.title} style={styles.card}>
      <View style={[styles.statusBar, { backgroundColor: isCritical ? '#E25286' : colors.primary }]} />
      <View style={[styles.image, { backgroundColor: item.tint }]}>
        <View style={styles.leaf} />
        <View style={[styles.pestBody, { backgroundColor: item.pest }]} />
        <View style={styles.pestWingLeft} />
        <View style={styles.pestWingRight} />
        <MaterialCommunityIcons name="bug-outline" size={22} color="#263238" style={styles.bugIcon} />
      </View>
      <View style={styles.badgeRow}>
        <View style={styles.cropBadge}>
          <Text style={styles.cropBadgeText}>{item.crop}</Text>
        </View>
        <View style={[styles.priorityBadge, isCritical && styles.priorityBadgeCritical]}>
          <Text style={[styles.priorityText, isCritical && styles.priorityTextCritical]}>
            {isCritical ? 'High' : 'Active'}
          </Text>
        </View>
      </View>
      <Text style={styles.title}>{item.title}</Text>
      <View style={styles.footer}>
        <Text style={styles.statusText}>Tap to inspect</Text>
        <MaterialCommunityIcons name="chevron-right" size={21} color={colors.primary} />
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
    overflow: 'hidden',
    padding: 12,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 18,
    width: 190,
    elevation: 4,
  },
  statusBar: {
    borderRadius: 4,
    height: 4,
    marginBottom: 10,
  },
  image: {
    alignItems: 'center',
    borderRadius: 20,
    height: 104,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  leaf: {
    backgroundColor: colors.secondary,
    borderBottomLeftRadius: 38,
    borderTopRightRadius: 38,
    height: 64,
    position: 'absolute',
    transform: [{ rotate: '-18deg' }],
    width: 43,
  },
  pestBody: {
    borderColor: '#263238',
    borderRadius: 15,
    borderWidth: 1,
    height: 30,
    width: 30,
  },
  pestWingLeft: {
    backgroundColor: 'rgba(255,255,255,0.74)',
    borderRadius: 15,
    height: 28,
    position: 'absolute',
    right: 92,
    top: 39,
    transform: [{ rotate: '-28deg' }],
    width: 20,
  },
  pestWingRight: {
    backgroundColor: 'rgba(255,255,255,0.74)',
    borderRadius: 15,
    height: 28,
    left: 92,
    position: 'absolute',
    top: 39,
    transform: [{ rotate: '28deg' }],
    width: 20,
  },
  bugIcon: {
    position: 'absolute',
  },
  badgeRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
  },
  cropBadge: {
    backgroundColor: '#EEF7EF',
    borderRadius: 13,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  cropBadgeText: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0,
  },
  priorityBadge: {
    backgroundColor: '#F0F4F1',
    borderRadius: 13,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  priorityBadgeCritical: {
    backgroundColor: '#FCE7F0',
  },
  priorityText: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0,
  },
  priorityTextCritical: {
    color: '#C22D66',
  },
  title: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 0,
    lineHeight: 21,
    marginTop: 10,
    minHeight: 42,
  },
  footer: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  statusText: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0,
  },
});
