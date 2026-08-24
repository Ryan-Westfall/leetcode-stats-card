// LeetCode contest rating tiers and their canonical colors.
// Mirrors the Codeforces tier colors so both cards share the same visual
// language when displayed side by side. Thresholds align to familiar
// Codeforces breakpoints (1200/1400/1600/1900/2100/2400/2600/3000) which also
// roughly map to LeetCode rating percentiles.
const TIERS = [
  { min: 3000, name: 'Legendary', color: '#FF0000' },
  { min: 2600, name: 'International Grandmaster', color: '#FF0000' },
  { min: 2400, name: 'Grandmaster', color: '#FF0000' },
  { min: 2300, name: 'International Master', color: '#FF8C00' },
  { min: 2100, name: 'Master', color: '#FF8C00' },
  { min: 1900, name: 'Candidate Master', color: '#AA00AA' },
  { min: 1600, name: 'Expert', color: '#0000FF' },
  { min: 1400, name: 'Specialist', color: '#03A89E' },
  { min: 1200, name: 'Pupil', color: '#008000' },
  { min: -Infinity, name: 'Newbie', color: '#808080' },
];

export function ratingColor(rating) {
  const r = Number(rating) || 0;
  for (const tier of TIERS) {
    if (r >= tier.min) return tier.color;
  }
  return '#808080';
}

// Alias for parity with codeforces-stats-card API
export const rankColor = ratingColor;

export function ratingTierName(rating) {
  const r = Number(rating) || 0;
  for (const tier of TIERS) {
    if (r >= tier.min) return tier.name;
  }
  return 'Unrated';
}

export const rankFromRating = ratingTierName;

// Difficulty helpers (LeetCode official colors)
const DIFFICULTIES = [
  { key: 'Easy', color: '#00B8A3' },
  { key: 'Medium', color: '#FFC01E' },
  { key: 'Hard', color: '#FF375F' },
];

export function difficultyColor(difficulty) {
  const d = String(difficulty || '').toLowerCase();
  const found = DIFFICULTIES.find((x) => x.key.toLowerCase() === d);
  return found ? found.color : '#808080';
}

export function difficultyList() {
  return [...DIFFICULTIES];
}
