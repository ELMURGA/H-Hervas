import { Instagram } from 'lucide-react';

const MenuDelDia = ({ lang }) => {
    return (
        <section className="py-20 bg-amber-50 border-t border-amber-100">
            <div className="container mx-auto px-4">
                <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Content */}
                    <div>
                        <h3 className="text-amber-600 font-bold uppercase tracking-widest text-sm mb-2">
                            {lang === 'es' ? 'De lunes a viernes' : 'Monday to Friday'}
                        </h3>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-800 mb-6">
                            {lang === 'es' ? 'Menú Del Día' : 'Daily Menu'}
                            <span className="block text-amber-600 mt-2">
                                {lang === 'es' ? 'Por Solo 11€' : 'Only 11€'}
                            </span>
                        </h2>
                        <p className="text-slate-600 text-lg leading-relaxed mb-8">
                            {lang === 'es'
                                ? 'Elige entre variedad de primeros y segundos + bebida y postre incluidos. Descubre cada día nuestras propuestas en Instagram.'
                                : 'Choose from a variety of first and second courses + drink and dessert included. Discover our daily proposals on Instagram.'}
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <a
                                href="https://www.instagram.com/restaurantehermanoshervas"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-linear-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white font-bold rounded-full transition-all shadow-lg hover:scale-105"
                            >
                                <Instagram size={20} />
                                {lang === 'es' ? 'Ver en Instagram' : 'See on Instagram'}
                            </a>
                        </div>
                    </div>

                    {/* Image */}
                    <div className="relative">
                        <div className="bg-white rounded-2xl shadow-xl p-4">
                            <img
                                src="https://hermanoshervas.es/wp-content/uploads/2025/10/Diseno-sin-titulo-45.png"
                                alt={lang === 'es' ? 'Menú del día' : 'Daily menu'}
                                className="w-full rounded-xl object-cover"
                                loading="lazy"
                            />
                        </div>
                        {/* Price badge */}
                        <div className="absolute -top-4 -right-4 w-20 h-20 bg-amber-600 text-white rounded-full flex flex-col items-center justify-center shadow-lg transform rotate-12">
                            <span className="text-2xl font-bold leading-none">11€</span>
                            <span className="text-[10px] uppercase tracking-wide">{lang === 'es' ? 'menú' : 'menu'}</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MenuDelDia;
