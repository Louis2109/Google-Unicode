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
  AlertCircle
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

export default function App() {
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

  const reverseCase = () => {
    setInputText(prev =>
      prev
        .split('')
        .map(c => (c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase()))
        .join('')
    );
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
        style.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        style.description.toLowerCase().includes(searchQuery.toLowerCase());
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
  const spaceCount = (inputText.match(/ /g) || []).length;

  return (
    <div id="app_root" className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-600 selection:text-white">
      
      {/* HEADER SECTION */}
      <header id="app_header" className="border-b border-slate-900 bg-slate-950/70 backdrop-blur-md sticky top-0 z-40 px-4 py-3 md:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Type className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                Google Unicode
              </h1>
              <p className="text-[11px] text-slate-500 hidden sm:block font-medium">Styliseur de texte instantané ultra-léger</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowInfoModal(true)}
              className="px-3 py-1.5 text-slate-400 hover:text-white bg-slate-900 border border-slate-800 rounded-lg hover:bg-slate-800 transition-all flex items-center space-x-1.5 text-xs font-semibold"
              title="Comment ça marche ?"
            >
              <Info className="w-3.5 h-3.5 text-indigo-400" />
              <span>Guide</span>
            </button>
            <span className="hidden md:inline-flex px-2.5 py-1 text-[10px] font-bold bg-indigo-950/40 text-indigo-400 border border-indigo-900/40 rounded-md">v1.1.0-MVP</span>
          </div>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main id="app_main" className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8 space-y-6">
        
        {/* INPUT PANEL & TEMPLATE PICKER */}
        <section id="input_panel" className="bg-slate-900/30 border border-slate-900 rounded-2xl p-4 md:p-6 shadow-2xl space-y-4 relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="flex items-center justify-between relative z-10">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse" />
              <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                Saisissez votre texte
              </h2>
            </div>
            
            {/* Template shortcuts */}
            <div className="hidden lg:flex items-center space-x-2 text-xs">
              <span className="text-slate-500 font-medium">Exemples :</span>
              {templates.map(tpl => (
                <button
                  key={tpl}
                  onClick={() => setInputText(tpl)}
                  className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-lg transition-colors border border-slate-800 cursor-pointer text-xs font-medium"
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
              placeholder="Tapez ou collez votre texte ici..."
              className="w-full min-h-[130px] md:min-h-[140px] bg-slate-950 text-slate-100 placeholder-slate-600 rounded-2xl p-5 pr-14 border-2 border-slate-900 focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/10 focus:outline-none transition-all text-base md:text-xl font-medium tracking-tight resize-none leading-relaxed shadow-inner"
            />
            {inputText && (
              <button
                onClick={handleClear}
                className="absolute right-4 top-4 p-2.5 bg-slate-900/90 hover:bg-red-500/10 text-slate-400 hover:text-red-400 rounded-xl transition-colors border border-slate-800 hover:border-red-500/20"
                title="Effacer le texte"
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
                className="px-3 py-1.5 text-xs font-semibold bg-slate-900 hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg text-slate-300 transition-colors border border-slate-800 flex items-center space-x-1.5"
              >
                <ArrowDownUp className="w-3.5 h-3.5 text-slate-500" />
                <span>MAJUSCULES</span>
              </button>
              <button
                onClick={makeLowerCase}
                disabled={!inputText}
                className="px-3 py-1.5 text-xs font-semibold bg-slate-900 hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg text-slate-300 transition-colors border border-slate-800 flex items-center space-x-1.5"
              >
                <ArrowDownUp className="w-3.5 h-3.5 text-slate-500" />
                <span>minuscules</span>
              </button>
              <button
                onClick={reverseCase}
                disabled={!inputText}
                className="px-3 py-1.5 text-xs font-semibold bg-slate-900 hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg text-slate-300 transition-colors border border-slate-800 flex items-center space-x-1.5"
              >
                <ArrowDownUp className="w-3.5 h-3.5 text-slate-500" />
                <span>Inverser Casse</span>
              </button>
            </div>

            {/* Counters */}
            <div className="flex items-center space-x-4 text-[11px] text-slate-500 md:self-center font-bold tracking-wider uppercase">
              <div className="flex items-center space-x-1.5">
                <FileText className="w-3.5 h-3.5 text-indigo-500" />
                <span><strong>{charCount}</strong> {charCount > 1 ? 'caractères' : 'caractère'}</span>
              </div>
              <div className="w-1 bg-slate-800 rounded-full h-1"></div>
              <div><strong>{wordCount}</strong> {wordCount > 1 ? 'mots' : 'mot'}</div>
              <div className="w-1 bg-slate-800 rounded-full h-1"></div>
              <div><strong>{spaceCount}</strong> {spaceCount > 1 ? 'espaces' : 'espace'}</div>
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
                placeholder="Rechercher un style (ex. Gothique, Bulles...)"
                className="w-full bg-slate-900/40 border border-slate-900 rounded-xl py-2 pl-10 pr-8 focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/5 focus:outline-none text-sm placeholder-slate-600 transition-all"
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
            <div className="text-xs text-slate-500 font-medium">
              Affichage de <strong className="text-slate-300">{filteredStyles.length}</strong> styles disponibles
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
                    : 'bg-slate-900/50 hover:bg-slate-900 border-slate-900/50 text-slate-400 hover:text-slate-200'
                }`}
              >
                {cat}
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
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Styles Favoris Épinglés</h3>
                <span className="text-xs text-slate-500">({favoriteStyles.length})</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                <AnimatePresence mode="popLayout">
                  {favoriteStyles.map(style => {
                    const previewText = inputText.trim() === '' ? style.example : style.transform(inputText);
                    const isCopied = copiedId === style.id;

                    return (
                      <motion.div
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        key={`fav-${style.id}`}
                        className="bg-slate-900/30 border-2 border-amber-500/20 hover:border-amber-500/40 rounded-xl p-5 flex flex-col justify-between shadow-xl transition-all relative overflow-hidden group"
                      >
                        {/* Decorative background glow */}
                        <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-2xl group-hover:bg-amber-500/10 transition-all pointer-events-none" />

                        <div className="space-y-3">
                          <div className="flex items-start justify-between">
                            <div>
                              <span className="text-[10px] px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800 uppercase tracking-widest font-bold">
                                {style.category}
                              </span>
                              <h4 className="text-sm font-bold text-slate-200 mt-2 flex items-center space-x-1.5">
                                <span>{style.name}</span>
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

                          <div className="bg-slate-950/60 rounded-xl p-4 min-h-[64px] flex items-center justify-start border border-slate-900 select-all font-normal">
                            <span className="text-lg text-slate-100 break-all leading-relaxed whitespace-pre-wrap">
                              {previewText}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-900">
                          <span className="text-[10px] font-medium text-slate-500 max-w-[65%] truncate">
                            {style.description}
                          </span>
                          
                          <button
                            onClick={() => handleCopy(style.id, previewText, style.name)}
                            className={`px-4 py-2 text-xs font-semibold rounded-lg flex items-center space-x-1.5 transition-all cursor-pointer ${
                              isCopied
                                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-500/20'
                                : 'bg-indigo-600 hover:bg-indigo-500 text-white hover:shadow-lg hover:shadow-indigo-500/10'
                            }`}
                          >
                            {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                            <span>{isCopied ? 'Copié !' : 'Copier'}</span>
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
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                  {selectedCategory === 'Tous' ? 'Tous les styles de texte' : `Styles : ${selectedCategory}`}
                </h3>
                <span className="text-xs text-slate-500">({regularStylesFiltered.length})</span>
              </div>
            </div>

            {regularStylesFiltered.length === 0 ? (
              <div className="bg-slate-900/10 border border-slate-900 rounded-xl p-8 text-center space-y-3">
                <AlertCircle className="w-8 h-8 text-slate-500 mx-auto" />
                <p className="text-slate-400 text-sm">Aucun style ne correspond à votre recherche.</p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('Tous');
                  }}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold transition-all"
                >
                  Réinitialiser les filtres
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                <AnimatePresence mode="popLayout">
                  {regularStylesFiltered.map(style => {
                    const previewText = inputText.trim() === '' ? style.example : style.transform(inputText);
                    const isCopied = copiedId === style.id;
                    const isFavorite = favorites.includes(style.id);

                    return (
                      <motion.div
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.15 }}
                        key={`style-${style.id}`}
                        className="bg-slate-900/30 border border-slate-900 hover:border-slate-800 rounded-xl p-5 flex flex-col justify-between shadow-lg hover:shadow-2xl transition-all relative overflow-hidden group hover:-translate-y-0.5"
                      >
                        <div className="space-y-3">
                          <div className="flex items-start justify-between">
                            <div>
                              <span className="text-[10px] px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800 uppercase tracking-widest font-bold">
                                {style.category}
                              </span>
                              <h4 className="text-sm font-bold text-slate-200 mt-2">
                                {style.name}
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

                          <div className="bg-slate-950/60 rounded-xl p-4 min-h-[64px] flex items-center justify-start border border-slate-900 select-all font-normal transition-colors group-hover:border-slate-800">
                            <span className="text-lg text-slate-100 break-all leading-relaxed whitespace-pre-wrap">
                              {previewText}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-900">
                          <span className="text-[10px] font-medium text-slate-500 max-w-[65%] truncate">
                            {style.description}
                          </span>
                          
                          <button
                            onClick={() => handleCopy(style.id, previewText, style.name)}
                            className={`px-4 py-2 text-xs font-semibold rounded-lg flex items-center space-x-1.5 transition-all cursor-pointer ${
                              isCopied
                                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-500/20'
                                : 'bg-slate-900 hover:bg-indigo-600 hover:text-white text-slate-300 border border-slate-800 hover:border-indigo-500 transition-colors'
                            }`}
                          >
                            {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                            <span>{isCopied ? 'Copié !' : 'Copier'}</span>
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
            <section id="history_section" className="bg-slate-900/10 border border-slate-900 rounded-2xl p-4 md:p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <History className="w-4 h-4 text-violet-400" />
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                    Historique récent des copies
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
                  <span>Vider l'historique</span>
                </button>
              </div>

              <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1 font-sans">
                {history.map(item => {
                  const isHistoryCopied = copiedHistoryId === item.id;
                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between bg-slate-950/80 p-3 rounded-xl border border-slate-900 hover:border-slate-800 transition-colors gap-4"
                    >
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className="text-[9px] font-bold tracking-widest uppercase bg-slate-900 text-slate-400 px-1.5 py-0.5 rounded border border-slate-800">
                            {item.styleName}
                          </span>
                          <span className="text-[10px] text-slate-500 font-medium">
                            {new Date(item.timestamp).toLocaleTimeString('fr-FR', {
                              hour: '2-digit',
                              minute: '2-digit',
                              second: '2-digit'
                            })}
                          </span>
                        </div>
                        <p className="text-base text-slate-100 truncate select-all font-normal">
                          {item.converted}
                        </p>
                      </div>

                      <button
                        onClick={() => handleCopyHistory(item.id, item.converted)}
                        className={`p-2 rounded-xl shrink-0 transition-colors border ${
                          isHistoryCopied
                            ? 'bg-emerald-600/20 text-emerald-400 border-emerald-500/30'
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
      <footer id="app_footer" className="border-t border-slate-900 bg-slate-950 py-8 px-6 mt-16 text-center">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-400">Google Unicode</span>
            <span>•</span>
            <span>Styliseur de texte instantané</span>
          </div>
          <div className="flex items-center gap-4">
            <span>Unicode v15.1 Standard</span>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-slate-400 font-semibold uppercase tracking-wider text-[10px]">Prêt à copier</span>
            </div>
          </div>
        </div>
        <p className="max-w-xl mx-auto mt-4 text-[11px] text-slate-600 leading-relaxed font-medium">
          Utilisez ces styles Unicode spéciaux pour vos bios Instagram, vos posts Twitter / X, vos messages WhatsApp, Facebook ou TikTok ! Tous les caractères générés sont 100% compatibles avec la majorité des navigateurs et des systèmes d'exploitation modernes.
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
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: 'spring', duration: 0.3 }}
              className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-4 z-10 overflow-hidden"
            >
              {/* Top gradient glow */}
              <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <HelpCircle className="w-5 h-5 text-indigo-400" />
                  <h3 className="text-base font-bold text-slate-100">Comment fonctionne Google Unicode ?</h3>
                </div>
                <button
                  onClick={() => setShowInfoModal(false)}
                  className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3.5 text-sm text-slate-300 leading-relaxed max-h-[380px] overflow-y-auto pr-1">
                <p>
                  <strong>Google Unicode</strong> convertit vos caractères alphabétiques classiques en symboles spéciaux issus de la norme <strong>Unicode</strong> mondiale.
                </p>
                <p>
                  Ce ne sont <strong>pas des polices de caractères (.ttf / .otf)</strong> que vous téléchargez ou installez. Ce sont de véritables caractères alternatifs indépendants, reconnus nativement par vos ordinateurs, smartphones, tablettes et l'écrasante majorité des réseaux sociaux.
                </p>
                
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
                  <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center space-x-1.5">
                    <span className="w-2 h-2 bg-indigo-500 rounded-full"></span>
                    <span>Compatibilité Garantie</span>
                  </h4>
                  <ul className="list-disc pl-5 text-xs text-slate-400 space-y-1">
                    <li>Réseaux : Twitter/X, Instagram, Facebook, LinkedIn, TikTok, YouTube</li>
                    <li>Messageries : WhatsApp, Telegram, Signal, Discord, Slack</li>
                    <li>Systèmes : Android, iOS, Windows, macOS, Linux</li>
                  </ul>
                </div>

                <p className="text-xs text-slate-400 italic">
                  Note : Certains très vieux appareils ou navigateurs obsolètes peuvent afficher des rectangles blancs ("tofu") s'ils ne supportent pas les blocs Unicode "Mathematical Alphanumeric Symbols". C'est de plus en plus rare aujourd'hui !
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800 flex justify-end">
                <button
                  onClick={() => setShowInfoModal(false)}
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-all shadow-lg shadow-indigo-500/15"
                >
                  J'ai compris !
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
