/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Helper to convert characters using mathematical alphanumeric offsets with exception overrides
function getUnicodeChar(
  char: string,
  offsetUpper: number,
  offsetLower: number,
  offsetDigit?: number,
  overrides?: Record<string, string>
): string {
  if (overrides && overrides[char]) {
    return overrides[char];
  }
  const code = char.charCodeAt(0);
  if (char >= 'A' && char <= 'Z') {
    const diff = code - 65; // 'A' is 65
    return String.fromCodePoint(offsetUpper + diff);
  }
  if (char >= 'a' && char <= 'z') {
    const diff = code - 97; // 'a' is 97
    return String.fromCodePoint(offsetLower + diff);
  }
  if (offsetDigit !== undefined && char >= '0' && char <= '9') {
    const diff = code - 48; // '0' is 48
    return String.fromCodePoint(offsetDigit + diff);
  }
  return char;
}

// Special dictionary for Upside Down
const UPSIDE_DOWN_MAP: Record<string, string> = {
  'a': 'ɐ', 'b': 'q', 'c': 'ɔ', 'd': 'p', 'e': 'ǝ', 'f': 'ɟ', 'g': 'ƃ', 'h': 'ɥ', 'i': 'ı', 'j': 'ɾ',
  'k': 'ʞ', 'l': 'l', 'm': 'ɯ', 'n': 'u', 'o': 'o', 'p': 'd', 'q': 'b', 'r': 'ɹ', 's': 's', 't': 'ʇ',
  'u': 'n', 'v': 'ʌ', 'w': 'ʍ', 'x': 'x', 'y': 'ʎ', 'z': 'z',
  'A': '∀', 'B': '𐐒', 'C': 'Ɔ', 'D': '◖', 'E': 'Ǝ', 'F': 'Ⅎ', 'G': '⅁', 'H': 'H', 'I': 'I', 'J': 'ſ',
  'K': 'ʞ', 'L': '˥', 'M': 'W', 'N': 'N', 'O': 'O', 'P': 'Ԁ', 'Q': 'Ό', 'R': 'ᴚ', 'S': 'S', 'T': '┴',
  'U': '∩', 'V': 'Λ', 'W': 'M', 'X': 'X', 'Y': '⅄', 'Z': 'Z',
  '1': '⇂', '2': 'ᄅ', '3': 'Ɛ', '4': 'ㄣ', '5': 'ϛ', '6': '9', '7': 'ㄥ', '8': '8', '9': '6', '0': '0',
  '.': '˙', ',': "'", '\'': ',', '"': '„', '?': '¿', '!': '¡', '(': ')', ')': '(', '[': ']', ']': '[',
  '{': '}', '}': '{', '<': '>', '>': '<', '&': '⅋', '_': '‾'
};

// Special dictionary for Mirror
const MIRROR_MAP: Record<string, string> = {
  'a': 'ɒ', 'b': 'd', 'c': 'ɔ', 'd': 'b', 'e': 'ɘ', 'f': 'ʇ', 'g': 'ϱ', 'h': 'ʜ', 'i': 'i', 'j': 'į',
  'k': 'ʞ', 'l': 'l', 'm': 'm', 'n': 'ᴎ', 'o': 'o', 'p': 'q', 'q': 'p', 'r': 'я', 's': 'ꙅ', 't': 'ƚ',
  'u': 'υ', 'v': 'v', 'w': 'w', 'x': 'x', 'y': 'ʏ', 'z': 'ƹ',
  'A': 'A', 'B': 'ᗺ', 'C': 'Ɔ', 'D': 'ᗡ', 'E': 'Ǝ', 'F': '𐌎', 'G': '⅁', 'H': 'H', 'I': 'I', 'J': 'ᓀ',
  'K': 'K', 'L': '⅃', 'M': 'M', 'N': 'И', 'O': 'O', 'P': '𐌐', 'Q': 'Ϙ', 'R': 'Я', 'S': 'Ꙅ', 'T': 'T',
  'U': 'U', 'V': 'V', 'W': 'W', 'X': 'X', 'Y': 'Y', 'Z': 'S',
  '1': 'Ⅰ', '2': 'Ⅱ', '3': 'Ⅲ', '4': 'Ⅳ', '5': 'Ⅴ', '6': 'Ⅵ', '7': 'Ⅶ', '8': 'Ⅷ', '9': 'Ⅸ', '0': '0',
  '.': '·', ',': '’', '?': '⸮', '!': '🂱', '(': ')', ')': '(', '[': ']', ']': '[', '{': '}', '}': '{'
};

