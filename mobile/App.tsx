import { StatusBar } from 'expo-status-bar';
import { useEffect, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { loadCards } from './src/cards/loadCards';
import { lotsEnCache, synchroniserLots } from './src/cards/remoteLots';
import type { Theme } from './src/cards/schema';
import starter from './src/cards/starter.json';
import { Feed } from './src/components/Feed';
import { ThemePicker } from './src/components/ThemePicker';
import { TopBar } from './src/components/TopBar';
import { loadThemes, saveThemes } from './src/feed/themePrefs';
import { ALL_THEMES, filterByThemes, toggleTheme } from './src/feed/themes';
import { colors } from './src/theme';

function Home() {
  const insets = useSafeAreaInsets();
  const [lots, setLots] = useState<unknown[]>([]);
  // Cartes des lots du VPS d'abord (les plus récentes), puis les cartes de départ.
  const { cards, rejected } = useMemo(() => loadCards([...lots, ...starter]), [lots]);
  if (__DEV__ && rejected.length) console.warn('Cartes rejetées :', rejected);

  useEffect(() => {
    lotsEnCache().then(setLots);
    synchroniserLots().then(async (change) => {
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
    <View style={styles.root}>
      {/* La clé remonte le flux quand la sélection ou les cartes changent, pour repartir de la première carte. */}
      <Feed key={`${selected.join(',')}-${visible.length}`} cards={visible} topInset={insets.top} />
      <TopBar topInset={insets.top} themeCount={selected.length} totalThemes={ALL_THEMES.length} onOpenThemes={() => setPickerOpen(true)} />
      <ThemePicker visible={pickerOpen} selected={selected} counts={counts} onToggle={onToggle} onClose={() => setPickerOpen(false)} />
      <StatusBar style="light" />
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <Home />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({ root: { flex: 1, backgroundColor: colors.ink } });
