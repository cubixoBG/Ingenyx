import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, StyleSheet, useWindowDimensions, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

// Décor des fêtes : du 1er décembre au 6 janvier, puis il disparaît tout seul.
export function periodeDesFetes(d: Date): boolean {
  return d.getMonth() === 11 || (d.getMonth() === 0 && d.getDate() <= 6);
}

const FLOCONS = 24;

// Neige qui tombe par-dessus le flux, sans bloquer les gestes.
export function Neige() {
  const { width, height } = useWindowDimensions();
  const [calme, setCalme] = useState(true); // pas d'animation tant qu'on ne sait pas si « réduire les animations » est activé
  const flocons = useRef(
    Array.from({ length: FLOCONS }, () => ({
      x: Math.random(),
      taille: 3 + Math.random() * 4,
      duree: 7000 + Math.random() * 7000,
      depart: Math.random(),
      chute: new Animated.Value(0),
    })),
  ).current;

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setCalme);
  }, []);

  useEffect(() => {
    if (calme) return;
    let fini = false;
    // isInteraction: false : sinon, sur le web, la liste attend la fin des animations pour dessiner les cartes suivantes.
    const tomber = (f: (typeof flocons)[number], de: number) => {
      f.chute.setValue(de);
      Animated.timing(f.chute, { toValue: 1, duration: f.duree * (1 - de), easing: Easing.linear, useNativeDriver: true, isInteraction: false }).start(({ finished }) => {
        if (finished && !fini) tomber(f, 0);
      });
    };
    flocons.forEach((f) => tomber(f, f.depart)); // chaque flocon part d'une hauteur différente
    return () => {
      fini = true;
      flocons.forEach((f) => f.chute.stopAnimation());
    };
  }, [calme]);

  if (calme) return null;
  return (
    <Animated.View pointerEvents="none" style={StyleSheet.absoluteFill} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {flocons.map((f, i) => (
        <Animated.View
          key={i}
          style={{
            position: 'absolute',
            left: f.x * width,
            top: -10,
            width: f.taille,
            height: f.taille,
            borderRadius: f.taille / 2,
            backgroundColor: 'rgba(255,255,255,0.75)',
            transform: [
              { translateY: f.chute.interpolate({ inputRange: [0, 1], outputRange: [0, height + 20] }) },
              { translateX: f.chute.interpolate({ inputRange: [0, 0.25, 0.5, 0.75, 1], outputRange: [0, 12, 0, -12, 0] }) },
            ],
          }}
        />
      ))}
    </Animated.View>
  );
}

// Bonnet de Noël posé sur le logo.
export function Bonnet({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" style={{ position: 'absolute', top: -size * 0.55, left: size * 0.1 }}>
      <Path d="M3 17C5 8 11 3 17 5l3 7-3-2c-3-1-6 2-7 7z" fill="#D7263D" />
      <Path d="M2 16.5c3-1.5 7-1.5 9 0.5v3c-3-1.5-6-1.5-9 0z" fill="#F5F5F5" />
      <Circle cx={20} cy={12.5} r={2.3} fill="#F5F5F5" />
    </Svg>
  );
}

const AMPOULES = ['#FF4D5E', '#FFD166', '#4ADE80', '#6CB8FF'];
const PAS = 32;

// Guirlande lumineuse sous la barre du haut : une ampoule sur deux s'allume quand l'autre s'éteint.
export function Guirlande({ top }: { top: number }) {
  const { width } = useWindowDimensions();
  const [calme, setCalme] = useState(true);
  const lueur = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setCalme);
  }, []);

  useEffect(() => {
    if (calme) return;
    const a = Animated.loop(
      Animated.sequence([
        Animated.timing(lueur, { toValue: 0.25, duration: 900, useNativeDriver: true, isInteraction: false }),
        Animated.timing(lueur, { toValue: 1, duration: 900, useNativeDriver: true, isInteraction: false }),
      ]),
    );
    a.start();
    return () => a.stop();
  }, [calme]);

  const n = Math.ceil(width / PAS);
  const fil = Array.from({ length: n }, (_, i) => `Q${i * PAS + PAS / 2} 14 ${(i + 1) * PAS} 4`).join(' ');
  const ampoules = (pair: number) => (
    <Svg width={width} height={24}>
      {Array.from({ length: n }, (_, i) => i)
        .filter((i) => i % 2 === pair)
        .map((i) => <Circle key={i} cx={i * PAS + PAS / 2} cy={13} r={3.5} fill={AMPOULES[i % AMPOULES.length]} />)}
    </Svg>
  );
  return (
    <View pointerEvents="none" style={{ position: 'absolute', top, left: 0, right: 0, height: 24 }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Svg width={width} height={24}>
        <Path d={`M0 4 ${fil}`} stroke="#3B5E34" strokeWidth={1.5} fill="none" />
      </Svg>
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: lueur }]}>{ampoules(0)}</Animated.View>
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: lueur.interpolate({ inputRange: [0.25, 1], outputRange: [1, 0.25] }) }]}>{ampoules(1)}</Animated.View>
    </View>
  );
}

// Petit sapin à côté de « Pour toi ».
export function Sapin({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M12 2l4 6h-2l4 6h-2l4 6H4l4-6H6l4-6H8z" fill="#3FA34D" />
      <Path d="M11 20h2v3h-2z" fill="#8B5A2B" />
      <Circle cx={12} cy={2.5} r={1.6} fill="#FFD166" />
      <Circle cx={10} cy={11} r={1} fill="#FF4D5E" />
      <Circle cx={14} cy={16} r={1} fill="#6CB8FF" />
      <Circle cx={9} cy={17} r={1} fill="#FFD166" />
    </Svg>
  );
}