// Special dictionary for Small Caps
const SMALL_CAPS_MAP: Record<string, string> = {
  'a': 'ᴀ', 'b': 'ʙ', 'c': 'ᴄ', 'd': 'ᴅ', 'e': 'ᴇ', 'f': 'ꜰ', 'g': 'ɢ', 'h': 'ʜ', 'i': 'ɪ', 'j': 'ᴊ',
  'k': 'ᴋ', 'l': 'ʟ', 'm': 'ᴍ', 'n': 'ɴ', 'o': 'ᴏ', 'p': 'ᴘ', 'q': 'ǫ', 'r': 'ʀ', 's': 's', 't': 'ᴛ',
  'u': 'u', 'v': 'ᴠ', 'w': 'ᴡ', 'x': 'x', 'y': 'ʏ', 'z': 'ᴢ',
  'A': 'ᴀ', 'B': 'ʙ', 'C': 'ᴄ', 'D': 'ᴅ', 'E': 'ᴇ', 'F': 'ꜰ', 'G': 'ɢ', 'H': 'ʜ', 'I': 'ɪ', 'J': 'ᴊ',
  'K': 'ᴋ', 'L': 'ʟ', 'M': 'ᴍ', 'N': 'ɴ', 'O': 'ᴏ', 'P': 'ᴘ', 'Q': 'ǫ', 'R': 'ʀ', 'S': 's', 'T': 'ᴛ',
  'U': 'u', 'V': 'ᴠ', 'W': 'ᴡ', 'X': 'x', 'Y': 'ʏ', 'Z': 'ᴢ'
};

// Special dictionary for Superscript (Exposant)
const SUPERSCRIPT_MAP: Record<string, string> = {
  'a': 'ᵃ', 'b': 'ᵇ', 'c': 'ᶜ', 'd': 'ᵈ', 'e': 'ᵉ', 'f': 'ᶠ', 'g': 'ᵍ', 'h': 'ʰ', 'i': 'ⁱ', 'j': 'ʲ',
  'k': 'ᵏ', 'l': 'ˡ', 'm': 'ᵐ', 'n': 'ⁿ', 'o': 'ᵒ', 'p': 'ᵖ', 'r': 'ʳ', 's': 'ˢ', 't': 'ᵗ', 'u': 'ᵘ',
  'v': 'ᵛ', 'w': 'ʷ', 'x': 'ˣ', 'y': 'ʸ', 'z': 'ᶻ',
  'A': 'ᴬ', 'B': 'ᴮ', 'C': 'ᶜ', 'D': 'ᴰ', 'E': 'ᴱ', 'F': '𝔉', 'G': 'ᴳ', 'H': 'ᴴ', 'I': 'ᴵ', 'J': 'ᴶ',
  'K': 'ᴷ', 'L': 'ᴸ', 'M': 'ᴹ', 'N': 'ᴺ', 'O': 'ᴼ', 'P': 'ᴾ', 'R': 'ᴿ', 'S': 'ˢ', 'T': 'ᵀ', 'U': 'ᵁ',
  'V': 'ⱽ', 'W': 'ᵂ', 'X': 'ˣ', 'Y': 'ʸ', 'Z': 'ᶻ',
  '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '0': '⁰',
  '+': '⁺', '-': '⁻', '=': '⁼', '(': '⁽', ')': '⁾'
};

