import Svg, { Circle, Ellipse, Rect } from 'react-native-svg';
import { colors } from '../theme';

// Logo Orbite, version petite taille (ADR 0010).
export function Logo({ size = 30 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 160 160" accessibilityLabel="Ingenyx">
      <Rect width={160} height={160} rx={38} fill={colors.lime} />
      <Ellipse cx={80} cy={80} rx={54} ry={22} fill="none" stroke={colors.ink} strokeWidth={13} transform="rotate(45 80 80)" />
      <Ellipse cx={80} cy={80} rx={54} ry={22} fill="none" stroke={colors.ink} strokeWidth={13} transform="rotate(-45 80 80)" />
      <Circle cx={80} cy={80} r={16} fill={colors.violet} />
    </Svg>
  );
}
