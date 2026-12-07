import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';
import { Logo } from './Logo';

// Barre du haut posée sur le flux, façon TikTok (ADR 0011).
export function TopBar({ topInset }: { topInset: number }) {
  return (
    <View pointerEvents="none" style={[styles.bar, { paddingTop: topInset + 8 }]}>
      <Logo size={30} />
      <Text style={styles.tab} accessibilityRole="header">Pour toi</Text>
      <View style={styles.spacer} />
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { position: 'absolute', top: 0, left: 0, right: 0, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  tab: { color: colors.text, fontSize: 16, fontWeight: '700', paddingBottom: 4, borderBottomWidth: 2, borderBottomColor: colors.lime },
  spacer: { width: 30 },
});