// Special dictionary for Subscript (Indice)
const SUBSCRIPT_MAP: Record<string, string> = {
  'a': 'ₐ', 'e': 'ₑ', 'h': 'ₕ', 'i': 'ᵢ', 'j': 'ⱼ', 'k': 'ₖ', 'l': 'ₗ', 'm': 'ₘ', 'n': 'ₙ', 'o': 'ₒ',
  'p': 'ₚ', 'r': 'ᵣ', 's': 'ₛ', 't': 'ₜ', 'u': 'ᵤ', 'v': 'ᵥ', 'x': 'ₓ',
  '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉',
  '+': '₊', '-': '₋', '=': '₌', '(': '₍', ')': '₎'
};

// Combining overlays
function applyCombiningMark(text: string, mark: string): string {
  return text.split('').map(c => (c === ' ' || c === '\n' ? c : c + mark)).join('');
}

// Circled white function
function circledWhite(char: string): string {
  const code = char.charCodeAt(0);
  if (char >= 'A' && char <= 'Z') return String.fromCodePoint(0x24B6 + (code - 65));
  if (char >= 'a' && char <= 'z') return String.fromCodePoint(0x24D0 + (code - 97));
  if (char >= '1' && char <= '9') return String.fromCodePoint(0x2460 + (code - 49));
  if (char === '0') return '⓪';
  return char;
}

// Circled black function
function circledBlack(char: string): string {
  const code = char.charCodeAt(0);
  if (char >= 'A' && char <= 'Z') return String.fromCodePoint(0x1F150 + (code - 65));
  if (char >= 'a' && char <= 'z') return String.fromCodePoint(0x1F150 + (code - 97));
  if (char >= '1' && char <= '9') return String.fromCodePoint(0x2776 + (code - 49));
  if (char === '0') return '⓿';
  return char;
}

// Boxed white function
function boxedWhite(char: string): string {
  const code = char.charCodeAt(0);
  if (char >= 'A' && char <= 'Z') return String.fromCodePoint(0x1F130 + (code - 65));
  if (char >= 'a' && char <= 'z') return String.fromCodePoint(0x1F130 + (code - 97));
  return char;
}

// Boxed black function
function boxedBlack(char: string): string {
  const code = char.charCodeAt(0);
  if (char >= 'A' && char <= 'Z') return String.fromCodePoint(0x1F170 + (code - 65));
  if (char >= 'a' && char <= 'z') return String.fromCodePoint(0x1F170 + (code - 97));
  return char;
}

// Parenthesized letters
function parenthesized(char: string): string {
  const code = char.charCodeAt(0);
  if (char >= 'A' && char <= 'Z') return String.fromCodePoint(0x249C + (code - 65));
  if (char >= 'a' && char <= 'z') return String.fromCodePoint(0x249C + (code - 97));
  if (char >= '1' && char <= '9') return String.fromCodePoint(0x2474 + (code - 49));
  return char;
}

// Fullwidth / Vaporwave letters
function fullwidth(char: string): string {
  const code = char.charCodeAt(0);
  if (code >= 33 && code <= 126) {
    return String.fromCodePoint(0xFF01 + (code - 33));
  }
  if (char === ' ') return '\u3000';
  return char;
}

