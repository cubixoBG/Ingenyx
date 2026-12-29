import { Fragment } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { Diagram as DiagramSpec } from '../../cards/schema';
import { colors } from '../../theme';

export function Diagram({ spec }: { spec: DiagramSpec }) {
  if (spec.type === 'barres') {
    const max = Math.max(...spec.items.map((i) => i.value), 1);
    return (
      <View style={styles.box}>
        {spec.intro ? <Text style={styles.intro}>{spec.intro}</Text> : null}
        {spec.items.map((item, i) => (
          <View key={item.label} style={styles.barRow}>
            <Text style={styles.barLabel} numberOfLines={1}>{item.label}</Text>
            <View style={styles.track}>
              <View style={[styles.fill, { width: `${(item.value / max) * 100}%`, backgroundColor: i === 0 ? colors.lime : colors.violet }]} />
            </View>
            <Text style={styles.barValue}>{item.value} {spec.unit ?? '%'}</Text>
          </View>
        ))}
        {spec.caption ? <Text style={styles.caption}>{spec.caption}</Text> : null}
      </View>
    );
  }
  if (spec.type === 'etapes') {
    return (
      <View style={[styles.box, styles.steps]}>
        {spec.steps.map((step, i) => (
          <Fragment key={i}>
            {i > 0 ? <Text style={styles.arrow}>↓</Text> : null}
            <View style={styles.step}>
              <Text style={styles.stepText}>{step}</Text>
            </View>
          </Fragment>
        ))}
        {spec.boucle ? <Text style={styles.loop}>↺ puis on recommence</Text> : null}
      </View>
    );
  }
  if (spec.type === 'comparaison') {
    return (
      <View style={styles.columns}>
        {spec.columns.map((col, i) => (
          <View key={col.title} style={[styles.box, styles.column]}>
            <Text style={[styles.columnTitle, { color: i === 0 ? colors.lime : '#C79BFF' }]}>{col.title}</Text>
            {col.points.map((p) => <Text key={p} style={styles.columnText}>{p}</Text>)}
          </View>
        ))}
      </View>
    );
  }
  return (
    <View style={styles.box}>
      <Text style={styles.formula} accessibilityRole="text">{spec.expression}</Text>
      {spec.legend.map((l) => (
        <View key={l.symbol} style={styles.legendRow}>
          <Text style={styles.symbol}>{l.symbol}</Text>
          <Text style={styles.meaning}>{l.meaning}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { backgroundColor: colors.ink, borderRadius: 20, padding: 18, gap: 10 },
  intro: { color: colors.muted, fontSize: 13 },
  barRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  barLabel: { width: 70, color: colors.text, fontSize: 14 },
  track: { flex: 1, height: 14, borderRadius: 7, backgroundColor: colors.border, overflow: 'hidden' },
  fill: { height: 14, borderRadius: 7 },
  barValue: { width: 40, textAlign: 'right', color: colors.muted, fontSize: 13 },
  caption: { color: colors.faint, fontSize: 12, marginTop: 2 },
  steps: { gap: 0, padding: 12 },
  step: { backgroundColor: colors.raised, borderRadius: 12, borderWidth: 1, borderColor: colors.borderStrong, paddingVertical: 5, paddingHorizontal: 12 },
  stepText: { color: colors.text, fontSize: 14, lineHeight: 19, textAlign: 'center' },
  arrow: { color: colors.lime, fontSize: 13, lineHeight: 15, textAlign: 'center' },
  loop: { color: colors.lime, fontSize: 13, textAlign: 'center', marginTop: 6 },
  columns: { flexDirection: 'row', gap: 10 },
  column: { flex: 1, padding: 14, gap: 8 },
  columnTitle: { fontSize: 15, fontWeight: '700' },
  columnText: { color: colors.textSoft, fontSize: 14, lineHeight: 19 },
  formula: { color: colors.text, fontSize: 28, fontWeight: '700', textAlign: 'center', paddingVertical: 6 },
  legendRow: { flexDirection: 'row', gap: 10 },
  symbol: { minWidth: 34, color: colors.lime, fontSize: 15, fontWeight: '700' },
  meaning: { flex: 1, color: colors.textSoft, fontSize: 14, lineHeight: 20 },
});
