import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FlatList, Platform, StyleSheet, View, type LayoutChangeEvent, type NativeScrollEvent, type NativeSyntheticEvent } from 'react-native';
import type { Card } from '../cards/schema';
import { buildLoop, initialIndex, recenter, type LoopItem } from '../feed/loop';
import { CardPage } from './CardPage';

type Props = { cards: Card[]; topInset: number };

// Flux vertical plein écran, une carte à la fois, en boucle (ADR 0011).
export function Feed({ cards, topInset }: Props) {
  const [height, setHeight] = useState(0);
  const listRef = useRef<FlatList<LoopItem<Card>>>(null);
  const indexRef = useRef(initialIndex(cards.length));
  const data = useMemo(() => buildLoop(cards), [cards]);

  // Sur le web, initialScrollIndex ne fait pas défiler la liste : on la place à la main sur la carte de départ.
  useEffect(() => {
    if (Platform.OS === 'web' && height) requestAnimationFrame(() => listRef.current?.scrollToIndex({ index: indexRef.current, animated: false }));
  }, [height]);

  const onLayout = (e: LayoutChangeEvent) => setHeight(Math.round(e.nativeEvent.layout.height));

  const onMomentumScrollEnd = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      if (!height) return;
      const index = Math.round(e.nativeEvent.contentOffset.y / height);
      const target = recenter(index, cards.length);
      indexRef.current = target ?? index;
      if (target !== null) listRef.current?.scrollToIndex({ index: target, animated: false });
    },
    [height, cards.length],
  );

  const onScroll = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      if (height) indexRef.current = Math.round(e.nativeEvent.contentOffset.y / height);
    },
    [height],
  );

  // Bouton « J'ai compris » : carte suivante, en restant dans la copie du milieu.
  const goNext = useCallback(() => {
    const list = listRef.current;
    if (!list) return;
    const next = indexRef.current + 1;
    const shifted = recenter(next, cards.length);
    if (shifted === null) {
      list.scrollToIndex({ index: next, animated: true });
      indexRef.current = next;
      return;
    }
    list.scrollToIndex({ index: shifted - 1, animated: false });
    requestAnimationFrame(() => list.scrollToIndex({ index: shifted, animated: true }));
    indexRef.current = shifted;
  }, [cards.length]);

  return (
    <View style={styles.fill} onLayout={onLayout}>
      {height > 0 && cards.length > 0 ? (
        <FlatList
          ref={listRef}
          data={data}
          keyExtractor={(d) => d.key}
          renderItem={({ item }) => <CardPage card={item.item} height={height} topInset={topInset} onNext={goNext} />}
          getItemLayout={(_, index) => ({ length: height, offset: height * index, index })}
          initialScrollIndex={initialIndex(cards.length)}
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
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({ fill: { flex: 1 } });
