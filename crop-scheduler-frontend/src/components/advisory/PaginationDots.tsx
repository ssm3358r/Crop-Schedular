import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { colors } from '@/constants/colors';

type PaginationDotsProps = {
  count: number;
  activeIndex: number;
};

function AnimatedDot({ isActive }: { isActive: boolean }) {
  const progress = useSharedValue(isActive ? 1 : 0);

  useEffect(() => {
    progress.value = withTiming(isActive ? 1 : 0, { duration: 260 });
  }, [isActive, progress]);

  const animatedStyle = useAnimatedStyle(() => ({
    width: 8 + progress.value * 16,
    backgroundColor: interpolateColor(progress.value, [0, 1], ['#C8E6C9', colors.primary]),
    opacity: 0.7 + progress.value * 0.3,
  }));

  return <Animated.View style={[styles.dot, animatedStyle]} />;
}

export function PaginationDots({ count, activeIndex }: PaginationDotsProps) {
  return (
    <View style={styles.container}>
      {Array.from({ length: count }).map((_, index) => (
        <AnimatedDot key={index} isActive={index === activeIndex} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center',
    marginTop: 24,
  },
  dot: {
    borderRadius: 5,
    height: 8,
  },
});
