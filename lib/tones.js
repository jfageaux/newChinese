export const TONE_COLORS = {
  1: '#ef4444',
  2: '#22c55e',
  3: '#3b82f6',
  4: '#a855f7',
  0: '#9ca3af',
};

function getTone(syllable) {
  if (!syllable) return 0;
  if (/[āĀēĒīĪōŌūŪǖ]/u.test(syllable)) return 1;
  if (/[áÁéÉíÍóÓúÚǘ]/u.test(syllable)) return 2;
  if (/[ǎǍěĚǐǏǒǑǔǓǚ]/u.test(syllable)) return 3;
  if (/[àÀèÈìÌòÒùÙǜ]/u.test(syllable)) return 4;
  return 0;
}

const SYLLABLE_RE = /(?:zh|ch|sh|[bpmfdtnlgkhjqxyzcsrw])?[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜaeiouü]+(?:ng?|r)?/gi;

export function colorizeChars(chineseText, pinyin) {
  const syllables = pinyin.match(SYLLABLE_RE) || [];
  let syllIdx = 0;
  const result = [];
  for (const char of chineseText) {
    if (/[一-鿿㐀-䶿]/u.test(char)) {
      const tone = getTone(syllables[syllIdx] || '');
      result.push({ char, color: TONE_COLORS[tone] });
      syllIdx++;
    } else {
      result.push({ char, color: '#4b5563' });
    }
  }
  return result;
}
