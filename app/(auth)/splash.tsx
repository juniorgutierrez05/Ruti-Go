import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Animated,
  Easing,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Theme } from '@/constants/theme';
import { Images } from '@/data/mock';

const { width, height } = Dimensions.get('window');

export default function SplashScreen() {
  const router = useRouter();

  // Animation values
  const spinValue = useRef(new Animated.Value(0)).current;
  const pulseValue = useRef(new Animated.Value(1)).current;
  const progressValue = useRef(new Animated.Value(0)).current;
  const fadeIn = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Fade in
    Animated.timing(fadeIn, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();

    // Spinner rotation
    Animated.loop(
      Animated.timing(spinValue, {
        toValue: 1,
        duration: 1500,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();

    // Pulse glow on logo
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseValue, {
          toValue: 1.08,
          duration: 1500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulseValue, {
          toValue: 1,
          duration: 1500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Progress bar
    Animated.timing(progressValue, {
      toValue: 1,
      duration: 3000,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: false,
    }).start();

    // Navigate after 3.5s
    const timer = setTimeout(() => {
      router.replace('/(auth)/login');
    }, 3500);

    return () => clearTimeout(timer);
  }, []);

  const spin = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const progressWidth = progressValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.container}>
      {/* Background Image */}
      <Image source={{ uri: Images.muelle }} style={styles.bgImage} />

      {/* Dark Gradient Overlay */}
      <LinearGradient
        colors={['rgba(0,0,0,0.2)', 'transparent', 'rgba(0,0,0,0.6)']}
        style={StyleSheet.absoluteFill}
      />

      {/* Content */}
      <Animated.View style={[styles.content, { opacity: fadeIn }]}>
        {/* Logo with pulse */}
        <Animated.View style={[styles.logoWrapper, { transform: [{ scale: pulseValue }] }]}>
          <View style={styles.logoBox}>
            <MaterialIcons name="route" size={52} color={Theme.colors.primary} />
          </View>
          <Text style={styles.appTitle}>
            RUTA <Text style={styles.appTitleAccent}>ATLÁNTICO</Text>
          </Text>
        </Animated.View>

        {/* Spinner */}
        <View style={styles.spinnerArea}>
          <View style={styles.spinnerTrack} />
          <Animated.View
            style={[styles.spinnerActive, { transform: [{ rotate: spin }] }]}
          />
          <Text style={styles.loadingText}>Preparando tu ruta...</Text>
        </View>
      </Animated.View>

      {/* Progress bar at bottom */}
      <View style={styles.progressContainer}>
        <View style={styles.progressTrack}>
          <Animated.View style={[styles.progressFill, { width: progressWidth }]} />
        </View>
      </View>

      {/* Home indicator */}
      <View style={styles.homeIndicator} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  bgImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  logoWrapper: {
    alignItems: 'center',
    marginBottom: 80,
  },
  logoBox: {
    width: 96,
    height: 96,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  appTitle: {
    color: '#FFFFFF',
    fontSize: 28,
    fontFamily: Theme.fonts.bold,
    letterSpacing: -1,
    textTransform: 'uppercase',
  },
  appTitleAccent: {
    color: Theme.colors.accentYellowAlt,
  },
  spinnerArea: {
    alignItems: 'center',
    gap: 24,
  },
  spinnerTrack: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 4,
    borderColor: 'rgba(255,255,255,0.2)',
    position: 'absolute',
  },
  spinnerActive: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 4,
    borderTopColor: Theme.colors.accentYellowAlt,
    borderRightColor: 'transparent',
    borderBottomColor: 'transparent',
    borderLeftColor: 'transparent',
  },
  loadingText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontFamily: Theme.fonts.bold,
    letterSpacing: 0.5,
    marginTop: 16,
  },
  progressContainer: {
    position: 'absolute',
    bottom: 40,
    left: 0,
    right: 0,
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  progressTrack: {
    width: '100%',
    maxWidth: 280,
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Theme.colors.accentYellowAlt,
    borderRadius: 2,
  },
  homeIndicator: {
    position: 'absolute',
    bottom: 8,
    alignSelf: 'center',
    width: 128,
    height: 5,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 3,
  },
});
