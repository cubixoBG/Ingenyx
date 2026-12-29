import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AppState, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { verifierMiseAJour, type MiseAJour } from './src/appUpdate';
import { loadCards } from './src/cards/loadCards';
import { lotsEnCache, synchroniserLots } from './src/cards/remoteLots';
import type { Theme } from './src/cards/schema';
import starter from './src/cards/starter.json';
import { Feed } from './src/components/Feed';
import { FinDuFlux } from './src/components/FinDuFlux';
import { Guirlande, Neige, periodeDesFetes } from './src/components/Noel';
import { ThemePicker } from './src/components/ThemePicker';
import { UpdateScreen } from './src/components/UpdateScreen';
import { TopBar } from './src/components/TopBar';
import { loadThemes, saveThemes } from './src/feed/themePrefs';
import { ALL_THEMES, filterByThemes, toggleTheme } from './src/feed/themes';
import { cartesDeLOnglet, enregistrerVues, lireVues, marquer, type Onglet } from './src/feed/vues';
import { colors } from './src/theme';

function Home() {
  const insets = useSafeAreaInsets();
  const fetes = periodeDesFetes(new Date());
  const [lots, setLots] = useState<unknown[]>([]);
  const [pret, setPret] = useState(false); // cartes et cartes vues lues sur le téléphone
  const [onglet, setOnglet] = useState<Onglet>('pour-toi');
  // `vuesRef` suit chaque swipe ; `vues` n'est rafraîchi qu'en changeant d'onglet, de thèmes ou de lots,
  // pour qu'une carte ne disparaisse pas du flux pendant qu'on le parcourt.
  const vuesRef = useRef<string[]>([]);
  const [vues, setVues] = useState<string[]>([]);
  const [alerte, setAlerte] = useState<string | null>(null);
  const derniereAlerte = useRef<string | null>(null);
  const [maj, setMaj] = useState<MiseAJour | null>(null);
  const [majVue, setMajVue] = useState(false); // bandeau fermé avec « Plus tard »
  const [pageMaj, setPageMaj] = useState(false);
  // Cartes des lots du VPS d'abord (les plus récentes), puis les cartes de départ.
  const { cards, rejected } = useMemo(() => loadCards([...lots, ...starter]), [lots]);
  if (__DEV__ && rejected.length) console.warn('Cartes rejetées :', rejected);

  useEffect(() => {
    const lecture = Promise.all([lotsEnCache(), lireVues()]).then(([l, v]) => {
      vuesRef.current = v;
      setVues(v);
      setLots(l);
      setPret(true);
    });
    verifierMiseAJour().then((v) => setMaj(v.maj));
    const synchroniser = async () => {
      const { change, alerte } = await synchroniserLots();
      // Une alerte déjà fermée ne revient pas à chaque retour dans l'appli.
      if (alerte !== derniereAlerte.current) setAlerte(alerte);
      derniereAlerte.current = alerte;
      if (!change) return;
      await lecture;
      const nouveaux = await lotsEnCache();
      setVues(vuesRef.current);
      setLots(nouveaux);
    };
    synchroniser();
    // Android garde l'appli en mémoire : sans ça, elle ne verrait pas les nouveaux lots avant un redémarrage complet.
    const abonnement = AppState.addEventListener('change', (etat) => {
      if (etat === 'active') synchroniser();
    });
    return () => abonnement.remove();
  }, []);

  const [selected, setSelected] = useState<Theme[]>(ALL_THEMES);
  const [pickerOpen, setPickerOpen] = useState(false);

  useEffect(() => {
    loadThemes().then(setSelected);
  }, []);

  const onToggle = (theme: Theme) => {
    const next = toggleTheme(selected, theme);
    setSelected(next);
    setVues(vuesRef.current);
    saveThemes(next);
  };

  const changerOnglet = (o: Onglet) => {
    setVues(vuesRef.current);
    setOnglet(o);
  };

  const onVue = useCallback((id: string) => {
    vuesRef.current = marquer(vuesRef.current, id);
    enregistrerVues(vuesRef.current);
  }, []);

  const visible = useMemo(() => cartesDeLOnglet(filterByThemes(cards, selected), vues, onglet), [cards, selected, vues, onglet]);
  const counts = useMemo(
    () => Object.fromEntries(ALL_THEMES.map((t) => [t, cards.filter((c) => c.theme === t).length])) as Record<Theme, number>,
    [cards],
  );

  return (
    <View style={[styles.root, Platform.OS === 'web' && styles.web]}>
      {/* La clé remonte le flux quand la sélection ou les cartes changent, pour repartir de la première carte. */}
      {pret && (
        <Feed
          key={`${onglet}-${selected.join(',')}-${visible.length}-${visible[0]?.id}`}
          cards={visible}
          topInset={insets.top}
          boucle={onglet === 'reviser'}
          fin={<FinDuFlux onglet={onglet} aReviser={visible.length > 0 || vues.length > 0} onChanger={changerOnglet} />}
          onVue={onVue}
        />
      )}
      {fetes && <Neige />}
      <TopBar onglet={onglet} onOnglet={changerOnglet} fetes={fetes} topInset={insets.top} themeCount={selected.length} totalThemes={ALL_THEMES.length} onOpenThemes={() => setPickerOpen(true)} onOpenUpdates={() => setPageMaj(true)} updateAvailable={!!maj} />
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
