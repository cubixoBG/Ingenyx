import { StatusBar } from 'expo-status-bar';
import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { loadCards } from './src/cards/loadCards';
import starter from './src/cards/starter.json';
import { Feed } from './src/components/Feed';
import { TopBar } from './src/components/TopBar';
import { colors } from './src/theme';

function Home() {
  const insets = useSafeAreaInsets();
  const { cards, rejected } = useMemo(() => loadCards(starter), []);
  if (__DEV__ && rejected.length) console.warn('Cartes rejetées :', rejected);
  return (
    <View style={styles.root}>
      <Feed cards={cards} topInset={insets.top} />
      <TopBar topInset={insets.top} />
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
