import { Link } from 'react-router-dom';
import { UtensilsCrossed, CalendarCheck } from 'lucide-react';

const Hero = ({ currentT }) => {
    return (
        <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
                    alt="Interior del restaurante Hermanos Hervás en Los Palacios y Villafranca"
                    className="w-full h-full object-cover"
                    fetchPriority="high"
                    decoding="async"
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-900/90 via-slate-900/40 to-slate-900/20"></div>
            </div>

            <div className="relative z-10 container mx-auto px-4 text-center text-white mt-16">
                <span className="block text-amber-500 text-lg md:text-xl font-bold uppercase tracking-widest mb-4">
                    {currentT.hero.welcome}
                </span>
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-6 drop-shadow-lg">
                    {currentT.hero.title}
                </h1>
                <p className="text-lg md:text-2xl text-slate-200 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
                    {currentT.hero.subtitle}
                </p>

                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <a
                        href="#menu"
                        className="px-8 py-4 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-full transition-all transform hover:scale-105 shadow-lg flex items-center justify-center gap-2"
                    >
                        <UtensilsCrossed size={20} />
                        {currentT.hero.cta}
                    </a>
                    <Link
                        to="/reservas"
                        className="px-8 py-4 bg-white/15 hover:bg-white/25 border border-white/30 text-white font-bold rounded-full transition-all flex items-center justify-center gap-2"
                    >
                        <CalendarCheck size={20} />
                        {currentT.hero.cta2}
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Hero;
