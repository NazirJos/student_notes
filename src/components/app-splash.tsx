import { useEffect, useState } from 'react';
import { Animated, Image, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/theme/colors';

export function AppSplash() {
  const [progress] = useState(() => new Animated.Value(0));

  useEffect(() => {
    Animated.timing(progress, {
      toValue: 1,
      duration: 2000,
      useNativeDriver: false,
    }).start();
  }, [progress]);

  const progressWidth = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <View style={styles.logoWrap}>
          <View style={[styles.circle, styles.circleOuter]} />
          <View style={[styles.circle, styles.circleMiddle]} />
          <View style={[styles.circle, styles.circleInner]} />
          <Image
            source={require('../../assets/images/splash-logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>
        <Text style={styles.university}>International Open University</Text>
        <Text style={styles.appName}>Student Course Notes</Text>
        <Text style={styles.course}>IT407 Mobile Application Development</Text>
      </View>

      <View style={styles.progressSection}>
        <View style={styles.progressTrack}>
          <Animated.View style={[styles.progressFill, { width: progressWidth }]} />
        </View>
        <Text style={styles.loading}>Loading Student Workspace...</Text>
      </View>

      <Text style={styles.footer}>www.iou.edu.gm</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 72,
    paddingBottom: 48,
  },
  hero: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoWrap: {
    width: 300,
    height: 300,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  circle: {
    position: 'absolute',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.14)',
    borderRadius: 999,
  },
  circleOuter: {
    width: 300,
    height: 300,
  },
  circleMiddle: {
    width: 240,
    height: 240,
  },
  circleInner: {
    width: 190,
    height: 190,
  },
  logo: {
    width: 160,
    height: 160,
  },
  university: {
    color: colors.white,
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
  },
  appName: {
    color: colors.gold,
    fontSize: 24,
    fontWeight: '800',
    textAlign: 'center',
    marginTop: 2,
  },
  course: {
    color: colors.textOnPrimaryMuted,
    fontSize: 14,
    textAlign: 'center',
    marginTop: 10,
  },
  progressSection: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 16,
  },
  progressTrack: {
    width: 300,
    maxWidth: '100%',
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.primaryDark,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 5,
    backgroundColor: colors.gold,
  },
  loading: {
    color: colors.textOnPrimaryMuted,
    fontSize: 14,
    marginTop: 12,
  },
  footer: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});
