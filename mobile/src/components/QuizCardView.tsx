import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { QuizCard } from '../cards/schema';
import { colors } from '../theme';

const LETTERS = ['A', 'B', 'C', 'D'];

export function QuizCardView({ card }: { card: QuizCard }) {
  const [picked, setPicked] = useState<number | null>(null);
  const answered = picked !== null;
  const correct = picked === card.answer;

  return (
    <View style={styles.wrap}>
      <Text style={styles.question}>{card.question}</Text>
      <View style={styles.choices}>
        {card.choices.map((choice, i) => {
          const isAnswer = answered && i === card.answer;
          const isWrongPick = answered && i === picked && !correct;
          return (
            <Pressable
              key={choice}
              accessibilityRole="button"
              accessibilityState={{ disabled: answered, selected: i === picked }}
              disabled={answered}
              onPress={() => setPicked(i)}
              style={[styles.choice, isAnswer && styles.choiceGood, isWrongPick && styles.choiceBad]}
            >
              <View style={[styles.badge, isAnswer && styles.badgeGood, isWrongPick && styles.badgeBad]}>
                <Text style={[styles.badgeText, (isAnswer || isWrongPick) && styles.badgeTextDark]}>{LETTERS[i]}</Text>
              </View>
              <Text style={styles.choiceText}>{choice}</Text>
            </Pressable>
          );
        })}
      </View>
      {answered ? (
        <View style={styles.feedback}>
          <Text style={[styles.feedbackTitle, { color: correct ? colors.lime : colors.danger }]}>
            {correct ? 'Bien joué !' : 'Pas tout à fait.'}
          </Text>
          <Text style={styles.feedbackText}>{card.explanation}</Text>
        </View>
      ) : (
        <Text style={styles.hint}>Touche une réponse.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 14 },
  question: { color: colors.text, fontSize: 22, fontWeight: '700', lineHeight: 28 },
  choices: { gap: 10 },
  choice: {
    minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10, paddingHorizontal: 14,
    borderRadius: 16, borderWidth: 1, borderColor: colors.borderStrong, backgroundColor: colors.raised,
  },
  choiceGood: { borderColor: colors.lime, backgroundColor: '#232A10' },
  choiceBad: { borderColor: colors.danger, backgroundColor: '#2E1A14' },
  badge: { width: 28, height: 28, borderRadius: 9, backgroundColor: colors.border, alignItems: 'center', justifyContent: 'center' },
  badgeGood: { backgroundColor: colors.lime },
  badgeBad: { backgroundColor: colors.danger },
  badgeText: { color: colors.text, fontWeight: '700', fontSize: 13 },
  badgeTextDark: { color: colors.ink },
  choiceText: { flex: 1, color: colors.text, fontSize: 15, lineHeight: 20 },
  feedback: { backgroundColor: colors.ink, borderRadius: 16, padding: 14, gap: 4 },
  feedbackTitle: { fontSize: 15, fontWeight: '700' },
  feedbackText: { color: colors.textSoft, fontSize: 14, lineHeight: 20 },
  hint: { color: colors.muted, fontSize: 14 },
});
