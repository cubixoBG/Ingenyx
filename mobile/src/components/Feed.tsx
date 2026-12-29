import { useCallback, useEffect, useMemo, useRef, useState, type ReactElement } from 'react';
import { FlatList, Platform, StyleSheet, View, type LayoutChangeEvent, type NativeScrollEvent, type NativeSyntheticEvent } from 'react-native';
import type { Card } from '../cards/schema';
import { buildLoop, cartesPassees, COPIES, initialIndex, recenter as recentrer, type LoopItem } from '../feed/loop';
import { CardPage } from './CardPage';

// `boucle` : le flux tourne sans fin (« Réviser ») ; sinon il se termine par `fin` (« Pour toi »).
type Props = { cards: Card[]; topInset: number; boucle: boolean; fin: ReactElement; onVue: (id: string) => void };

// Flux vertical plein écran, une carte à la fois (ADR 0011 et 0017).
export function Feed({ cards, topInset, boucle, fin, onVue }: Props) {
  const depart = boucle ? initialIndex(cards.length) : 0;
  const recenter = useCallback((index: number, count: number) => (boucle ? recentrer(index, count) : null), [boucle]);
  const [height, setHeight] = useState(0);
  const listRef = useRef<FlatList<LoopItem<Card>>>(null);
  const indexRef = useRef(depart);
  const vueRef = useRef(depart); // dernière position comptée pour les cartes vues
  const data = useMemo(() => buildLoop(cards, boucle ? COPIES : 1), [cards, boucle]);

  // Sur le web, initialScrollIndex ne fait pas défiler la liste : on la place à la main sur la carte de départ.
  useEffect(() => {
    if (Platform.OS === 'web' && height && boucle) requestAnimationFrame(() => listRef.current?.scrollToIndex({ index: indexRef.current, animated: false }));
  }, [height, boucle]);

  const onLayout = (e: LayoutChangeEvent) => setHeight(Math.round(e.nativeEvent.layout.height));

  const onMomentumScrollEnd = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      if (!height) return;
      const index = Math.round(e.nativeEvent.contentOffset.y / height);
      const target = recenter(index, cards.length);
      indexRef.current = target ?? index;
      if (target !== null) listRef.current?.scrollToIndex({ index: target, animated: false });
    },
    [height, cards.length, recenter],
  );

  const onScroll = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      if (!height) return;
      const index = Math.max(0, Math.round(e.nativeEvent.contentOffset.y / height));
      indexRef.current = index;
      if (index === vueRef.current) return;
      for (const i of cartesPassees(vueRef.current, boucle ? index : Math.min(index, cards.length), cards.length, boucle)) onVue(cards[i].id);
      vueRef.current = index;
    },
    [height, cards, boucle, onVue],
  );

  // Bouton « J'ai compris » : carte suivante, en restant dans la copie du milieu.
  const goNext = useCallback(() => {
    const list = listRef.current;
    if (!list) return;
    const next = indexRef.current + 1;
    const shifted = recenter(next, cards.length);
    if (shifted === null) {
      // Par position et non par index : l'écran de fin n'est pas une carte de la liste.
      if (next <= data.length) list.scrollToOffset({ offset: next * height, animated: true });
      indexRef.current = Math.min(next, data.length);
      return;
    }
    list.scrollToIndex({ index: shifted - 1, animated: false });
    requestAnimationFrame(() => list.scrollToIndex({ index: shifted, animated: true }));
    indexRef.current = shifted;
  }, [cards.length, data.length, height, recenter]);

  return (
    <View style={styles.fill} onLayout={onLayout}>
      {height > 0 && cards.length > 0 ? (
        <FlatList
          ref={listRef}
          data={data}
          keyExtractor={(d) => d.key}
          renderItem={({ item }) => <CardPage card={item.item} height={height} topInset={topInset} onNext={goNext} />}
          getItemLayout={(_, index) => ({ length: height, offset: height * index, index })}
          initialScrollIndex={depart}
          ListFooterComponent={boucle ? undefined : <View style={{ height }}>{fin}</View>}
          snapToInterval={height}
          snapToAlignment="start"
          decelerationRate="fast"
          disableIntervalMomentum
          showsVerticalScrollIndicator={false}
          onMomentumScrollEnd={onMomentumScrollEnd}
          onScroll={onScroll}
          scrollEventThrottle={32}
          windowSize={3}
          initialNumToRender={2}
          maxToRenderPerBatch={2}
        />
      ) : (
        fin
      )}
    </View>
  );
}

const styles = StyleSheet.create({ fill: { flex: 1 } });
