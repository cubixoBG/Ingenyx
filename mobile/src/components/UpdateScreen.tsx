import { useEffect, useState } from 'react';
import { ActivityIndicator, Linking, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { VERSION, verifierMiseAJour, type Verification } from '../appUpdate';
import { colors } from '../theme';
import { Logo } from './Logo';

type Props = { visible: boolean; onClose: () => void; onResultat: (v: Verification) => void };
type Etat = { statut: 'recherche' } | ({ statut: 'fini'; heure: string } & Verification);

// Page « Mises à jour », comme dans les réglages d'un téléphone (ADR 0014).
export function UpdateScreen({ visible, onClose, onResultat }: Props) {
  const insets = useSafeAreaInsets();
  const [etat, setEtat] = useState<Etat>({ statut: 'recherche' });

  const rechercher = async () => {
    setEtat({ statut: 'recherche' });
    const v = await verifierMiseAJour();
    setEtat({ statut: 'fini', heure: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }), ...v });
    onResultat(v);
  };

  useEffect(() => {
    if (visible) rechercher();
    // Une recherche à chaque ouverture de la page.
  }, [visible]);

  const maj = etat.statut === 'fini' ? etat.maj : null;

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View style={[styles.page, { paddingTop: insets.top + 8, paddingBottom: insets.bottom + 16 }]}>
        <View style={styles.header}>
          <Pressable accessibilityRole="button" onPress={onClose} hitSlop={12} style={styles.back}>
            <Svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke={colors.text} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
              <Path d="M15 18l-6-6 6-6" />
            </Svg>
            <Text style={styles.backText}>Retour</Text>
          </Pressable>
        </View>

        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.title} accessibilityRole="header">Mises à jour</Text>

          <View style={styles.card}>
            <Logo size={56} />
            <View style={styles.appInfo}>
              <Text style={styles.appName}>Ingenyx</Text>
              <Text style={styles.muted}>Version {VERSION}</Text>
            </View>
          </View>

          <View style={[styles.card, styles.status, maj && styles.statusMaj]} accessibilityLiveRegion="polite">
            {etat.statut === 'recherche' ? (
              <View style={styles.row}>
                <ActivityIndicator color={colors.lime} />
                <Text style={styles.statusText}>Recherche de mises à jour…</Text>
              </View>
            ) : maj ? (
              <>
                <Text style={styles.badge}>Nouvelle version</Text>
                <Text style={styles.statusTitle}>Ingenyx {maj.version}</Text>
                {maj.notes ? <Text style={styles.notes}>{maj.notes}</Text> : null}
                <Pressable accessibilityRole="link" onPress={() => Linking.openURL(maj.apk)} style={styles.primary}>
                  <Text style={styles.primaryText}>Télécharger et installer</Text>
                </Pressable>
                <Text style={styles.hint}>L'APK s'ouvre dans ton navigateur. La première fois, Android te demande d'autoriser l'installation depuis celui-ci. Tes thèmes et tes cartes sont gardés.</Text>
              </>
            ) : etat.erreur ? (
              <>
                <Text style={styles.statusTitle}>Impossible de vérifier</Text>
                <Text style={styles.muted}>Pas de connexion au serveur d'Ingenyx. Réessaie quand tu es en ligne.</Text>
              </>
            ) : (
              <View style={styles.row}>
                <View style={styles.check}>
                  <Svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke={colors.ink} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
                    <Path d="M5 12.5l4.5 4.5L19 7.5" />
                  </Svg>
                </View>
                <View style={styles.appInfo}>
                  <Text style={styles.statusTitle}>Ingenyx est à jour</Text>
                  <Text style={styles.muted}>Dernière vérification à {etat.heure}</Text>
                </View>
              </View>
            )}
          </View>

          {!maj && (
            <Pressable accessibilityRole="button" disabled={etat.statut === 'recherche'} onPress={rechercher} style={[styles.secondary, etat.statut === 'recherche' && styles.disabled]}>
              <Text style={styles.secondaryText}>Rechercher des mises à jour</Text>
            </Pressable>
          )}

          <Text style={styles.footnote}>Les nouvelles cartes arrivent toutes seules chaque nuit, sans mise à jour. Une mise à jour de l'appli apporte de nouvelles fonctions, par exemple de nouveaux types de cartes.</Text>
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.ink, paddingHorizontal: 20 },
  header: { height: 44, flexDirection: 'row', alignItems: 'center' },
  back: { flexDirection: 'row', alignItems: 'center', gap: 4, minHeight: 44 },
  backText: { color: colors.text, fontSize: 16 },
  content: { gap: 14, paddingTop: 8, paddingBottom: 24 },
  title: { color: colors.text, fontSize: 32, fontWeight: '700', marginBottom: 6 },
  card: { backgroundColor: colors.card, borderRadius: 20, borderWidth: 1, borderColor: colors.border, padding: 18, flexDirection: 'row', alignItems: 'center', gap: 16 },
  appInfo: { flex: 1, gap: 2 },
  appName: { color: colors.text, fontSize: 20, fontWeight: '700' },
  muted: { color: colors.muted, fontSize: 14 },
  status: { flexDirection: 'column', alignItems: 'stretch', gap: 10 },
  statusMaj: { borderColor: colors.lime },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  statusText: { color: colors.textSoft, fontSize: 15 },
  statusTitle: { color: colors.text, fontSize: 18, fontWeight: '700' },
  check: { width: 34, height: 34, borderRadius: 17, backgroundColor: colors.lime, alignItems: 'center', justifyContent: 'center' },
  badge: { alignSelf: 'flex-start', color: colors.ink, backgroundColor: colors.lime, fontSize: 12, fontWeight: '700', paddingHorizontal: 10, paddingVertical: 3, borderRadius: 999, overflow: 'hidden' },
  notes: { color: colors.textSoft, fontSize: 15, lineHeight: 21 },
  primary: { height: 52, borderRadius: 16, backgroundColor: colors.lime, alignItems: 'center', justifyContent: 'center', marginTop: 4 },
  primaryText: { color: colors.ink, fontSize: 16, fontWeight: '700' },
  hint: { color: colors.muted, fontSize: 13, lineHeight: 18 },
  secondary: { height: 50, borderRadius: 16, borderWidth: 1, borderColor: colors.borderStrong, backgroundColor: colors.raised, alignItems: 'center', justifyContent: 'center' },
  secondaryText: { color: colors.text, fontSize: 15, fontWeight: '600' },
  disabled: { opacity: 0.5 },
  footnote: { color: colors.faint, fontSize: 13, lineHeight: 19, marginTop: 6 },
});
