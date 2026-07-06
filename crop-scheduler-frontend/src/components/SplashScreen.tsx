import { LinearGradient } from 'expo-linear-gradient';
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
  const contentTranslate = useSharedValue(18);
  const spinnerRotation = useSharedValue(0);

  useEffect(() => {
    contentOpacity.value = withDelay(120, withTiming(1, { duration: 850, easing: Easing.out(Easing.cubic) }));
    contentTranslate.value = withDelay(120, withTiming(0, { duration: 850, easing: Easing.out(Easing.cubic) }));
    spinnerRotation.value = withRepeat(
      withTiming(360, { duration: 1100, easing: Easing.linear }),
      -1,
      false
    );
  }, [contentOpacity, contentTranslate, spinnerRotation]);

  const contentAnimatedStyle = useAnimatedStyle(() => ({
    opacity: contentOpacity.value,
    transform: [{ translateY: contentTranslate.value }],
  }));

  const spinnerAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${spinnerRotation.value}deg` }],
  }));

  return (
    <LinearGradient colors={['#0F2F23', '#1B4332', '#31572C']} style={styles.gradient}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.backgroundArt} pointerEvents="none">
          <View style={styles.lightBloomTop} />
          <View style={styles.lightBloomBottom} />
          <LeafOutline style={styles.leafOne} />
          <LeafOutline style={styles.leafTwo} />
          <LeafOutline style={styles.leafThree} />
          <View style={styles.fieldArc} />
          <View style={styles.cropSilhouetteLeft}>
            {Array.from({ length: 7 }).map((_, index) => (
              <CropStem key={`left-${index}`} delay={index} />
            ))}
          </View>
          <View style={styles.cropSilhouetteRight}>
            {Array.from({ length: 6 }).map((_, index) => (
              <CropStem key={`right-${index}`} delay={index} />
            ))}
          </View>
        </View>

        <Animated.View style={[styles.centerContent, contentAnimatedStyle]}>
          <View style={styles.logoHalo} />
          <View style={styles.logoRing}>
            <View style={styles.logoShell}>
              <AnimatedImage source={logo} style={styles.logo} resizeMode="cover" />
            </View>
          </View>
          <Text style={styles.eyebrow}>FPS Farmer Advisory</Text>
          <Text style={styles.title}>Crop Scheduler</Text>
          <Text style={styles.subtitle}>Smart farming solutions for healthier crops</Text>
        </Animated.View>

        <View style={styles.bottomSection}>
          <View style={styles.loadingRow}>
            <Animated.View style={[styles.loader, spinnerAnimatedStyle]}>
              <View style={styles.loaderDot} />
            </Animated.View>
            <Text style={styles.loadingText}>Loading</Text>
          </View>
          <Text style={styles.bottomText}>Bringing the World to the Farmer</Text>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

function LeafOutline({ style }: { style: object }) {
  return (
    <View style={[styles.leafOutline, style]}>
      <View style={styles.leafVein} />
    </View>
  );
}

function CropStem({ delay }: { delay: number }) {
  return (
    <View style={[styles.cropStem, { marginTop: delay % 2 === 0 ? 8 : 0 }]}>
      <View style={styles.cropLeafLeft} />
      <View style={styles.cropLeafRight} />
    </View>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  safeArea: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  backgroundArt: {
    ...StyleSheet.absoluteFill,
  },
  centerContent: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
  },
  lightBloomTop: {
    backgroundColor: 'rgba(124,179,66,0.24)',
    borderRadius: 140,
    height: 280,
    position: 'absolute',
    right: -108,
    top: -72,
    width: 280,
  },
  lightBloomBottom: {
    backgroundColor: 'rgba(255,193,7,0.11)',
    borderRadius: 155,
    bottom: 34,
    height: 310,
    left: -150,
    position: 'absolute',
    width: 310,
  },
  logoHalo: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 112,
    height: 224,
    position: 'absolute',
    top: -22,
    width: 224,
    shadowColor: '#DDF4B7',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.45,
    shadowRadius: 34,
    elevation: 12,
  },
  logoRing: {
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.22)',
    borderColor: 'rgba(255,255,255,0.44)',
    borderRadius: 96,
    borderWidth: 1,
    height: 192,
    justifyContent: 'center',
    width: 192,
  },
  logoShell: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderColor: 'rgba(27,67,50,0.12)',
    borderRadius: 78,
    borderWidth: 1,
    height: 156,
    justifyContent: 'center',
    overflow: 'hidden',
    width: 156,
    shadowColor: '#071E15',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.2,
    shadowRadius: 24,
    elevation: 14,
  },
  logo: {
    height: 148,
    width: 148,
  },
  eyebrow: {
    color: '#F8D56A',
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0,
    lineHeight: 18,
    marginTop: 26,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: '900',
    letterSpacing: 0,
    lineHeight: 43,
    marginTop: 6,
    textAlign: 'center',
  },
  subtitle: {
    color: 'rgba(255,255,255,0.82)',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0,
    lineHeight: 23,
    marginTop: 10,
    maxWidth: 290,
    textAlign: 'center',
  },
  bottomSection: {
    alignItems: 'center',
    bottom: 34,
    gap: 14,
    left: 24,
    position: 'absolute',
    right: 24,
  },
  loadingRow: {
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderColor: 'rgba(255,255,255,0.18)',
    borderRadius: 24,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 10,
    minHeight: 44,
    paddingHorizontal: 16,
  },
  loader: {
    borderColor: 'rgba(255,255,255,0.32)',
    borderRadius: 10,
    borderTopColor: '#FFFFFF',
    borderWidth: 2,
    height: 20,
    width: 20,
  },
  loaderDot: {
    backgroundColor: '#F8D56A',
    borderRadius: 2,
    height: 4,
    position: 'absolute',
    right: 0,
    top: 1,
    width: 4,
  },
  loadingText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 0,
  },
  bottomText: {
    color: 'rgba(255,255,255,0.84)',
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0,
    textAlign: 'center',
  },
  leafOutline: {
    borderColor: 'rgba(255,255,255,0.08)',
    borderTopLeftRadius: 74,
    borderTopRightRadius: 8,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 74,
    borderWidth: 2,
    height: 118,
    position: 'absolute',
    width: 76,
  },
  leafVein: {
    backgroundColor: 'rgba(255,255,255,0.07)',
    borderRadius: 1,
    height: 100,
    left: 37,
    position: 'absolute',
    top: 8,
    transform: [{ rotate: '28deg' }],
    width: 2,
  },
  leafOne: {
    left: -14,
    top: 84,
    transform: [{ rotate: '-28deg' }],
  },
  leafTwo: {
    right: 24,
    top: 132,
    transform: [{ rotate: '38deg' }, { scale: 0.78 }],
  },
  leafThree: {
    bottom: 138,
    left: 34,
    transform: [{ rotate: '18deg' }, { scale: 0.62 }],
  },
  fieldArc: {
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderTopLeftRadius: 240,
    borderTopRightRadius: 240,
    bottom: -94,
    height: 180,
    left: -40,
    position: 'absolute',
    right: -40,
  },
  cropSilhouetteLeft: {
    alignItems: 'flex-end',
    bottom: 74,
    flexDirection: 'row',
    gap: 16,
    left: -8,
    opacity: 0.08,
    position: 'absolute',
  },
  cropSilhouetteRight: {
    alignItems: 'flex-end',
    bottom: 92,
    flexDirection: 'row',
    gap: 14,
    opacity: 0.06,
    position: 'absolute',
    right: -16,
    transform: [{ scale: 1.18 }],
  },
  cropStem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 2,
    height: 92,
    width: 3,
  },
  cropLeafLeft: {
    backgroundColor: '#FFFFFF',
    borderBottomLeftRadius: 18,
    borderTopRightRadius: 18,
    height: 36,
    position: 'absolute',
    right: 2,
    top: 22,
    transform: [{ rotate: '-32deg' }],
    width: 18,
  },
  cropLeafRight: {
    backgroundColor: '#FFFFFF',
    borderBottomRightRadius: 18,
    borderTopLeftRadius: 18,
    height: 34,
    left: 2,
    position: 'absolute',
    top: 42,
    transform: [{ rotate: '32deg' }],
    width: 18,
  },
});
