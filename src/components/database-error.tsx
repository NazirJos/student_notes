import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/theme/colors';

export function DatabaseError({ message }: { message: string }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Unable to load notes</Text>
      <Text style={styles.message}>{message}</Text>
      <Text style={styles.hint}>Please restart the app and try again.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 8,
  },
  message: {
    color: colors.textMuted,
    fontSize: 14,
    textAlign: 'center',
  },
  hint: {
    color: colors.textMuted,
    fontSize: 13,
    marginTop: 12,
  },
});
