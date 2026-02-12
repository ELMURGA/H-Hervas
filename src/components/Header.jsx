import { Link, useLocation } from 'react-router-dom';
import { Globe, Menu, X, UtensilsCrossed, Home, Star, MapPin, CalendarCheck } from 'lucide-react';
import logoWebp from '../assets/logo.webp';

const Header = ({ scrolled, lang, setLang, isMenuOpen, setIsMenuOpen, currentT, forceDark = false }) => {
    const location = useLocation();
    const isHome = location.pathname === '/';

    // forceDark: fondo oscuro sin scroll (para páginas sin hero)
    const showLight = scrolled || isMenuOpen;
    const showDark = forceDark && !scrolled && !isMenuOpen;

    return (
        <>
            <header className={`fixed w-full z-50 transition-all duration-300 ${
                showLight
                    ? 'bg-white shadow-md py-2'
                    : showDark
                        ? 'bg-slate-900 shadow-lg py-3'
                        : 'bg-transparent py-4'
            }`}>
                <div className="container mx-auto px-4 flex justify-between items-center">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2">
                        <img src={logoWebp} alt="Hermanos Hervás" className="w-10 h-10 rounded-lg object-contain" />
                        <div>
                            <h1 className={`font-serif font-bold text-xl leading-none transition-colors duration-300 ${scrolled || isMenuOpen ? 'text-slate-800' : 'text-white'}`}>
                                Hnos. Hervás
                            </h1>
                            <span className={`text-xs uppercase tracking-wider transition-colors duration-300 ${scrolled || isMenuOpen ? 'text-amber-600' : 'text-slate-200'}`}>
                                Restaurante
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-8" aria-label="Navegación principal">
                        {isHome ? (
                            <>
                                <a href="#hero" className={`${scrolled ? 'text-slate-600' : 'text-white'} hover:text-amber-500 font-medium transition-colors`}>
                                    {currentT.nav.home}
                                </a>
                                <Link to="/carta" className={`${scrolled ? 'text-slate-600' : 'text-white'} hover:text-amber-500 font-medium transition-colors`}>
                                    {currentT.nav.menu}
                                </Link>
                                <a href="#reviews" className={`${scrolled ? 'text-slate-600' : 'text-white'} hover:text-amber-500 font-medium transition-colors`}>
                                    {currentT.nav.reviews}
                                </a>
                                <a href="#contact" className={`${scrolled ? 'text-slate-600' : 'text-white'} hover:text-amber-500 font-medium transition-colors`}>
                                    {currentT.nav.contact}
                                </a>
                                <Link to="/reservas" className={`${scrolled ? 'text-slate-600' : 'text-white'} hover:text-amber-500 font-medium transition-colors`}>
                                    {currentT.nav.reservations}
                                </Link>
                            </>
                        ) : (
                            <>
                                <Link to="/" className={`${scrolled ? 'text-slate-600' : 'text-white'} hover:text-amber-500 font-medium transition-colors`}>
                                    {currentT.nav.home}
                                </Link>
                                <Link to="/carta" className={`${location.pathname === '/carta' ? (scrolled ? 'text-amber-600 font-bold' : 'text-amber-500 font-bold') : (scrolled ? 'text-slate-600' : 'text-white')} hover:text-amber-500 transition-colors`}>
                                    {currentT.nav.menu}
                                </Link>
                                <Link to="/reservas" className={`${location.pathname === '/reservas' ? (scrolled ? 'text-amber-600 font-bold' : 'text-amber-500 font-bold') : (scrolled ? 'text-slate-600' : 'text-white')} hover:text-amber-500 transition-colors`}>
                                    {currentT.nav.reservations}
                                </Link>
                            </>
                        )}

                        {/* Language Switcher */}
                        <button
                            onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
                            className={`flex items-center gap-1 px-3 py-1 rounded-full border ${scrolled ? 'border-slate-300 text-slate-600' : 'border-white/50 text-white'} hover:bg-amber-600 hover:border-amber-600 hover:text-white transition-all`}
                        >
                            <Globe size={16} />
                            <span className="text-sm font-bold">{lang.toUpperCase()}</span>
                        </button>
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        className={`md:hidden relative z-[60] p-2 transition-colors duration-300 ${isMenuOpen ? 'text-white' : scrolled ? 'text-slate-800' : 'text-white'}`}
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
                    >
                        {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </header>

            {/* Mobile Nav - Fullscreen Overlay */}
            <div
                className={`fixed inset-0 z-[55] md:hidden transition-all duration-500 ease-in-out ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}
            >
                {/* Backdrop */}
                <div
                    className={`absolute inset-0 bg-slate-900/95 transition-opacity duration-500 ${isMenuOpen ? 'opacity-100' : 'opacity-0'}`}
                    onClick={() => setIsMenuOpen(false)}
                />

                {/* Menu Content */}
                <nav
                    className={`relative h-full flex flex-col justify-center items-center gap-2 px-8 transition-all duration-500 ${isMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-8 opacity-0'}`}
                    aria-label="Menú móvil"
                >
                    {/* Logo in menu */}
                    <div className="mb-8">
                        <img src={logoWebp} alt="Hermanos Hervás" className="w-16 h-16 mx-auto rounded-xl object-contain" />
                    </div>

                    {isHome ? (
                        <>
                            <MobileNavItem icon={<Home size={20} />} href="#hero" onClick={() => setIsMenuOpen(false)} delay="0ms">
                                {currentT.nav.home}
                            </MobileNavItem>
                            <MobileNavItem icon={<UtensilsCrossed size={20} />} to="/carta" onClick={() => setIsMenuOpen(false)} delay="50ms">
                                {currentT.nav.menu}
                            </MobileNavItem>
                            <MobileNavItem icon={<Star size={20} />} href="#reviews" onClick={() => setIsMenuOpen(false)} delay="100ms">
                                {currentT.nav.reviews}
                            </MobileNavItem>
                            <MobileNavItem icon={<MapPin size={20} />} href="#contact" onClick={() => setIsMenuOpen(false)} delay="150ms">
                                {currentT.nav.contact}
                            </MobileNavItem>
                            <MobileNavItem icon={<CalendarCheck size={20} />} to="/reservas" onClick={() => setIsMenuOpen(false)} delay="200ms">
                                {currentT.nav.reservations}
                            </MobileNavItem>
                        </>
                    ) : (
                        <>
                            <MobileNavItem icon={<Home size={20} />} to="/" onClick={() => setIsMenuOpen(false)} delay="0ms">
                                {currentT.nav.home}
                            </MobileNavItem>
                            <MobileNavItem icon={<UtensilsCrossed size={20} />} to="/carta" onClick={() => setIsMenuOpen(false)} active={location.pathname === '/carta'} delay="50ms">
                                {currentT.nav.menu}
                            </MobileNavItem>
                            <MobileNavItem icon={<CalendarCheck size={20} />} to="/reservas" onClick={() => setIsMenuOpen(false)} active={location.pathname === '/reservas'} delay="100ms">
                                {currentT.nav.reservations}
                            </MobileNavItem>
                        </>
                    )}

                    {/* Language Switcher */}
                    <div className="mt-8 flex items-center gap-4">
                        <span className="text-slate-400 text-sm">Idioma / Language</span>
                        <button
                            onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
                            className="flex items-center gap-2 px-5 py-2 bg-white/10 hover:bg-amber-600 rounded-full text-white font-bold transition-all"
                        >
                            <Globe size={18} />
                            {lang.toUpperCase()}
                        </button>
                    </div>
                </nav>
            </div>
        </>
    );
};

const MobileNavItem = ({ children, icon, href, to, onClick, active, delay = '0ms' }) => {
    const baseClass = `w-full max-w-xs flex items-center gap-4 px-6 py-4 rounded-2xl text-lg font-semibold transition-all duration-300 ${active ? 'bg-amber-600 text-white' : 'text-white/90 hover:bg-white/10 hover:text-amber-400'}`;

    if (to) {
        return (
            <Link to={to} onClick={onClick} className={baseClass} style={{ transitionDelay: delay }}>
                <span className="text-amber-500">{icon}</span>
                {children}
            </Link>
        );
    }

    return (
        <a href={href} onClick={onClick} className={baseClass} style={{ transitionDelay: delay }}>
            <span className="text-amber-500">{icon}</span>
            {children}
        </a>
    );
};

export default Header;
