import { Image } from 'expo-image';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Pressable, StyleSheet, Text, View, type ImageSourcePropType } from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  type SharedValue,
  useAnimatedStyle,
} from 'react-native-reanimated';

import { colors } from '@/constants/colors';

export type CarouselCropItem = {
  id: string;
  title: string;
  subtitle: string;
  durationLabel: string;
  image: ImageSourcePropType;
  imageTint: string;
};

type CarouselCropCardProps = {
  crop: CarouselCropItem;
  index: number;
  cardWidth: number;
  cardHeight: number;
  scrollX: SharedValue<number>;
  snapInterval: number;
  isSelected: boolean;
  onSelect: () => void;
};

const cardShadow = {
  shadowColor: '#1B4332',
  shadowOffset: { width: 0, height: 10 },
  shadowOpacity: 0.08,
  shadowRadius: 20,
  elevation: 4,
};

const buttonShadow = {
  shadowColor: '#2E7D32',
  shadowOffset: { width: 0, height: 6 },
  shadowOpacity: 0.22,
  shadowRadius: 10,
  elevation: 4,
};

export function CarouselCropCard({
  crop,
  index,
  cardWidth,
  cardHeight,
  scrollX,
  snapInterval,
  isSelected,
  onSelect,
}: CarouselCropCardProps) {
  const buttonWidth = cardWidth * 0.7;

  const animatedStyle = useAnimatedStyle(() => {
    const inputRange = [
      (index - 1) * snapInterval,
      index * snapInterval,
      (index + 1) * snapInterval,
    ];

    const carouselScale = interpolate(scrollX.value, inputRange, [0.96, 1, 0.96], Extrapolation.CLAMP);
    const selectedScale = isSelected ? 1.02 : 1;

    return {
      transform: [{ scale: carouselScale * selectedScale }],
    };
  });

  return (
    <Animated.View style={[styles.cardShell, { width: cardWidth, height: cardHeight }, animatedStyle]}>
      <View
        style={[
          styles.card,
          isSelected && styles.cardSelected,
          { width: cardWidth, minHeight: cardHeight },
        ]}>
        {isSelected ? (
          <View style={styles.selectedBadge}>
            <MaterialCommunityIcons name="check-circle" size={22} color={colors.primary} />
          </View>
        ) : null}

        <View style={[styles.imageHalo, { backgroundColor: crop.imageTint }]}>
          <Image source={crop.image} style={styles.cropImage} contentFit="cover" transition={180} />
        </View>

        <Text style={styles.title}>{crop.title}</Text>
        <Text style={styles.subtitle}>{crop.subtitle}</Text>

        <View style={styles.durationBadge}>
          <MaterialCommunityIcons name="clock-outline" size={16} color={colors.primary} />
          <Text style={styles.durationText}>{crop.durationLabel}</Text>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityState={{ selected: isSelected }}
          onPress={onSelect}
          style={({ pressed }) => [
            styles.button,
            { width: buttonWidth },
            isSelected && styles.buttonSelected,
            pressed && styles.buttonPressed,
          ]}>
          <Text style={styles.buttonText}>{isSelected ? 'Selected ✓' : 'Select Crop'}</Text>
          {!isSelected ? (
            <MaterialCommunityIcons name="arrow-right" size={20} color="#FFFFFF" style={styles.buttonIcon} />
          ) : null}
        </Pressable>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  cardShell: {
    ...cardShadow,
  },
  card: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: 'transparent',
    borderRadius: 28,
    borderWidth: 2,
    paddingBottom: 28,
    paddingHorizontal: 24,
    paddingTop: 28,
  },
  cardSelected: {
    borderColor: colors.primary,
  },
  selectedBadge: {
    position: 'absolute',
    right: 18,
    top: 18,
    zIndex: 2,
  },
  imageHalo: {
    alignItems: 'center',
    borderRadius: 100,
    height: 196,
    justifyContent: 'center',
    width: 196,
  },
  cropImage: {
    height: 150,
    width: 150,
  },
  title: {
    color: '#1B4332',
    fontSize: 28,
    fontWeight: '600',
    letterSpacing: -0.2,
    lineHeight: 34,
    marginTop: 20,
    textAlign: 'center',
  },
  subtitle: {
    color: '#6B7280',
    fontSize: 16,
    fontWeight: '400',
    letterSpacing: 0,
    lineHeight: 22,
    marginTop: 10,
    textAlign: 'center',
  },
  durationBadge: {
    alignItems: 'center',
    backgroundColor: '#E8F5E9',
    borderRadius: 18,
    flexDirection: 'row',
    gap: 8,
    height: 34,
    justifyContent: 'center',
    marginTop: 18,
    paddingHorizontal: 18,
  },
  durationText: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: 0,
  },
  button: {
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: colors.primary,
    borderRadius: 18,
    flexDirection: 'row',
    height: 52,
    justifyContent: 'center',
    marginTop: 36,
    paddingHorizontal: 24,
    ...buttonShadow,
  },
  buttonSelected: {
    backgroundColor: '#1B5E20',
  },
  buttonPressed: {
    opacity: 0.92,
    transform: [{ scale: 0.98 }],
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 0,
  },
  buttonIcon: {
    marginLeft: 8,
  },
});
