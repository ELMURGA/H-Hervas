import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { SectionTitle } from './SectionTitle';
import { MENU_CATEGORIES, MENU_ITEMS, FEATURED_CATEGORIES } from '../data/menu';

const MenuSection = ({ lang, activeCategory, setActiveCategory, currentT }) => {
    const featuredCats = MENU_CATEGORIES.filter(c => FEATURED_CATEGORIES.includes(c.id));

    return (
        <section id="menu" className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <SectionTitle subtitle={currentT.menu.subtitle}>{currentT.menu.title}</SectionTitle>

                {/* Category Tabs (featured only) */}
                <div className="flex flex-wrap justify-center gap-2 mb-12">
                    {featuredCats.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveCategory(cat.id)}
                            className={`px-6 py-3 rounded-full text-sm md:text-base font-bold transition-all ${activeCategory === cat.id
                                    ? 'bg-slate-800 text-white shadow-lg scale-105'
                                    : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                                }`}
                        >
                            {lang === 'es' ? cat.title_es : cat.title_en}
                        </button>
                    ))}
                </div>

                {/* Menu Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {MENU_ITEMS.filter(item => item.category === activeCategory).map((item, index) => (
                        <div
                            key={index}
                            className="group p-6 rounded-2xl border border-slate-100 bg-white hover:shadow-xl hover:border-amber-100 transition-all duration-300 relative overflow-hidden"
                        >
                            <div className="absolute top-0 left-0 w-1 h-full bg-amber-500 transform -translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="text-xl font-bold text-slate-800 group-hover:text-amber-700 transition-colors">
                                    {lang === 'es' ? item.name_es : item.name_en}
                                </h3>
                                <span className="text-lg font-serif font-bold text-amber-600 whitespace-nowrap ml-4">
                                    {item.price}
                                </span>
                            </div>
                            {(item.desc_es || item.desc_en) && (
                                <p className="text-slate-500 text-sm leading-relaxed">
                                    {lang === 'es' ? item.desc_es : item.desc_en}
                                </p>
                            )}
                        </div>
                    ))}
                </div>

                {/* CTA to full menu page */}
                <div className="text-center mt-12">
                    <Link
                        to="/carta"
                        className="inline-flex items-center gap-2 px-8 py-4 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-full transition-all transform hover:scale-105 shadow-lg"
                    >
                        {currentT.menu.viewFull}
                        <ChevronRight size={20} />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default MenuSection;
