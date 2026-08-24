import { expect, test, describe } from 'bun:test';
import { ratingColor, rankColor, ratingTierName, rankFromRating, difficultyColor } from '../src/ranks.js';

describe('ratingTierName / rankFromRating', () => {
  test('maps ratings to tier names', () => {
    expect(ratingTierName(0)).toBe('Newbie');
    expect(ratingTierName(1199)).toBe('Newbie');
    expect(ratingTierName(1200)).toBe('Pupil');
    expect(ratingTierName(1400)).toBe('Specialist');
    expect(ratingTierName(1600)).toBe('Expert');
    expect(ratingTierName(1900)).toBe('Candidate Master');
    expect(ratingTierName(2100)).toBe('Master');
    expect(ratingTierName(2300)).toBe('International Master');
    expect(ratingTierName(2400)).toBe('Grandmaster');
    expect(ratingTierName(3000)).toBe('Legendary');
    // alias
    expect(rankFromRating(1400)).toBe('Specialist');
  });

  test('handles non-numeric input', () => {
    expect(ratingTierName(undefined)).toBe('Newbie');
    expect(ratingTierName(null)).toBe('Newbie');
  });
});

describe('ratingColor / rankColor', () => {
  test('returns tier colors', () => {
    expect(ratingColor(1199)).toBe('#808080');
    expect(ratingColor(1300)).toBe('#008000');
    expect(ratingColor(1500)).toBe('#03A89E');
    expect(ratingColor(1700)).toBe('#0000FF');
    expect(ratingColor(2000)).toBe('#AA00AA');
    expect(ratingColor(2500)).toBe('#FF0000');
    // alias
    expect(rankColor(1300)).toBe('#008000');
  });
});

describe('difficultyColor', () => {
  test('returns LeetCode difficulty colors', () => {
    expect(difficultyColor('Easy')).toBe('#00B8A3');
    expect(difficultyColor('Medium')).toBe('#FFC01E');
    expect(difficultyColor('Hard')).toBe('#FF375F');
    expect(difficultyColor('easy')).toBe('#00B8A3');
    expect(difficultyColor('unknown')).toBe('#808080');
  });
});

describe('built ESM bundle', () => {
  test('exposes exports', async () => {
    const mod = await import('../dist/leetcode-stats-card.js');
    expect(typeof mod.default).toBe('function');
    expect(typeof mod.LeetcodeCard).toBe('function');
    expect(typeof mod.ratingColor).toBe('function');
    expect(typeof mod.rankColor).toBe('function');
    expect(typeof mod.difficultyColor).toBe('function');
    expect(mod.ratingColor(1300)).toBe('#008000');
    expect(mod.difficultyColor('Easy')).toBe('#00B8A3');
  });
});
