import type { ReactNode } from 'react';
import { Pressable, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

type PressScaleProps = PressableProps & {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
};

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function PressScale({ children, style, onPressIn, onPressOut, ...props }: PressScaleProps) {
  const scale = useSharedValue(1);
  const overlay = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const rippleStyle = useAnimatedStyle(() => ({
    opacity: overlay.value,
  }));

  return (
    <AnimatedPressable
      {...props}
      onPressIn={(event) => {
        scale.value = withSpring(0.98, { damping: 16, stiffness: 260 });
        overlay.value = withTiming(1, { duration: 120 });
        onPressIn?.(event);
      }}
      onPressOut={(event) => {
        scale.value = withSpring(1, { damping: 16, stiffness: 260 });
        overlay.value = withTiming(0, { duration: 180 });
        onPressOut?.(event);
      }}
      style={[style, animatedStyle]}>
      {children}
      <Animated.View
        pointerEvents="none"
        style={[
          {
            ...StyleSheetAbsoluteFill,
            backgroundColor: 'rgba(46,125,50,0.06)',
          },
          rippleStyle,
        ]}
      />
    </AnimatedPressable>
  );
}

const StyleSheetAbsoluteFill = {
  bottom: 0,
  left: 0,
  position: 'absolute' as const,
  right: 0,
  top: 0,
};
