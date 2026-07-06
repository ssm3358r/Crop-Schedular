import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

const colors = {
  primary: '#2E7D32',
  text: '#1F2937',
  muted: '#6B7280',
  card: '#FFFFFF',
  line: '#E5E7EB',
};

type AdvisoryCategoryCardProps = {
  title: string;
  description: string;
  icon: ReactNode;
  color: string;
  features: Array<{
    label: string;
    icon: ReactNode;
  }>;
  onPress: () => void;
};

const shadow = {
  shadowColor: '#17231A',
  shadowOffset: { width: 0, height: 8 },
  shadowOpacity: 0.08,
  shadowRadius: 14,
  elevation: 4,
};

function hexToRgba(hex: string, alpha: number) {
  const cleanHex = hex.replace('#', '');
  const value = parseInt(cleanHex, 16);
  const red = (value >> 16) & 255;
  const green = (value >> 8) & 255;
  const blue = value & 255;

  return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
}

export function AdvisoryCategoryCard({
  title,
  description,
  icon,
  color,
  features,
  onPress,
}: AdvisoryCategoryCardProps) {
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View style={animatedStyle}>
      <Pressable
        android_ripple={{ color: hexToRgba(color, 0.16), borderless: false }}
        onPress={onPress}
        onPressIn={() => {
          scale.value = withSpring(0.97, { damping: 16, stiffness: 260 });
        }}
        onPressOut={() => {
          scale.value = withSpring(1, { damping: 16, stiffness: 260 });
        }}
        style={styles.card}>
        <View style={styles.topRow}>
          <View style={[styles.iconBox, { backgroundColor: hexToRgba(color, 0.14) }]}>{icon}</View>

          <View style={styles.copy}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.description}>{description}</Text>
          </View>

          <View style={styles.arrowButton}>
            <Text style={styles.arrowText}>→</Text>
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 22,
    marginBottom: 0,
    paddingHorizontal: 18,
    paddingVertical: 16,
    ...shadow,
  },
  topRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 14,
  },
  iconBox: {
    alignItems: 'center',
    borderRadius: 16,
    height: 48,
    justifyContent: 'center',
    width: 48,
  },
  copy: {
    flex: 1,
  },
  title: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '500',
    letterSpacing: 0,
    lineHeight: 22,
  },
  description: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: '400',
    letterSpacing: 0,
    lineHeight: 18,
    marginTop: 3,
  },
  arrowButton: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 23,
    height: 46,
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 10,
    width: 46,
    elevation: 4,
  },
  arrowText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
    lineHeight: 20,
  },
});