// Zalgo lists
const ZALGO_UP = [
  '\u0300', '\u0301', '\u0302', '\u0303', '\u0304', '\u0305', '\u0306', '\u0307', '\u0308', '\u0309',
  '\u030a', '\u030b', '\u030c', '\u030d', '\u030e', '\u030f', '\u0310', '\u0311', '\u0312', '\u0313',
  '\u0314', '\u0315', '\u031a', '\u031b', '\u033d', '\u0340', '\u0341', '\u0342', '\u0343', '\u0344',
  '\u0346', '\u034a', '\u034b', '\u034c', '\u0350', '\u0351', '\u0352', '\u0357', '\u0358', '\u035b',
  '\u035d', '\u035e', '\u0360', '\u0361', '\u0363', '\u0364', '\u0365', '\u0366', '\u0367', '\u0368',
  '\u0369', '\u036a', '\u036b', '\u036c', '\u036d', '\u036e', '\u036f'
];
const ZALGO_MID = [
  '\u0315', '\u0320', '\u0321', '\u0322', '\u0327', '\u0328', '\u032d', '\u032e', '\u032f', '\u0330',
  '\u0331', '\u0332', '\u0333', '\u0334', '\u0335', '\u0336', '\u0337', '\u0338', '\u033e', '\u033f',
  '\u0346', '\u034f', '\u035c', '\u035d', '\u035e', '\u035f', '\u0360', '\u0362'
];
const ZALGO_DOWN = [
  '\u0316', '\u0317', '\u0318', '\u0319', '\u031c', '\u031d', '\u031e', '\u031f', '\u0320', '\u0321',
  '\u0322', '\u0323', '\u0324', '\u0325', '\u0326', '\u0327', '\u0328', '\u0329', '\u032a', '\u032b',
  '\u032c', '\u032d', '\u032e', '\u032f', '\u0330', '\u0331', '\u0332', '\u0333', '\u0339', '\u033a',
  '\u033b', '\u033c', '\u0345', '\u0347', '\u0348', '\u0349', '\u034d', '\u034e', '\u0353', '\u0354',
  '\u0355', '\u0356', '\u0359', '\u035a', '\u035c', '\u035f', '\u0362'
];

function zalgoText(text: string, intensity: 'low' | 'med' | 'high' = 'med'): string {
  let result = '';
  const count = intensity === 'low' ? 2 : intensity === 'med' ? 5 : 10;
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (char === ' ' || char === '\n') {
      result += char;
      continue;
    }
    result += char;
    for (let j = 0; j < count; j++) {
      const rand = Math.random();
      if (rand < 0.33) {
        result += ZALGO_UP[Math.floor(Math.random() * ZALGO_UP.length)];
      } else if (rand < 0.66) {
        result += ZALGO_MID[Math.floor(Math.random() * ZALGO_MID.length)];
      } else {
        result += ZALGO_DOWN[Math.floor(Math.random() * ZALGO_DOWN.length)];
      }
    }
  }
  return result;
}

export interface UnicodeStyle {
  id: string;
  name: string;
  nameEn?: string;
  category: 'Classique' | 'Fantaisie' | 'Symboles' | 'Transformations' | 'Modificateurs' | 'Effets Spéciaux' | 'Décorations';
  description: string;
  descriptionEn?: string;
  example: string;
  transform: (text: string) => string;
}

