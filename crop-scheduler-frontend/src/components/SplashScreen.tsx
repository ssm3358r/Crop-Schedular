import { Image, StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useEffect } from 'react';

import logo from '../../assets/images/fps-logo.jpeg';

const AnimatedImage = Animated.createAnimatedComponent(Image);

export default function SplashScreen() {
  const contentOpacity = useSharedValue(0);
  const contentScale = useSharedValue(0.96);
  const progress = useSharedValue(0);

  useEffect(() => {
    contentOpacity.value = withTiming(1, { duration: 380, easing: Easing.out(Easing.cubic) });
    contentScale.value = withTiming(1, { duration: 380, easing: Easing.out(Easing.cubic) });
    progress.value = withDelay(150, withRepeat(withTiming(1, { duration: 950, easing: Easing.inOut(Easing.cubic) }), 1, false));
  }, [contentOpacity, contentScale, progress]);

  const contentStyle = useAnimatedStyle(() => ({
    opacity: contentOpacity.value,
    transform: [{ scale: contentScale.value }],
  }));

  const progressStyle = useAnimatedStyle(() => ({
    transform: [{ scaleX: progress.value }],
  }));

  return (
    <SafeAreaView style={styles.safeArea}>
      <Animated.View style={[styles.content, contentStyle]}>
        <View style={styles.logoShell}>
          <AnimatedImage source={logo} resizeMode="cover" style={styles.logo} />
        </View>
        <Text style={styles.title}>Farm Prosperity Solutions</Text>
        <Text style={styles.subtitle}>Smart farming, simply.</Text>
      </Animated.View>

      <View style={styles.loaderTrack}>
        <Animated.View style={[styles.loaderFill, progressStyle]} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    alignItems: 'center',
    backgroundColor: '#F7FAF6',
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  content: {
    alignItems: 'center',
    marginTop: -22,
  },
  logoShell: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderColor: '#E5EDE5',
    borderRadius: 27,
    borderWidth: 1,
    height: 96,
    justifyContent: 'center',
    overflow: 'hidden',
    shadowColor: '#1B4332',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    width: 96,
    elevation: 5,
  },
  logo: {
    height: 88,
    width: 88,
  },
  title: {
    color: '#1B4332',
    fontSize: 20,
    fontWeight: '900',
    marginTop: 20,
    textAlign: 'center',
  },
  subtitle: {
    color: '#718176',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 6,
    textAlign: 'center',
  },
  loaderTrack: {
    backgroundColor: '#E1EBE1',
    borderRadius: 999,
    bottom: 54,
    height: 4,
    overflow: 'hidden',
    position: 'absolute',
    width: 112,
  },
  loaderFill: {
    backgroundColor: '#2E7D32',
    borderRadius: 999,
    height: '100%',
    transformOrigin: 'left',
    width: '100%',
  },
});
