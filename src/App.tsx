/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from 'react';
import {
  Type,
  Copy,
  Check,
  Trash2,
  Search,
  Star,
  History,
  Sparkles,
  Info,
  HelpCircle,
  Share2,
  SlidersHorizontal,
  ArrowDownUp,
  X,
  FileText,
  AlertCircle,
  Globe,
  Sun,
  Moon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { UNICODE_STYLES, UnicodeStyle } from './utils/unicodeTransformer';

interface HistoryItem {
  id: string;
  original: string;
  converted: string;
  styleName: string;
  timestamp: number;
}

const translations = {
  fr: {
    title: 'Google Unicode',
    subtitle: 'Styliseur de texte instantané ultra-léger',
    guide: 'Guide',
    enterText: 'Saisissez votre texte',
    examples: 'Exemples :',
    placeholder: 'Tapez ou collez votre texte ici...',
    clearBtn: 'Effacer le texte',
    uppercase: 'MAJUSCULES',
    lowercase: 'minuscules',
    charCount: 'caractères',
    charCountSingle: 'caractère',
    wordCount: 'mots',
    wordCountSingle: 'mot',
    searchPlaceholder: 'Rechercher un style (ex. Gothique, Bulles...)',
    showingStyles: 'Affichage de {count} styles disponibles',
    favTitle: 'Styles Favoris Épinglés',
    regularTitle: 'Tous les styles de texte',
    categoryTitle: 'Styles : {category}',
    noResults: 'Aucun style ne correspond à votre recherche.',
    resetFilters: 'Réinitialiser les filtres',
    historyTitle: 'Historique récent des copies',
    historyCount: 'derniers',
    historyCountSingle: 'dernier',
    clearHistory: 'Vider l\'historique',
    copied: 'Copié !',
    copy: 'Copier',
    themeDark: 'Mode Sombre',
    themeClean: 'Mode Épuré',
    modalTitle: 'Comment fonctionne Google Unicode ?',
    modalP1: 'Google Unicode convertit vos caractères alphabétiques classiques en symboles spéciaux issus de la norme Unicode mondiale.',
    modalP2: 'Ce ne sont pas des polices de caractères (.ttf / .otf) que vous téléchargez ou installez. Ce sont de véritables caractères alternatifs indépendants, reconnus nativement par vos ordinateurs, smartphones, tablettes et l\'écrasante majorité des réseaux sociaux.',
    modalCardTitle: 'Compatibilité Garantie',
    modalCardItem1: 'Réseaux : Twitter/X, Instagram, Facebook, LinkedIn, TikTok, YouTube',
    modalCardItem2: 'Messageries : WhatsApp, Telegram, Signal, Discord, Slack',
    modalCardItem3: 'Systèmes : Android, iOS, Windows, macOS, Linux',
    modalNote: 'Note : Certains très vieux appareils ou navigateurs obsolètes peuvent afficher des rectangles blancs ("tofu") s\'ils ne supportent pas les blocs Unicode "Mathematical Alphanumeric Symbols". C\'est de plus en plus rare aujourd\'hui !',
    modalClose: 'J\'ai compris !',
    footerText: 'Google Unicode • Styliseur de texte instantané',
    footerStatus: 'Prêt à copier',
    footerDesc: 'Utilisez ces styles Unicode spéciaux pour vos bios Instagram, vos posts Twitter / X, vos messages WhatsApp, Facebook ou TikTok ! Tous les caractères générés sont 100% compatibles avec la majorité des navigateurs et des systèmes d\'exploitation modernes.',
    categoryAll: 'Tous',
    categoryClassic: 'Classique',
    categoryFancy: 'Fantaisie',
    categorySymbols: 'Symboles',
    categoryTransformations: 'Transformations',
    categoryModifiers: 'Modificateurs',
    categorySpecial: 'Effets Spéciaux',
    categoryDecorations: 'Décorations'
  },
  en: {
    title: 'Google Unicode',
    subtitle: 'Ultra-lightweight instant text styler',
    guide: 'Guide',
    enterText: 'Enter your text',
    examples: 'Examples:',
    placeholder: 'Type or paste your text here...',
    clearBtn: 'Clear text',
    uppercase: 'UPPERCASE',
    lowercase: 'lowercase',
    charCount: 'characters',
    charCountSingle: 'character',
    wordCount: 'words',
    wordCountSingle: 'word',
    searchPlaceholder: 'Search for a style (e.g. Gothic, Bubbles...)',
    showingStyles: 'Showing {count} available styles',
    favTitle: 'Pinned Favorite Styles',
    regularTitle: 'All text styles',
    categoryTitle: 'Styles: {category}',
    noResults: 'No style matches your search.',
    resetFilters: 'Reset filters',
    historyTitle: 'Recent copy history',
    historyCount: 'latest',
    historyCountSingle: 'latest',
    clearHistory: 'Clear history',
    copied: 'Copied!',
    copy: 'Copy',
    themeDark: 'Dark Mode',
    themeClean: 'Clean Mode',
    modalTitle: 'How does Google Unicode work?',
    modalP1: 'Google Unicode converts your standard alphabetical characters into special symbols from the global Unicode standard.',
    modalP2: 'These are not font files (.ttf / .otf) that you download or install. They are genuine independent alternative characters, natively recognized by your computers, smartphones, tablets, and the vast majority of social networks.',
    modalCardTitle: 'Guaranteed Compatibility',
    modalCardItem1: 'Networks: Twitter/X, Instagram, Facebook, LinkedIn, TikTok, YouTube',
    modalCardItem2: 'Messengers: WhatsApp, Telegram, Signal, Discord, Slack',
    modalCardItem3: 'Systems: Android, iOS, Windows, macOS, Linux',
    modalNote: 'Note: Some very old devices or outdated browsers may display white rectangles ("tofu") if they do not support Unicode "Mathematical Alphanumeric Symbols" blocks. This is increasingly rare today!',
    modalClose: 'I got it!',
    footerText: 'Google Unicode • Instant text styler',
    footerStatus: 'Ready to copy',
    footerDesc: 'Use these special Unicode styles for your Instagram bios, Twitter / X posts, WhatsApp, Facebook or TikTok messages! All generated characters are 100% compatible with most modern browsers and operating systems.',
    categoryAll: 'All',
    categoryClassic: 'Classic',
    categoryFancy: 'Fancy',
    categorySymbols: 'Symbols',
    categoryTransformations: 'Transformations',
    categoryModifiers: 'Modifiers',
    categorySpecial: 'Special Effects',
    categoryDecorations: 'Decorations'
  }
};

export default function App() {
  const [lang, setLang] = useState<'fr' | 'en'>(() => {
    try {
      const saved = localStorage.getItem('google_unicode_lang');
      return (saved === 'fr' || saved === 'en') ? saved : 'fr';
    } catch {
      return 'fr';
    }
  });

  const [theme, setTheme] = useState<'dark' | 'clean'>(() => {
    try {
      const saved = localStorage.getItem('google_unicode_theme');
      return (saved === 'dark' || saved === 'clean') ? saved : 'dark';
    } catch {
      return 'dark';
    }
  });

  // Input text state (default to "Google Unicode" so the landing page displays stunning styles immediately!)
  const [inputText, setInputText] = useState<string>('Google Unicode');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Tous');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedHistoryId, setCopiedHistoryId] = useState<string | null>(null);
  const [showInfoModal, setShowInfoModal] = useState<boolean>(false);
  
  // Favorites stored in localStorage
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('google_unicode_favs');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // History stored in localStorage
  const [history, setHistory] = useState<HistoryItem[]>(() => {
    try {
      const saved = localStorage.getItem('google_unicode_history');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Save favorites to localStorage
  useEffect(() => {
    localStorage.setItem('google_unicode_favs', JSON.stringify(favorites));
  }, [favorites]);

  // Save history to localStorage
  useEffect(() => {
    localStorage.setItem('google_unicode_history', JSON.stringify(history));
  }, [history]);

  // Save lang to localStorage
  useEffect(() => {
    localStorage.setItem('google_unicode_lang', lang);
  }, [lang]);

  // Save theme to localStorage
  useEffect(() => {
    localStorage.setItem('google_unicode_theme', theme);
  }, [theme]);

  // Handle favorite toggle
  const toggleFavorite = (id: string) => {
    setFavorites(prev =>
      prev.includes(id) ? prev.filter(fId => fId !== id) : [...prev, id]
    );
  };

  // Clear all inputs
  const handleClear = () => {
    setInputText('');
  };

  // Pre-configured templates to help user try styles
  const templates = [
    'Super Promo !',
    'Bienvenue ! 🚀',
    'Follow me ✨',
    'Événement Spécial 📅',
    'Vibe du Jour 🪷'
  ];

  // Text quick helper converters
  const makeUpperCase = () => {
    setInputText(prev => prev.toUpperCase());
  };

  const makeLowerCase = () => {
    setInputText(prev => prev.toLowerCase());
  };

  // Copy text to clipboard and update history & copy feedback state
  const handleCopy = (styleId: string, convertedText: string, styleName: string) => {
    navigator.clipboard.writeText(convertedText);
    setCopiedId(styleId);
    setTimeout(() => setCopiedId(null), 1500);

    // Add to copy history
    const newItem: HistoryItem = {
      id: Math.random().toString(36).substring(2, 9),
      original: inputText,
      converted: convertedText,
      styleName: styleName,
      timestamp: Date.now()
    };
    
    setHistory(prev => [newItem, ...prev.slice(0, 19)]); // Keep last 20 items
  };

  // Copy item from history list
  const handleCopyHistory = (itemId: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedHistoryId(itemId);
    setTimeout(() => setCopiedHistoryId(null), 1500);
  };

  // Clear history
  const handleClearHistory = () => {
    setHistory([]);
  };

  // Categories list derived from styles
  const categories = useMemo(() => {
    const list = new Set(UNICODE_STYLES.map(s => s.category));
    return ['Tous', ...Array.from(list)];
  }, []);

  // Filtered styles based on category search query
  const filteredStyles = useMemo(() => {
    return UNICODE_STYLES.filter(style => {
      const matchesCategory = selectedCategory === 'Tous' || style.category === selectedCategory;
      const matchesSearch =
        style.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (style.nameEn && style.nameEn.toLowerCase().includes(searchQuery.toLowerCase())) ||
        style.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        style.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (style.descriptionEn && style.descriptionEn.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  // Separate favorites vs other styles
  const favoriteStyles = useMemo(() => {
    return UNICODE_STYLES.filter(s => favorites.includes(s.id));
  }, [favorites]);

  const regularStylesFiltered = useMemo(() => {
    return filteredStyles.filter(s => !favorites.includes(s.id));
  }, [filteredStyles, favorites]);

  // Statistics counters
  const charCount = inputText.length;
  const wordCount = inputText.trim() === '' ? 0 : inputText.trim().split(/\s+/).length;

  const t = translations[lang];
  const isClean = theme === 'clean';

  // Helper to translate categories in UI
  const translateCategory = (cat: string) => {
    switch (cat) {
      case 'Tous': return t.categoryAll;
      case 'Classique': return t.categoryClassic;
      case 'Fantaisie': return t.categoryFancy;
      case 'Symboles': return t.categorySymbols;
      case 'Transformations': return t.categoryTransformations;
      case 'Modificateurs': return t.categoryModifiers;
      case 'Effets Spéciaux': return t.categorySpecial;
      case 'Décorations': return t.categoryDecorations;
      default: return cat;
    }
  };

  return (
    <div id="app_root" className={`min-h-screen flex flex-col font-sans selection:bg-indigo-600 selection:text-white transition-colors duration-300 ${isClean ? 'bg-slate-50 text-slate-800' : 'bg-slate-950 text-slate-100'}`}>
      
      {/* HEADER SECTION */}
      <header id="app_header" className={`border-b backdrop-blur-md sticky top-0 z-40 px-4 py-3 md:px-8 transition-colors duration-300 ${isClean ? 'border-slate-200 bg-white/80' : 'border-slate-900 bg-slate-950/70'}`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Type className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <div>
              <h1 className={`text-lg font-bold tracking-tight transition-colors duration-300 ${isClean ? 'text-slate-900' : 'bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent'}`}>
                {t.title}
              </h1>
              <p className={`text-[11px] hidden sm:block font-medium ${isClean ? 'text-slate-500' : 'text-slate-500'}`}>
                {t.subtitle}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            {/* Language Toggle */}
            <button
              onClick={() => setLang(l => l === 'fr' ? 'en' : 'fr')}
              className={`px-2.5 py-1.5 border rounded-lg transition-all flex items-center space-x-1 text-xs font-bold ${
                isClean
                  ? 'bg-slate-100 border-slate-200 text-slate-600 hover:bg-slate-200'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
              title={lang === 'fr' ? 'Switch to English' : 'Passer en Français'}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{lang === 'fr' ? 'EN' : 'FR'}</span>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={() => setTheme(t => t === 'dark' ? 'clean' : 'dark')}
              className={`p-1.5 border rounded-lg transition-all flex items-center justify-center text-xs font-bold ${
                isClean
                  ? 'bg-slate-100 border-slate-200 text-slate-600 hover:bg-slate-200'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
              title={isClean ? (lang === 'fr' ? 'Mode Sombre' : 'Dark Mode') : (lang === 'fr' ? 'Mode Épuré' : 'Clean Mode')}
            >
              {isClean ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
            </button>

            <button
              onClick={() => setShowInfoModal(true)}
              className={`px-3 py-1.5 border rounded-lg transition-all flex items-center space-x-1.5 text-xs font-semibold ${
                isClean
                  ? 'bg-slate-100 border-slate-200 text-slate-600 hover:bg-slate-200 hover:text-slate-800'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
              title={t.guide}
            >
              <Info className="w-3.5 h-3.5 text-indigo-400" />
              <span>{t.guide}</span>
            </button>
            <span className={`hidden md:inline-flex px-2.5 py-1 text-[10px] font-bold rounded-md ${
              isClean
                ? 'bg-indigo-50 text-indigo-600 border border-indigo-100'
                : 'bg-indigo-950/40 text-indigo-400 border border-indigo-900/40'
            }`}>
              v1.5.0
            </span>
          </div>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main id="app_main" className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8 space-y-6">
        
        {/* INPUT PANEL & TEMPLATE PICKER */}
        <section id="input_panel" className={`rounded-2xl p-4 md:p-6 shadow-2xl space-y-4 relative overflow-hidden border transition-all duration-300 ${isClean ? 'bg-white border-slate-200/85 shadow-sm' : 'bg-slate-900/30 border-slate-900'}`}>
          {/* Subtle background glow */}
          {!isClean && (
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
          )}
          
          <div className="flex items-center justify-between relative z-10">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse" />
              <h2 className={`text-xs font-bold uppercase tracking-widest ${isClean ? 'text-slate-400' : 'text-slate-400'}`}>
                {t.enterText}
              </h2>
            </div>
            
            {/* Template shortcuts */}
            <div className="hidden lg:flex items-center space-x-2 text-xs">
              <span className={`font-medium ${isClean ? 'text-slate-400' : 'text-slate-500'}`}>{t.examples}</span>
              {templates.map(tpl => (
                <button
                  key={tpl}
                  onClick={() => setInputText(tpl)}
                  className={`px-2.5 py-1 rounded-lg transition-colors border cursor-pointer text-xs font-medium ${
                    isClean
                      ? 'bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200'
                      : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border-slate-800'
                  }`}
                >
                  {tpl}
                </button>
              ))}
            </div>
          </div>

          <div className="relative z-10">
            <textarea
              id="main_input"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={t.placeholder}
              className={`w-full min-h-[130px] md:min-h-[140px] rounded-2xl p-5 pr-14 border-2 transition-all text-base md:text-xl font-medium tracking-tight resize-none leading-relaxed shadow-inner ${
                isClean
                  ? 'bg-slate-50 text-slate-900 placeholder-slate-400 border-slate-200 focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/10 focus:outline-none'
                  : 'bg-slate-950 text-slate-100 placeholder-slate-600 border-slate-900 focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/10 focus:outline-none'
              }`}
            />
            {inputText && (
              <button
                onClick={handleClear}
                className={`absolute right-4 top-4 p-2.5 rounded-xl transition-colors border ${
                  isClean
                    ? 'bg-white hover:bg-red-50 text-slate-400 hover:text-red-500 border-slate-200/80 shadow-sm'
                    : 'bg-slate-900/90 hover:bg-red-500/10 text-slate-400 hover:text-red-400 border-slate-800'
                }`}
                title={t.clearBtn}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Quick Transformers & Stats */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-1 relative z-10">
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={makeUpperCase}
                disabled={!inputText}
                className={`px-3 py-1.5 text-xs font-semibold disabled:opacity-40 disabled:cursor-not-allowed rounded-lg transition-colors border flex items-center space-x-1.5 ${
                  isClean
                    ? 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
                    : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border-slate-800'
                }`}
              >
                <ArrowDownUp className="w-3.5 h-3.5 text-indigo-500" />
                <span>{t.uppercase}</span>
              </button>
              <button
                onClick={makeLowerCase}
                disabled={!inputText}
                className={`px-3 py-1.5 text-xs font-semibold disabled:opacity-40 disabled:cursor-not-allowed rounded-lg transition-colors border flex items-center space-x-1.5 ${
                  isClean
                    ? 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
                    : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border-slate-800'
                }`}
              >
                <ArrowDownUp className="w-3.5 h-3.5 text-indigo-500" />
                <span>{t.lowercase}</span>
              </button>
            </div>

            {/* Counters */}
            <div className={`flex items-center space-x-4 text-[11px] md:self-center font-bold tracking-wider uppercase ${
              isClean ? 'text-slate-400' : 'text-slate-500'
            }`}>
              <div className="flex items-center space-x-1.5">
                <FileText className="w-3.5 h-3.5 text-indigo-500" />
                <span><strong>{charCount}</strong> {charCount > 1 ? t.charCount : t.charCountSingle}</span>
              </div>
              <div className={`w-1 rounded-full h-1 ${isClean ? 'bg-slate-200' : 'bg-slate-800'}`}></div>
              <div><strong>{wordCount}</strong> {wordCount > 1 ? t.wordCount : t.wordCountSingle}</div>
            </div>
          </div>
        </section>

        {/* SEARCH, CATEGORY & FAVORITES FILTER */}
        <section id="filter_panel" className="space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                <Search className="w-4 h-4" />
              </span>
              <input
                id="search_styles"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className={`w-full border rounded-xl py-2 pl-10 pr-8 focus:ring-4 focus:ring-indigo-500/5 focus:outline-none text-sm transition-all ${
                  isClean
                    ? 'bg-white border-slate-200 text-slate-800 placeholder-slate-400 focus:border-indigo-500/50'
                    : 'bg-slate-900/40 border-slate-900 text-slate-100 placeholder-slate-600 focus:border-indigo-500/50'
                }`}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Quick stats note */}
            <div className={`text-xs font-medium ${isClean ? 'text-slate-400' : 'text-slate-500'}`}>
              {t.showingStyles.replace('{count}', filteredStyles.length.toString())}
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none -mx-4 px-4 md:mx-0 md:px-0">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider rounded-lg border transition-all shrink-0 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-600/10'
                    : isClean
                      ? 'bg-white hover:bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-800'
                      : 'bg-slate-900/50 hover:bg-slate-900 border-slate-900/50 text-slate-400 hover:text-slate-200'
                }`}
              >
                {translateCategory(cat)}
              </button>
            ))}
          </div>
        </section>

        {/* STYLES LIST / GRID CONTAINER */}
        <div id="styles_container" className="space-y-8">
          
          {/* FAVORITE SECTION (if favorites exist) */}
          {favoriteStyles.length > 0 && selectedCategory === 'Tous' && !searchQuery && (
            <section id="favorites_section" className="space-y-4">
              <div className="flex items-center space-x-2">
                <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                <h3 className={`text-xs font-bold uppercase tracking-widest ${isClean ? 'text-slate-500' : 'text-slate-400'}`}>
                  {t.favTitle}
                </h3>
                <span className="text-xs text-slate-500">({favoriteStyles.length})</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                <AnimatePresence mode="popLayout">
                  {favoriteStyles.map(style => {
                    const previewText = inputText.trim() === '' ? style.example : style.transform(inputText);
                    const isCopied = copiedId === style.id;
                    const nameToUse = lang === 'en' && style.nameEn ? style.nameEn : style.name;
                    const descToUse = lang === 'en' && style.descriptionEn ? style.descriptionEn : style.description;

                    return (
                      <motion.div
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        key={`fav-${style.id}`}
                        className={`border-2 rounded-xl p-5 flex flex-col justify-between shadow-xl transition-all relative overflow-hidden group ${
                          isClean
                            ? 'bg-white border-amber-400/30 hover:border-amber-400/60 hover:shadow-md'
                            : 'bg-slate-900/30 border-amber-500/20 hover:border-amber-500/40'
                        }`}
                      >
                        {/* Decorative background glow */}
                        {!isClean && (
                          <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-2xl group-hover:bg-amber-500/10 transition-all pointer-events-none" />
                        )}

                        <div className="space-y-3">
                          <div className="flex items-start justify-between">
                            <div>
                              <span className={`text-[10px] px-2 py-0.5 rounded border uppercase tracking-widest font-bold ${
                                isClean ? 'bg-slate-100 text-slate-500 border-slate-200' : 'bg-slate-900 text-slate-400 border-slate-800'
                              }`}>
                                {translateCategory(style.category)}
                              </span>
                              <h4 className={`text-sm font-bold mt-2 flex items-center space-x-1.5 ${isClean ? 'text-slate-800' : 'text-slate-200'}`}>
                                <span>{nameToUse}</span>
                              </h4>
                            </div>
                            <button
                              onClick={() => toggleFavorite(style.id)}
                              className="p-1.5 text-amber-400 hover:bg-amber-500/10 rounded-lg transition-colors border border-amber-500/10"
                              title="Retirer des favoris"
                            >
                              <Star className="w-4 h-4 fill-amber-400" />
                            </button>
                          </div>

                          <div className={`rounded-xl p-4 min-h-[64px] flex items-center justify-start border select-all font-normal ${
                            isClean ? 'bg-slate-50 border-slate-100 text-slate-800' : 'bg-slate-950/60 border-slate-900 text-slate-100'
                          }`}>
                            <span className="text-lg break-all leading-relaxed whitespace-pre-wrap">
                              {previewText}
                            </span>
                          </div>
                        </div>

                        <div className={`flex items-center justify-between mt-4 pt-3 border-t ${isClean ? 'border-slate-100' : 'border-slate-900'}`}>
                          <span className={`text-[10px] font-medium max-w-[65%] truncate ${isClean ? 'text-slate-400' : 'text-slate-500'}`}>
                            {descToUse}
                          </span>
                          
                          <button
                            onClick={() => handleCopy(style.id, previewText, nameToUse)}
                            className={`px-4 py-2 text-xs font-semibold rounded-lg flex items-center space-x-1.5 transition-all cursor-pointer ${
                              isCopied
                                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-500/20'
                                : 'bg-indigo-600 hover:bg-indigo-500 text-white hover:shadow-lg hover:shadow-indigo-500/10'
                            }`}
                          >
                            {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                            <span>{isCopied ? t.copied : t.copy}</span>
                          </button>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </section>
          )}

          {/* MAIN STYLES LIST SECTION */}
          <section id="all_styles_section" className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <SlidersHorizontal className="w-4 h-4 text-indigo-400" />
                <h3 className={`text-xs font-bold uppercase tracking-widest ${isClean ? 'text-slate-500' : 'text-slate-400'}`}>
                  {selectedCategory === 'Tous' ? t.regularTitle : t.categoryTitle.replace('{category}', translateCategory(selectedCategory))}
                </h3>
                <span className="text-xs text-slate-500">({regularStylesFiltered.length})</span>
              </div>
            </div>

            {regularStylesFiltered.length === 0 ? (
              <div className={`border rounded-xl p-8 text-center space-y-3 ${isClean ? 'bg-white border-slate-200' : 'bg-slate-900/10 border-slate-900'}`}>
                <AlertCircle className="w-8 h-8 text-slate-500 mx-auto" />
                <p className={`${isClean ? 'text-slate-500' : 'text-slate-400'} text-sm`}>{t.noResults}</p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('Tous');
                  }}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold transition-all"
                >
                  {t.resetFilters}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                <AnimatePresence mode="popLayout">
                  {regularStylesFiltered.map(style => {
                    const previewText = inputText.trim() === '' ? style.example : style.transform(inputText);
                    const isCopied = copiedId === style.id;
                    const isFavorite = favorites.includes(style.id);
                    const nameToUse = lang === 'en' && style.nameEn ? style.nameEn : style.name;
                    const descToUse = lang === 'en' && style.descriptionEn ? style.descriptionEn : style.description;

                    return (
                      <motion.div
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.15 }}
                        key={`style-${style.id}`}
                        className={`border rounded-xl p-5 flex flex-col justify-between shadow-lg hover:shadow-2xl transition-all relative overflow-hidden group hover:-translate-y-0.5 ${
                          isClean
                            ? 'bg-white border-slate-200/60 hover:border-slate-300'
                            : 'bg-slate-900/30 border-slate-900 hover:border-slate-800'
                        }`}
                      >
                        <div className="space-y-3">
                          <div className="flex items-start justify-between">
                            <div>
                              <span className={`text-[10px] px-2 py-0.5 rounded border uppercase tracking-widest font-bold ${
                                isClean ? 'bg-slate-100 text-slate-500 border-slate-200' : 'bg-slate-900 text-slate-400 border-slate-800'
                              }`}>
                                {translateCategory(style.category)}
                              </span>
                              <h4 className={`text-sm font-bold mt-2 ${isClean ? 'text-slate-800' : 'text-slate-200'}`}>
                                {nameToUse}
                              </h4>
                            </div>
                            <button
                              onClick={() => toggleFavorite(style.id)}
                              className={`p-1.5 rounded-lg transition-colors border ${
                                isFavorite
                                  ? 'text-amber-400 bg-amber-500/10 border-amber-500/20'
                                  : 'text-slate-500 hover:text-amber-400 hover:bg-amber-500/10 border-transparent hover:border-amber-500/10'
                              }`}
                              title={isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
                            >
                              <Star className={`w-4 h-4 ${isFavorite ? 'fill-amber-400' : ''}`} />
                            </button>
                          </div>

                          <div className={`rounded-xl p-4 min-h-[64px] flex items-center justify-start border select-all font-normal transition-colors ${
                            isClean
                              ? 'bg-slate-50 border-slate-200/60 text-slate-800 group-hover:border-slate-300'
                              : 'bg-slate-950/60 border-slate-900 text-slate-100 group-hover:border-slate-800'
                          }`}>
                            <span className="text-lg break-all leading-relaxed whitespace-pre-wrap">
                              {previewText}
                            </span>
                          </div>
                        </div>

                        <div className={`flex items-center justify-between mt-4 pt-3 border-t ${isClean ? 'border-slate-100' : 'border-slate-900'}`}>
                          <span className={`text-[10px] font-medium max-w-[65%] truncate ${isClean ? 'text-slate-400' : 'text-slate-500'}`}>
                            {descToUse}
                          </span>
                          
                          <button
                            onClick={() => handleCopy(style.id, previewText, nameToUse)}
                            className={`px-4 py-2 text-xs font-semibold rounded-lg flex items-center space-x-1.5 transition-all cursor-pointer ${
                              isCopied
                                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-500/20'
                                : isClean
                                  ? 'bg-slate-50 hover:bg-indigo-600 hover:text-white text-slate-600 border border-slate-200 hover:border-indigo-500 transition-colors'
                                  : 'bg-slate-900 hover:bg-indigo-600 hover:text-white text-slate-300 border border-slate-800 hover:border-indigo-500 transition-colors'
                            }`}
                          >
                            {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                            <span>{isCopied ? t.copied : t.copy}</span>
                          </button>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            )}
          </section>

          {/* RECENT COPIES HISTORY SECTION */}
          {history.length > 0 && (
            <section id="history_section" className={`rounded-2xl p-4 md:p-6 space-y-4 border ${isClean ? 'bg-slate-100/50 border-slate-200' : 'bg-slate-900/10 border-slate-900'}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <History className="w-4 h-4 text-violet-400" />
                  <h3 className={`text-xs font-bold uppercase tracking-widest ${isClean ? 'text-slate-600' : 'text-slate-400'}`}>
                    {t.historyTitle}
                  </h3>
                  <span className="text-xs text-slate-500">
                    ({history.length})
                  </span>
                </div>
                <button
                  onClick={handleClearHistory}
                  className="text-xs text-red-400 hover:text-red-300 hover:underline flex items-center space-x-1 font-bold tracking-wider uppercase"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>{t.clearHistory}</span>
                </button>
              </div>

              <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1 font-sans">
                {history.map(item => {
                  const isHistoryCopied = copiedHistoryId === item.id;
                  return (
                    <div
                      key={item.id}
                      className={`flex items-center justify-between p-3 rounded-xl border transition-colors gap-4 ${
                        isClean
                          ? 'bg-white border-slate-200 hover:border-slate-300 text-slate-800'
                          : 'bg-slate-950/80 border-slate-900 hover:border-slate-800 text-slate-100'
                      }`}
                    >
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className={`text-[9px] font-bold tracking-widest uppercase px-1.5 py-0.5 rounded border ${
                            isClean ? 'bg-slate-50 text-slate-500 border-slate-200' : 'bg-slate-900 text-slate-400 border-slate-800'
                          }`}>
                            {item.styleName}
                          </span>
                          <span className="text-[10px] text-slate-500 font-medium">
                            {new Date(item.timestamp).toLocaleTimeString(lang === 'fr' ? 'fr-FR' : 'en-US', {
                              hour: '2-digit',
                              minute: '2-digit',
                              second: '2-digit'
                            })}
                          </span>
                        </div>
                        <p className="text-base truncate select-all font-normal">
                          {item.converted}
                        </p>
                      </div>

                      <button
                        onClick={() => handleCopyHistory(item.id, item.converted)}
                        className={`p-2 rounded-xl shrink-0 transition-colors border ${
                          isHistoryCopied
                            ? 'bg-emerald-600/20 text-emerald-400 border-emerald-500/30'
                            : isClean
                              ? 'bg-slate-50 text-slate-500 hover:text-slate-800 border-slate-200 hover:border-slate-300'
                              : 'bg-slate-900 text-slate-400 hover:text-white border-slate-800 hover:border-slate-750'
                        }`}
                        title="Recopier ce texte"
                      >
                        {isHistoryCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

        </div>
      </main>

      {/* FOOTER */}
      <footer id="app_footer" className={`border-t py-8 px-6 mt-16 text-center ${isClean ? 'border-slate-200 bg-slate-100' : 'border-slate-900 bg-slate-950'}`}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span className={`font-bold ${isClean ? 'text-slate-600' : 'text-slate-400'}`}>Google Unicode</span>
            <span>•</span>
            <span>{t.footerText.split(' • ')[1] || t.footerText}</span>
          </div>
          <div className="flex items-center gap-4">
            <span>Unicode v15.1 Standard</span>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className={`font-semibold uppercase tracking-wider text-[10px] ${isClean ? 'text-slate-500' : 'text-slate-400'}`}>{t.footerStatus}</span>
            </div>
          </div>
        </div>
        <p className={`max-w-xl mx-auto mt-4 text-[11px] leading-relaxed font-medium ${isClean ? 'text-slate-400' : 'text-slate-600'}`}>
          {t.footerDesc}
        </p>
      </footer>

      {/* HOW IT WORKS MODAL */}
      <AnimatePresence>
        {showInfoModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowInfoModal(false)}
              className={`absolute inset-0 transition-opacity ${isClean ? 'bg-slate-900/40 backdrop-blur-sm' : 'bg-slate-950/80 backdrop-blur-sm'}`}
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: 'spring', duration: 0.3 }}
              className={`relative w-full max-w-lg rounded-2xl p-6 shadow-2xl space-y-4 z-10 overflow-hidden border ${
                isClean ? 'bg-white border-slate-200' : 'bg-slate-900 border-slate-800'
              }`}
            >
              {/* Top gradient glow */}
              <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <HelpCircle className="w-5 h-5 text-indigo-400" />
                  <h3 className={`text-base font-bold ${isClean ? 'text-slate-900' : 'text-slate-100'}`}>
                    {t.modalTitle}
                  </h3>
                </div>
                <button
                  onClick={() => setShowInfoModal(false)}
                  className={`p-1 rounded-lg transition-colors ${isClean ? 'text-slate-400 hover:text-slate-700 hover:bg-slate-100' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className={`space-y-3.5 text-sm leading-relaxed max-h-[380px] overflow-y-auto pr-1 ${isClean ? 'text-slate-600' : 'text-slate-300'}`}>
                <p>
                  <strong>{t.title}</strong> {t.modalP1.replace('Google Unicode ', '')}
                </p>
                <p>
                  {t.modalP2}
                </p>
                
                <div className={`p-3 border rounded-xl space-y-2 ${isClean ? 'bg-slate-50 border-slate-200' : 'bg-slate-950 border-slate-800'}`}>
                  <h4 className={`text-xs font-bold uppercase tracking-wider flex items-center space-x-1.5 ${isClean ? 'text-slate-700' : 'text-slate-200'}`}>
                    <span className="w-2 h-2 bg-indigo-500 rounded-full"></span>
                    <span>{t.modalCardTitle}</span>
                  </h4>
                  <ul className={`list-disc pl-5 text-xs space-y-1 ${isClean ? 'text-slate-500' : 'text-slate-400'}`}>
                    <li>{t.modalCardItem1}</li>
                    <li>{t.modalCardItem2}</li>
                    <li>{t.modalCardItem3}</li>
                  </ul>
                </div>

                <p className={`text-xs italic ${isClean ? 'text-slate-400' : 'text-slate-400'}`}>
                  {t.modalNote}
                </p>
              </div>

              <div className={`pt-4 border-t flex justify-end ${isClean ? 'border-slate-200' : 'border-slate-800'}`}>
                <button
                  onClick={() => setShowInfoModal(false)}
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-all shadow-lg shadow-indigo-500/15"
                >
                  {t.modalClose}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
