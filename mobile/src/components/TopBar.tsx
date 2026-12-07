import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { colors } from '../theme';
import { Logo } from './Logo';

type Props = { topInset: number; themeCount: number; totalThemes: number; onOpenThemes: () => void };

// Barre du haut posée sur le flux, façon TikTok (ADR 0011).
export function TopBar({ topInset, themeCount, totalThemes, onOpenThemes }: Props) {
  const label = themeCount === totalThemes ? 'Tous' : String(themeCount);
  return (
    <View pointerEvents="box-none" style={[styles.bar, { paddingTop: topInset + 8 }]}>
      <Logo size={30} />
      <Text style={styles.tab} accessibilityRole="header">Pour toi</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Choisir les thèmes, ${themeCount} sur ${totalThemes} actifs`}
        onPress={onOpenThemes}
        hitSlop={8}
        style={styles.filter}
      >
        <Svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke={colors.text} strokeWidth={2} strokeLinecap="round">
          <Path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
          <Circle cx={16} cy={7} r={2} />
          <Circle cx={10} cy={17} r={2} />
        </Svg>
        <Text style={styles.filterText}>{label}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { position: 'absolute', top: 0, left: 0, right: 0, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  tab: { color: colors.text, fontSize: 16, fontWeight: '700', paddingBottom: 4, borderBottomWidth: 2, borderBottomColor: colors.lime },
  filter: { minHeight: 36, flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, borderRadius: 999, backgroundColor: 'rgba(28,31,41,0.85)', borderWidth: 1, borderColor: colors.borderStrong },
  filterText: { color: colors.text, fontSize: 13, fontWeight: '600' },
});
