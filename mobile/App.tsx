import { StatusBar } from 'expo-status-bar';
import { useEffect, useMemo, useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { verifierMiseAJour, type MiseAJour } from './src/appUpdate';
import { loadCards } from './src/cards/loadCards';
import { lotsEnCache, synchroniserLots } from './src/cards/remoteLots';
import type { Theme } from './src/cards/schema';
import starter from './src/cards/starter.json';
import { Feed } from './src/components/Feed';
import { Guirlande, Neige, periodeDesFetes } from './src/components/Noel';
import { ThemePicker } from './src/components/ThemePicker';
import { UpdateScreen } from './src/components/UpdateScreen';
import { TopBar } from './src/components/TopBar';
import { loadThemes, saveThemes } from './src/feed/themePrefs';
import { ALL_THEMES, filterByThemes, toggleTheme } from './src/feed/themes';
import { colors } from './src/theme';

function Home() {
  const insets = useSafeAreaInsets();
  const fetes = periodeDesFetes(new Date());
  const [lots, setLots] = useState<unknown[]>([]);
  const [alerte, setAlerte] = useState<string | null>(null);
  const [maj, setMaj] = useState<MiseAJour | null>(null);
  const [majVue, setMajVue] = useState(false); // bandeau fermé avec « Plus tard »
  const [pageMaj, setPageMaj] = useState(false);
  // Cartes des lots du VPS d'abord (les plus récentes), puis les cartes de départ.
  const { cards, rejected } = useMemo(() => loadCards([...lots, ...starter]), [lots]);
  if (__DEV__ && rejected.length) console.warn('Cartes rejetées :', rejected);

  useEffect(() => {
    lotsEnCache().then(setLots);
    verifierMiseAJour().then((v) => setMaj(v.maj));
    synchroniserLots().then(async ({ change, alerte }) => {
      setAlerte(alerte);
      if (change) setLots(await lotsEnCache());
    });
  }, []);

  const [selected, setSelected] = useState<Theme[]>(ALL_THEMES);
  const [pickerOpen, setPickerOpen] = useState(false);

  useEffect(() => {
    loadThemes().then(setSelected);
  }, []);

  const onToggle = (theme: Theme) => {
    const next = toggleTheme(selected, theme);
    setSelected(next);
    saveThemes(next);
  };

  const visible = useMemo(() => filterByThemes(cards, selected), [cards, selected]);
  const counts = useMemo(
    () => Object.fromEntries(ALL_THEMES.map((t) => [t, cards.filter((c) => c.theme === t).length])) as Record<Theme, number>,
    [cards],
  );

  return (
    <View style={[styles.root, Platform.OS === 'web' && styles.web]}>
      {/* La clé remonte le flux quand la sélection ou les cartes changent, pour repartir de la première carte. */}
      <Feed key={`${selected.join(',')}-${visible.length}`} cards={visible} topInset={insets.top} />
      {fetes && <Neige />}
      <TopBar fetes={fetes} topInset={insets.top} themeCount={selected.length} totalThemes={ALL_THEMES.length} onOpenThemes={() => setPickerOpen(true)} onOpenUpdates={() => setPageMaj(true)} updateAvailable={!!maj} />
      {fetes && <Guirlande top={insets.top + 50} />}
      <View pointerEvents="box-none" style={[styles.bandeaux, { top: insets.top + (fetes ? 76 : 56) }]}>
        {maj && !majVue && (
          <View style={[styles.alerte, styles.maj]}>
            <Pressable accessibilityRole="button" accessibilityHint="Ouvre la page des mises à jour" onPress={() => setPageMaj(true)} style={styles.majTexte}>
              <Text style={styles.alerteTexte}>Nouvelle version {maj.version} disponible. Touche pour l'installer.</Text>
            </Pressable>
            <Pressable accessibilityRole="button" onPress={() => setMajVue(true)} hitSlop={8}>
              <Text style={styles.plusTard}>Plus tard</Text>
            </Pressable>
          </View>
        )}
        {alerte && (
          <Pressable accessibilityRole="alert" accessibilityHint="Touche pour fermer" onPress={() => setAlerte(null)} style={styles.alerte}>
            <Text style={styles.alerteTexte}>{alerte}</Text>
          </Pressable>
        )}
      </View>
      <UpdateScreen visible={pageMaj} onClose={() => setPageMaj(false)} onResultat={(v) => !v.erreur && setMaj(v.maj)} />
      <ThemePicker visible={pickerOpen} selected={selected} counts={counts} onToggle={onToggle} onClose={() => setPickerOpen(false)} />
      <StatusBar style="light" />
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider style={styles.root}>
      <Home />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.ink },
  // Sur un écran d'ordinateur, le flux garde une largeur de téléphone pour rester lisible.
  web: { width: '100%', maxWidth: 480, alignSelf: 'center', overflow: 'hidden' },
  bandeaux: { position: 'absolute', left: 16, right: 16, gap: 8 },
  alerte: { padding: 12, borderRadius: 12, backgroundColor: colors.raised, borderWidth: 1, borderColor: colors.warning },
  alerteTexte: { color: colors.text, fontSize: 13 },
  maj: { borderColor: colors.lime, flexDirection: 'row', alignItems: 'center', gap: 12 },
  majTexte: { flex: 1 },
  plusTard: { color: colors.muted, fontSize: 13, fontWeight: '600' },
});
