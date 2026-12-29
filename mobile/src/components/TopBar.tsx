import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import type { Onglet } from '../feed/vues';
import { colors } from '../theme';
import { Logo } from './Logo';
import { Bonnet, Sapin } from './Noel';

const ONGLETS: { id: Onglet; nom: string }[] = [{ id: 'pour-toi', nom: 'Pour toi' }, { id: 'reviser', nom: 'Réviser' }];

type Props = { onglet: Onglet; onOnglet: (o: Onglet) => void; topInset: number; themeCount: number; totalThemes: number; onOpenThemes: () => void; onOpenUpdates: () => void; updateAvailable: boolean; fetes?: boolean };

// Barre du haut posée sur le flux, façon TikTok (ADR 0011).
export function TopBar({ onglet, onOnglet, topInset, themeCount, totalThemes, onOpenThemes, onOpenUpdates, updateAvailable, fetes }: Props) {
  const label = themeCount === totalThemes ? 'Tous' : String(themeCount);
  return (
    <View pointerEvents="box-none" style={[styles.bar, { paddingTop: topInset + 8 }]}>
      <View>
        <Logo size={30} />
        {fetes && <Bonnet size={22} />}
      </View>
      <View style={styles.tabRow}>
        {fetes && <Sapin size={18} />}
        {ONGLETS.map((o) => (
          <Pressable key={o.id} accessibilityRole="tab" accessibilityState={{ selected: onglet === o.id }} onPress={() => onOnglet(o.id)} hitSlop={10}>
            <Text style={[styles.tab, onglet !== o.id && styles.tabInactif]}>{o.nom}</Text>
          </Pressable>
        ))}
      </View>
      <View style={styles.actions}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={updateAvailable ? 'Mises à jour, une nouvelle version est disponible' : 'Mises à jour'}
        onPress={onOpenUpdates}
        hitSlop={8}
        style={styles.iconBtn}
      >
        <Svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke={colors.text} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <Path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
        </Svg>
        {updateAvailable && <View style={styles.badge} />}
      </Pressable>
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
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { position: 'absolute', top: 0, left: 0, right: 0, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  tab: { color: colors.text, fontSize: 16, fontWeight: '700', paddingBottom: 4, borderBottomWidth: 2, borderBottomColor: colors.lime },
  tabInactif: { color: colors.muted, borderBottomColor: 'transparent' },
  filter: { minHeight: 36, flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, borderRadius: 999, backgroundColor: 'rgba(28,31,41,0.85)', borderWidth: 1, borderColor: colors.borderStrong },
  filterText: { color: colors.text, fontSize: 13, fontWeight: '600' },
  tabRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  actions: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  iconBtn: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(28,31,41,0.85)', borderWidth: 1, borderColor: colors.borderStrong },
  badge: { position: 'absolute', top: 4, right: 4, width: 9, height: 9, borderRadius: 5, backgroundColor: colors.lime, borderWidth: 1.5, borderColor: colors.ink },
});
