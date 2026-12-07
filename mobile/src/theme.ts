// Identité visuelle : voir Documents/ADR/0010-identite-visuelle.md
export const colors = {
  ink: '#0E0F13',
  card: '#161820',
  raised: '#1C1F29',
  border: '#262935',
  borderStrong: '#3A3E4D',
  text: '#F2F3F7',
  textSoft: '#C3C7D4',
  muted: '#A3A8B8',
  faint: '#8C92A4',
  lime: '#D4FF3A',
  violet: '#A259FF',
  warning: '#F2C94C',
  danger: '#FF8A65',
} as const;

export const themeStyles = {
  ia: { label: 'IA & ML', bg: '#2E1A4F', fg: '#D9BFFF', cardBg: '#120F1C' },
  robotique: { label: 'Robotique', bg: '#3A2A12', fg: '#FFD08A', cardBg: '#15110C' },
  electronique: { label: 'Électronique', bg: '#3A4410', fg: '#E4FF8A', cardBg: '#11140B' },
  physique: { label: 'Physique', bg: '#12303A', fg: '#9FE8FF', cardBg: '#0C1416' },
  informatique: { label: 'Informatique', bg: '#12283A', fg: '#9FD4FF', cardBg: '#0C1218' },
  aeronautique: { label: 'Aéronautique', bg: '#1A2B45', fg: '#A8C8FF', cardBg: '#0B1220' },
  'nouvelles-techno': { label: 'Nouvelles techno', bg: '#3A1A2E', fg: '#FFB3DE', cardBg: '#160C12' },
} as const;