export const UNICODE_STYLES: UnicodeStyle[] = [
  // CATEGORY: Classique
  {
    id: 'bold_serif',
    name: 'Sérif Gras',
    category: 'Classique',
    description: 'Style gras élégant traditionnel avec empattement.',
    example: 'Texte en gras sérif',
    transform: (text) => text.split('').map(c => getUnicodeChar(c, 0x1D400, 0x1D41A, 0x1D7CE)).join('')
  },
  {
    id: 'bold_sans',
    name: 'Sans-Serif Gras',
    category: 'Classique',
    description: 'Style gras épuré moderne sans empattement.',
    example: 'Texte en gras moderne',
    transform: (text) => text.split('').map(c => getUnicodeChar(c, 0x1D5EA, 0x1D604, 0x1D7EC)).join('')
  },
  {
    id: 'italic_serif',
    name: 'Sérif Italique',
    category: 'Classique',
    description: 'Style italique penché traditionnel avec empattement.',
    example: 'Texte en italique élégant',
    transform: (text) => text.split('').map(c => getUnicodeChar(c, 0x1D434, 0x1D44E, undefined, { 'h': 'ℎ' })).join('')
  },
  {
    id: 'italic_sans',
    name: 'Sans-Serif Italique',
    category: 'Classique',
    description: 'Style italique moderne épuré sans empattement.',
    example: 'Texte en italique moderne',
    transform: (text) => text.split('').map(c => getUnicodeChar(c, 0x1D622, 0x1D63C)).join('')
  },
  {
    id: 'bold_italic_serif',
    name: 'Sérif Gras Italique',
    category: 'Classique',
    description: 'Style gras et penché traditionnel avec empattement.',
    example: 'Gras et penché classique',
    transform: (text) => text.split('').map(c => getUnicodeChar(c, 0x1D468, 0x1D482)).join('')
  },
  {
    id: 'bold_italic_sans',
    name: 'Sans-Serif Gras Italique',
    category: 'Classique',
    description: 'Style gras et penché moderne sans empattement.',
    example: 'Gras et penché moderne',
    transform: (text) => text.split('').map(c => getUnicodeChar(c, 0x1D656, 0x1D670)).join('')
  },
  {
    id: 'monospace',
    name: 'Monospace / Code',
    category: 'Classique',
    description: 'Chaque caractère occupe la même largeur fixe.',
    example: 'Style code ou machine',
    transform: (text) => text.split('').map(c => getUnicodeChar(c, 0x1D670, 0x1D68A, 0x1D7F6)).join('')
  },

  // CATEGORY: Fantaisie
  {
    id: 'script_normal',
    name: 'Script Classique / Cursive',
    category: 'Fantaisie',
    description: 'Style calligraphique manuscrit délicat.',
    example: 'Lettre d amour cursive',
    transform: (text) => text.split('').map(c => getUnicodeChar(c, 0x1D49C, 0x1D4B6, undefined, {
      'B': 'ℬ', 'E': 'ℰ', 'F': 'ℱ', 'H': 'ℋ', 'I': 'ℐ', 'L': 'ℒ', 'M': 'ℳ', 'R': 'ℛ',
      'e': 'ℯ', 'g': 'ℊ', 'o': 'ℴ'
    })).join('')
  },
  {
    id: 'script_bold',
    name: 'Script Gras / Cursive Forte',
    category: 'Fantaisie',
    description: 'Style cursive tracé à la plume épaisse.',
    example: 'Calligraphie de luxe',
    transform: (text) => text.split('').map(c => getUnicodeChar(c, 0x1D4D0, 0x1D4EA)).join('')
  },
  {
    id: 'gothic_normal',
    name: 'Gothique Classique (Fraktur)',
    category: 'Fantaisie',
    description: 'Style d écriture médiévale allemande.',
    example: 'Texte gothique ancien',
    transform: (text) => text.split('').map(c => getUnicodeChar(c, 0x1D504, 0x1D51E, undefined, {
      'C': 'ℭ', 'H': 'ℌ', 'I': 'ℑ', 'R': 'ℜ', 'Z': 'ℨ'
    })).join('')
  },
  {
    id: 'gothic_bold',
    name: 'Gothique Gras (Fraktur Forte)',
    category: 'Fantaisie',
    description: 'Style médiéval gothique épais et puissant.',
    example: 'Metal ou rock gothique',
    transform: (text) => text.split('').map(c => getUnicodeChar(c, 0x1D56C, 0x1D586)).join('')
  },
  {
    id: 'double_struck',
    name: 'Double-Tracé (Blackboard Bold)',
    category: 'Fantaisie',
    description: 'Style d écriture mathématique avec double contour.',
    example: 'Ensembles mathematiques',
    transform: (text) => text.split('').map(c => getUnicodeChar(c, 0x1D538, 0x1D552, 0x1D7D8, {
      'C': 'ℂ', 'H': 'ℋ', 'N': 'ℕ', 'P': 'ℙ', 'Q': 'ℚ', 'R': 'ℝ', 'Z': 'ℤ'
    })).join('')
  },

  // CATEGORY: Symboles
  {
    id: 'circled_white',
    name: 'Bulles Blanches',
    category: 'Symboles',
    description: 'Lettres enveloppées dans des cercles blancs.',
    example: 'Texte en ballons',
    transform: (text) => text.split('').map(circledWhite).join('')
  },
  {
    id: 'circled_black',
    name: 'Bulles Noires',
    category: 'Symboles',
    description: 'Lettres blanches dans des pastilles noires.',
    example: 'Boutons noirs',
    transform: (text) => text.split('').map(circledBlack).join('')
  },
  {
    id: 'boxed_white',
    name: 'Carrés Blancs',
    category: 'Symboles',
    description: 'Lettres enfermées dans des cadres carrés.',
    example: 'Touches de clavier',
    transform: (text) => text.split('').map(boxedWhite).join('')
  },
  {
    id: 'boxed_black',
    name: 'Carrés Noirs',
    category: 'Symboles',
    description: 'Lettres blanches dans des blocs carrés noirs.',
    example: 'Blocs carres',
    transform: (text) => text.split('').map(boxedBlack).join('')
  },
  {
    id: 'parenthesized',
    name: 'Parenthèses',
    category: 'Symboles',
    description: 'Lettres enveloppées individuellement de parenthèses.',
    example: 'Options listees',
    transform: (text) => text.split('').map(parenthesized).join('')
  },

  // CATEGORY: Transformations
  {
    id: 'upside_down',
    name: 'À l\'envers (Flipped)',
    category: 'Transformations',
    description: 'Texte retourné de bas en haut et lu de droite à gauche.',
    example: 'Monde a l envers',
    transform: (text) => text.split('').map(c => UPSIDE_DOWN_MAP[c] || c).reverse().join('')
  },
  {
    id: 'mirror',
    name: 'Effet Miroir',
    category: 'Transformations',
    description: 'Texte inversé horizontalement comme dans une glace.',
    example: 'A travers le miroir',
    transform: (text) => text.split('').map(c => MIRROR_MAP[c] || c).reverse().join('')
  },
  {
    id: 'reversed_text',
    name: 'Ordre Inversé (Reverse)',
    category: 'Transformations',
    description: 'Inverse l ordre strict de tous les caractères.',
    example: 'Verlan complet',
    transform: (text) => text.split('').reverse().join('')
  },
  {
    id: 'fullwidth',
    name: 'Pleine Chasse (Vaporwave)',
    category: 'Transformations',
    description: 'Caractères larges espacés à l esthétique internet.',
    example: 'Esthetique retro web',
    transform: (text) => text.split('').map(fullwidth).join('')
  },
  {
    id: 'spaced',
    name: 'Espacé',
    category: 'Transformations',
    description: 'Ajoute un espace simple entre chaque lettre.',
    example: 'E s p a c e',
    transform: (text) => text.split('').join(' ')
  },
  {
    id: 'double_spaced',
    name: 'Grand Espacement',
    category: 'Transformations',
    description: 'Ajoute deux espaces entre chaque lettre.',
    example: 'L a r g e',
    transform: (text) => text.split('').join('  ')
  },

  // CATEGORY: Modificateurs (Diacritics)
  {
    id: 'strikethrough',
    name: 'Barré Simple',
    category: 'Modificateurs',
    description: 'Texte rayé d un trait horizontal.',
    example: 'Option annulee',
    transform: (text) => applyCombiningMark(text, '\u0336')
  },
  {
    id: 'strikethrough_double',
    name: 'Barré Double',
    category: 'Modificateurs',
    description: 'Texte rayé de deux traits horizontaux superposés.',
    example: 'Censured total',
    transform: (text) => applyCombiningMark(text, '\u0337')
  },
  {
    id: 'underline',
    name: 'Souligné Simple',
    category: 'Modificateurs',
    description: 'Ajoute une ligne de soulignement sous le texte.',
    example: 'Mot important',
    transform: (text) => applyCombiningMark(text, '\u0332')
  },
  {
    id: 'underline_double',
    name: 'Souligné Double',
    category: 'Modificateurs',
    description: 'Ajoute une double ligne de soulignement.',
    example: 'Très urgent',
    transform: (text) => applyCombiningMark(text, '\u0333')
  },
  {
    id: 'overline',
    name: 'Surligné',
    category: 'Modificateurs',
    description: 'Ajoute un trait horizontal au-dessus du texte.',
    example: 'Limite superieure',
    transform: (text) => applyCombiningMark(text, '\u0305')
  },
  {
    id: 'wave_underline',
    name: 'Vaguelette dessous',
    category: 'Modificateurs',
    description: 'Ligne ondulée (façon correction d orthographe).',
    example: 'Faute de frappe',
    transform: (text) => applyCombiningMark(text, '\u0330')
  },
  {
    id: 'slashed_overlay',
    name: 'Hachuré / Slashed',
    category: 'Modificateurs',
    description: 'Chaque lettre est barrée d une diagonale.',
    example: 'Esthetique brute',
    transform: (text) => applyCombiningMark(text, '\u0338')
  },
  {
    id: 'arrow_under',
    name: 'Flèche dessous',
    category: 'Modificateurs',
    description: 'Chaque lettre a une petite flèche pointant vers le bas.',
    example: 'Regardez ici',
    transform: (text) => applyCombiningMark(text, '\u034e')
  },

  // CATEGORY: Effets Spéciaux
  {
    id: 'small_caps',
    name: 'Petites Capitales',
    category: 'Effets Spéciaux',
    description: 'Lettres minuscules converties en petites majuscules.',
    example: 'Aesthetic small caps',
    transform: (text) => text.split('').map(c => SMALL_CAPS_MAP[c] || c).join('')
  },
  {
    id: 'superscript',
    name: 'Exposant / Miniature',
    category: 'Effets Spéciaux',
    description: 'Lettres surélevées de petite taille.',
    example: 'Texte en l air',
    transform: (text) => text.split('').map(c => SUPERSCRIPT_MAP[c] || c).join('')
  },
  {
    id: 'subscript',
    name: 'Indice',
    category: 'Effets Spéciaux',
    description: 'Lettres abaissées de petite taille.',
    example: 'Formule chimique',
    transform: (text) => text.split('').map(c => SUBSCRIPT_MAP[c] || c).join('')
  },
  {
    id: 'zalgo',
    name: 'Zalgo Chaos',
    category: 'Effets Spéciaux',
    description: 'Texte corrompu envahi de symboles diacritiques empilés.',
    example: 'Le neant approche',
    transform: (text) => zalgoText(text, 'med')
  },

  // CATEGORY: Décorations
  {
    id: 'deco_zen',
    name: 'Décoration Zen Lotus',
    category: 'Décorations',
    description: 'Fleurs de lotus sacrées de chaque côté.',
    example: 'Esprit calme',
    transform: (text) => `🪷 ${text} 🪷`
  },
  {
    id: 'deco_stars',
    name: 'Étoiles Filantes',
    category: 'Décorations',
    description: 'Effet d étoiles filantes traditionnelles.',
    example: 'Briller sous le ciel',
    transform: (text) => `★彡 ${text} 彡★`
  },
  {
    id: 'deco_brackets',
    name: 'Crochets Impériaux',
    category: 'Décorations',
    description: 'Crochets épais japonais de chaque côté.',
    example: 'Annonce importante',
    transform: (text) => `【 ${text} 】`
  },
  {
    id: 'deco_music',
    name: 'Mélodie / Musique',
    category: 'Décorations',
    description: 'Notes de musique swinguant de part et d autre.',
    example: 'Chanson douce',
    transform: (text) => `🎵 ${text} 🎵`
  },
  {
    id: 'deco_heart',
    name: 'Amour & Cœurs',
    category: 'Décorations',
    description: 'Petits cœurs mignons scintillants.',
    example: 'Avec tendresse',
    transform: (text) => `💖 ${text} 💖`
  },
  {
    id: 'deco_crown',
    name: 'Royal / Couronne',
    category: 'Décorations',
    description: 'Couronnes dorées pour un style impérial.',
    example: 'Le roi suprême',
    transform: (text) => `👑 ${text} 👑`
  },
  {
    id: 'deco_sparkles',
    name: 'Scintillements',
    category: 'Décorations',
    description: 'Fleurs de scintillements étincelantes.',
    example: 'Nouveauté magique',
    transform: (text) => `✨ ${text} ✨`
  },
  {
    id: 'sans_serif_normal',
    name: 'Sans-Serif Épuré',
    nameEn: 'Clean Sans-Serif',
    category: 'Classique',
    description: 'Style moderne et épuré avec des caractères sans empattement mathématiques.',
    descriptionEn: 'Clean and modern style with mathematical sans-serif characters.',
    example: 'Sans-Serif',
    transform: (text) => text.split('').map(c => getUnicodeChar(c, 0x1D5A0, 0x1D5BA, 0x1D7E2)).join('')
  },
  {
    id: 'enclosing_circle',
    name: 'Enclos Circulaire',
    nameEn: 'Enclosed Circle',
    category: 'Symboles',
    description: 'Chaque lettre est individuellement entourée d\'un fin cercle dynamique.',
    descriptionEn: 'Each letter is individually surrounded by a thin dynamic circle.',
    example: 'Cercle',
    transform: (text) => applyCombiningMark(text, '\u20DD')
  },
  {
    id: 'enclosing_square',
    name: 'Enclos Carré',
    nameEn: 'Enclosed Square',
    category: 'Symboles',
    description: 'Chaque lettre est individuellement enfermée dans un petit carré.',
    descriptionEn: 'Each letter is individually enclosed in a small square.',
    example: 'Carre',
    transform: (text) => applyCombiningMark(text, '\u20DE')
  },
  {
    id: 'enclosing_diamond',
    name: 'Enclos Losange',
    nameEn: 'Enclosed Diamond',
    category: 'Symboles',
    description: 'Chaque lettre est individuellement enveloppée dans un petit losange.',
    descriptionEn: 'Each letter is individually enclosed in a small diamond.',
    example: 'Losange',
    transform: (text) => applyCombiningMark(text, '\u20DF')
  },
  {
    id: 'tilde_overlay',
    name: 'Tilde de Vague',
    nameEn: 'Tilde Waves',
    category: 'Modificateurs',
    description: 'Ajoute une vaguelette tilde au-dessus de chaque lettre.',
    descriptionEn: 'Adds a small tilde wave above each letter.',
    example: 'Vaguelette',
    transform: (text) => applyCombiningMark(text, '\u0303')
  },
  {
    id: 'deco_cyber',
    name: 'Éclair Cyber',
    nameEn: 'Cyber Spark',
    category: 'Décorations',
    description: 'Entouré d\'éclairs électriques pour un style dynamique et futuriste.',
    descriptionEn: 'Surrounded by lightning bolts for a dynamic and futuristic style.',
    example: 'Futuriste',
    transform: (text) => `⚡ ${text} ⚡`
  },
  {
    id: 'deco_sakura',
    name: 'Fleur de Sakura',
    nameEn: 'Sakura Flower',
    category: 'Décorations',
    description: 'Décoré de douces fleurs de cerisier de chaque côté.',
    descriptionEn: 'Decorated with sweet cherry blossom flowers on each side.',
    example: 'Fleurs de Cerisier',
    transform: (text) => `🌸 ${text} 🌸`
  },
  {
    id: 'deco_diamond',
    name: 'Diamant Astral',
    nameEn: 'Astral Diamond',
    category: 'Décorations',
    description: 'Orné d\'élégants losanges d\'étoiles étincelantes.',
    descriptionEn: 'Adorned with elegant sparkling diamond stars on each side.',
    example: 'Magique',
    transform: (text) => `✦ ${text} ✦`
  }
];
