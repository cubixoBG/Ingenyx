import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { Theme } from '../cards/schema';
import { ALL_THEMES } from '../feed/themes';
import { colors, themeStyles } from '../theme';

type Props = {
  visible: boolean;
  selected: Theme[];
  counts: Record<Theme, number>;
  onToggle: (theme: Theme) => void;
  onClose: () => void;
};

// Choix des thèmes du flux, en feuille qui monte du bas.
export function ThemePicker({ visible, selected, counts, onToggle, onClose }: Props) {
  const insets = useSafeAreaInsets();
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose} accessibilityLabel="Fermer" />
      <View style={[styles.sheet, { paddingBottom: insets.bottom + 20 }]}>
        <View style={styles.handle} />
        <Text style={styles.title}>Thèmes du flux</Text>
        <Text style={styles.subtitle}>Choisis ce que tu veux voir. Il en faut au moins un.</Text>
        <View style={styles.chips}>
          {ALL_THEMES.map((theme) => {
            const on = selected.includes(theme);
            const t = themeStyles[theme];
            return (
              <Pressable
                key={theme}
                accessibilityRole="switch"
                accessibilityState={{ checked: on }}
                onPress={() => onToggle(theme)}
                style={[styles.chip, on ? { backgroundColor: t.bg, borderColor: t.fg } : styles.chipOff]}
              >
                <Text style={[styles.chipText, { color: on ? t.fg : colors.muted }]}>{t.label}</Text>
                <Text style={[styles.chipCount, { color: on ? t.fg : colors.faint }]}>{counts[theme]}</Text>
              </Pressable>
            );
          })}
        </View>
        <Pressable accessibilityRole="button" onPress={onClose} style={styles.done}>
          <Text style={styles.doneText}>C'est bon</Text>
        </Pressable>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.55)' },
  sheet: { backgroundColor: colors.card, borderTopLeftRadius: 28, borderTopRightRadius: 28, paddingHorizontal: 20, paddingTop: 10, gap: 14 },
  handle: { alignSelf: 'center', width: 40, height: 5, borderRadius: 3, backgroundColor: colors.borderStrong, marginBottom: 6 },
  title: { color: colors.text, fontSize: 22, fontWeight: '700' },
  subtitle: { color: colors.muted, fontSize: 14 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  chip: { minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 16, borderRadius: 999, borderWidth: 1 },
  chipOff: { backgroundColor: colors.raised, borderColor: colors.borderStrong },
  chipText: { fontSize: 15, fontWeight: '600' },
  chipCount: { fontSize: 13 },
  done: { height: 54, borderRadius: 18, backgroundColor: colors.lime, alignItems: 'center', justifyContent: 'center', marginTop: 6 },
  doneText: { color: colors.ink, fontSize: 16, fontWeight: '700' },
});
