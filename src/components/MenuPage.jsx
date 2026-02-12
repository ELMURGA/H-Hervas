import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Globe } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menu';
import Footer from './Footer';
import logoWebp from '../assets/logo.webp';

const MenuPage = ({ lang, setLang, currentT }) => {
    const [activeCategory, setActiveCategory] = useState(null);

    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const filteredItems = activeCategory
        ? MENU_ITEMS.filter(item => item.category === activeCategory)
        : MENU_ITEMS;

    const groupedItems = MENU_CATEGORIES.map(cat => ({
        ...cat,
        items: MENU_ITEMS.filter(item => item.category === cat.id)
    })).filter(group => group.items.length > 0);

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            {/* Header */}
            <header className="bg-slate-900 text-white py-6 sticky top-0 z-50 shadow-lg">
                <div className="container mx-auto px-4 flex justify-between items-center">
                    <Link to="/" className="flex items-center gap-3 hover:text-amber-500 transition-colors">
                        <ArrowLeft size={20} />
                        <div className="flex items-center gap-2">
                            <img src={logoWebp} alt="Hermanos Hervás" className="w-8 h-8 rounded-lg object-contain" />
                            <span className="font-serif font-bold text-lg">{currentT.menu.back}</span>
                        </div>
                    </Link>
                    <button
                        onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
                        className="flex items-center gap-1 px-3 py-1 rounded-full border border-white/30 hover:bg-amber-600 hover:border-amber-600 transition-all"
                    >
                        <Globe size={16} />
                        <span className="text-sm font-bold">{lang.toUpperCase()}</span>
                    </button>
                </div>
            </header>

            {/* Hero Banner */}
            <div className="bg-slate-800 text-white py-16 text-center">
                <h3 className="text-amber-500 font-bold uppercase tracking-widest text-sm mb-2">
                    {currentT.menu.fullSubtitle}
                </h3>
                <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">{currentT.menu.fullTitle}</h1>
                <div className="w-24 h-1 bg-amber-600 mx-auto rounded-full"></div>
                <p className="text-slate-400 mt-4 text-sm">{currentT.menu.sauceNote}</p>
            </div>

            {/* Category Filter */}
            <div className="sticky top-18 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200 py-4 shadow-sm">
                <div className="container mx-auto px-4">
                    <div className="flex flex-wrap justify-center gap-2">
                        <button
                            onClick={() => setActiveCategory(null)}
                            className={`px-4 py-2 rounded-full text-xs md:text-sm font-bold transition-all ${activeCategory === null
                                    ? 'bg-slate-800 text-white shadow-md'
                                    : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                                }`}
                        >
                            {lang === 'es' ? 'Todos' : 'All'}
                        </button>
                        {MENU_CATEGORIES.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setActiveCategory(cat.id)}
                                className={`px-4 py-2 rounded-full text-xs md:text-sm font-bold transition-all ${activeCategory === cat.id
                                        ? 'bg-slate-800 text-white shadow-md'
                                        : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                                    }`}
                            >
                                {lang === 'es' ? cat.title_es : cat.title_en}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Menu Content */}
            <div className="container mx-auto px-4 py-12">
                {activeCategory ? (
                    // Single category view
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-3xl font-serif font-bold text-slate-800 mb-8 text-center">
                            {lang === 'es'
                                ? MENU_CATEGORIES.find(c => c.id === activeCategory)?.title_es
                                : MENU_CATEGORIES.find(c => c.id === activeCategory)?.title_en}
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {filteredItems.map((item, index) => (
                                <MenuItem key={index} item={item} lang={lang} />
                            ))}
                        </div>
                    </div>
                ) : (
                    // All categories view
                    <div className="max-w-4xl mx-auto space-y-16">
                        {groupedItems.map((group) => (
                            <div key={group.id}>
                                <div className="text-center mb-8">
                                    <h2 className="text-3xl font-serif font-bold text-slate-800">
                                        {lang === 'es' ? group.title_es : group.title_en}
                                    </h2>
                                    <div className="w-16 h-0.5 bg-amber-600 mx-auto mt-3 rounded-full"></div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {group.items.map((item, index) => (
                                        <MenuItem key={index} item={item} lang={lang} />
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Back link + Footer */}
            <div className="bg-slate-900 text-center py-8 text-slate-400 text-sm">
                <Link to="/" className="inline-flex items-center gap-2 text-amber-500 hover:text-amber-400 font-bold transition-colors">
                    <ArrowLeft size={16} />
                    {currentT.menu.back}
                </Link>
            </div>
            <Footer currentT={currentT} />
        </div>
    );
};

const MenuItem = ({ item, lang }) => (
    <div className="group p-5 rounded-xl border border-slate-100 bg-white hover:shadow-lg hover:border-amber-100 transition-all duration-300 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1 h-full bg-amber-500 transform -translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
        <div className="flex justify-between items-start gap-3">
            <div className="flex-1">
                <h3 className="text-lg font-bold text-slate-800 group-hover:text-amber-700 transition-colors">
                    {lang === 'es' ? item.name_es : item.name_en}
                </h3>
                {(item.desc_es || item.desc_en) && (
                    <p className="text-slate-500 text-sm mt-1 leading-relaxed">
                        {lang === 'es' ? item.desc_es : item.desc_en}
                    </p>
                )}
            </div>
            <span className="text-lg font-serif font-bold text-amber-600 whitespace-nowrap">
                {item.price}
            </span>
        </div>
    </div>
);

export default MenuPage;
