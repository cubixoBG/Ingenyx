import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, StyleSheet, useWindowDimensions } from 'react-native';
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
    const tomber = (f: (typeof flocons)[number], de: number) => {
      f.chute.setValue(de);
      Animated.timing(f.chute, { toValue: 1, duration: f.duree * (1 - de), easing: Easing.linear, useNativeDriver: true }).start(({ finished }) => {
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
