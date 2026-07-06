import { Image } from 'expo-image';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useEffect, useState } from 'react';
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  View,
  type ImageSourcePropType,
} from 'react-native';

const colors = {
  primary: '#2E7D32',
  secondary: '#4CAF50',
  lightGreen: '#E8F5E9',
  border: '#E8ECEF',
  text: '#1F2F27',
  muted: '#657167',
  card: '#FFFFFF',
};

const chips = [
  { label: 'Pest', icon: 'bug-outline' },
  { label: 'Disease', icon: 'shield-check-outline' },
  { label: 'Nutrition', icon: 'leaf' },
] as const;

type CropCardProps = {
  title: string;
  image: ImageSourcePropType;
  onPress: () => void;
};

export function CropCard({ title, image, onPress }: CropCardProps) {
  const [pressScale] = useState(() => new Animated.Value(1));
  const [entrance] = useState(() => new Animated.Value(0));

  useEffect(() => {
    Animated.timing(entrance, {
      toValue: 1,
      duration: 420,
      useNativeDriver: true,
    }).start();
  }, [entrance]);

  const animatePress = (toValue: number) => {
    Animated.spring(pressScale, {
      toValue,
      friction: 7,
      tension: 140,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View
      style={[
        styles.entrance,
        {
          opacity: entrance,
          transform: [
            {
              translateY: entrance.interpolate({
                inputRange: [0, 1],
                outputRange: [20, 0],
              }),
            },
            { scale: pressScale },
          ],
        },
      ]}>
      <Pressable
        accessibilityRole="button"
        onPress={onPress}
        onPressIn={() => animatePress(0.97)}
        onPressOut={() => animatePress(1)}
        style={styles.card}>
        <View style={styles.imagePanel}>
          <Image source={image} style={styles.cropImage} contentFit="cover" transition={180} />
          <View style={styles.floatingIcon}>
            <MaterialCommunityIcons name="sprout" size={16} color={colors.primary} />
          </View>
        </View>

        <View style={styles.copy}>
          <View style={styles.titleRow}>
            <Text style={styles.title}>{title}</Text>
            <View style={styles.healthPill}>
              <Text style={styles.healthText}>Ready</Text>
            </View>
          </View>
          <Text style={styles.subtitle}>Stage-wise crop recommendations for pests, diseases and nutrition.</Text>

          <View style={styles.chipWrap}>
            {chips.map((chip) => (
              <View key={chip.label} style={styles.chip}>
                <MaterialCommunityIcons name={chip.icon} size={13} color={colors.primary} />
                <Text style={styles.chipText}>{chip.label}</Text>
              </View>
            ))}
          </View>

          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <MaterialCommunityIcons name="calendar-month-outline" size={14} color={colors.muted} />
              <Text style={styles.metaText}>Stage-wise Advice</Text>
            </View>
            <View style={styles.metaItem}>
              <MaterialCommunityIcons name="shopping-outline" size={14} color={colors.muted} />
              <Text style={styles.metaText}>FPS Products</Text>
            </View>
          </View>
        </View>

        <View style={styles.arrowCircle}>
          <MaterialCommunityIcons name="arrow-right" size={20} color="#FFFFFF" />
        </View>
      </Pressable>
    </Animated.View>
  );
}

const shadow = {
  shadowColor: '#1B4332',
  shadowOffset: { width: 0, height: 14 },
  shadowOpacity: 0.1,
  shadowRadius: 24,
  elevation: 6,
};

const imageShadow = {
  shadowColor: '#1B4332',
  shadowOffset: { width: 0, height: 10 },
  shadowOpacity: 0.12,
  shadowRadius: 16,
  elevation: 4,
};

const styles = StyleSheet.create({
  entrance: {
    marginBottom: 18,
  },
  card: {
    alignItems: 'stretch',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 24,
    borderWidth: 1,
    flexDirection: 'row',
    minHeight: 176,
    overflow: 'hidden',
    padding: 20,
    paddingRight: 76,
    ...shadow,
  },
  imagePanel: {
    alignItems: 'center',
    borderRadius: 18,
    height: 88,
    justifyContent: 'center',
    marginRight: 16,
    marginTop: 2,
    overflow: 'hidden',
    width: 88,
    ...imageShadow,
  },
  floatingIcon: {
    alignItems: 'center',
    backgroundColor: colors.lightGreen,
    borderRadius: 15,
    height: 30,
    justifyContent: 'center',
    left: 6,
    position: 'absolute',
    top: 6,
    width: 30,
  },
  cropImage: {
    borderRadius: 18,
    height: 88,
    width: 88,
  },
  copy: {
    flex: 1,
    justifyContent: 'flex-start',
    minWidth: 0,
  },
  titleRow: {
    alignItems: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  title: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 0,
    lineHeight: 29,
  },
  healthPill: {
    backgroundColor: colors.lightGreen,
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  healthText: {
    color: colors.primary,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0,
    textTransform: 'uppercase',
  },
  subtitle: {
    color: colors.muted,
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0,
    lineHeight: 20,
    marginTop: 8,
  },
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 12,
  },
  chip: {
    alignItems: 'center',
    backgroundColor: colors.lightGreen,
    borderRadius: 14,
    flexDirection: 'row',
    gap: 5,
    minHeight: 30,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  chipText: {
    color: colors.primary,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0,
  },
  metaRow: {
    alignItems: 'flex-start',
    gap: 6,
    marginTop: 12,
  },
  metaItem: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 4,
  },
  metaText: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0,
  },
  arrowCircle: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 22,
    bottom: 20,
    height: 52,
    justifyContent: 'center',
    position: 'absolute',
    right: 20,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 12,
    width: 52,
    elevation: 4,
  },
});
