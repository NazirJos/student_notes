import { useRouter } from 'expo-router';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '@/theme/colors';

type ScreenHeaderProps = {
  title: string;
  subtitle: string;
  showBack?: boolean;
};

export function ScreenHeader({ title, subtitle, showBack = false }: ScreenHeaderProps) {
  const router = useRouter();

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  return (
    <View style={styles.outer}>
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        <View style={styles.bar}>
          {showBack ? (
            <Pressable
              onPress={handleBack}
              hitSlop={12}
              accessibilityRole="button"
              accessibilityLabel="Go back"
              style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
            >
              <Text style={styles.backIcon}>←</Text>
            </Pressable>
          ) : (
            <Image
              source={require('../../assets/images/logo-mark.png')}
              style={styles.logo}
              resizeMode="contain"
            />
          )}
          <View style={styles.textBlock}>
            <Text style={styles.title} numberOfLines={1}>
              {title}
            </Text>
            <Text style={styles.subtitle} numberOfLines={1}>
              {subtitle}
            </Text>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    backgroundColor: colors.primaryDark,
  },
  safeArea: {
    backgroundColor: colors.primaryDark,
  },
  bar: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  logo: {
    width: 48,
    height: 47,
  },
  backButton: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -6,
  },
  backIcon: {
    color: colors.white,
    fontSize: 28,
    lineHeight: 32,
  },
  pressed: {
    opacity: 0.7,
  },
  textBlock: {
    flex: 1,
  },
  title: {
    color: colors.white,
    fontSize: 21,
    fontWeight: '800',
  },
  subtitle: {
    color: colors.textOnPrimaryMuted,
    fontSize: 13,
    marginTop: 1,
  },
});
