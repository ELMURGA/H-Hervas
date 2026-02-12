import { Phone } from 'lucide-react';
import barImg from '../assets/bar.webp';
import salonImg from '../assets/salon.webp';
import salon2Img from '../assets/salon2.webp';
import terrazaImg from '../assets/terraza.webp';

const venues = [
    {
        title_es: 'Zona de Bar',
        title_en: 'Bar Area',
        image: barImg,
    },
    {
        title_es: 'Salón Principal',
        title_en: 'Main Hall',
        image: salonImg,
    },
    {
        title_es: 'Segundo Salón',
        title_en: 'Second Hall',
        image: salon2Img,
    },
    {
        title_es: 'Terraza',
        title_en: 'Terrace',
        image: terrazaImg,
    },
];

const Celebraciones = ({ lang }) => {
    return (
        <section className="py-20 bg-slate-900 text-white border-t border-slate-800">
            <div className="container mx-auto px-4">
                <div className="max-w-6xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-12">
                        <span className="text-amber-500 text-4xl mb-4 block">✨</span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
                            {lang === 'es'
                                ? 'El lugar perfecto para tus celebraciones'
                                : 'The perfect place for your celebrations'}
                        </h2>
                        <div className="w-24 h-1 bg-amber-600 mx-auto rounded-full mb-6"></div>
                        <p className="text-slate-300 text-lg max-w-3xl mx-auto leading-relaxed">
                            {lang === 'es'
                                ? 'Ponemos a tu disposición dos salones amplios y versátiles para todo tipo de eventos: cumpleaños, bodas, bautizos, comidas de empresa o reuniones familiares. Nuestro equipo cuidará cada detalle para que tú solo disfrutes.'
                                : 'We offer you two spacious and versatile halls for all types of events: birthdays, weddings, baptisms, business dinners or family gatherings. Our team will take care of every detail so you just enjoy.'}
                        </p>
                    </div>

                    {/* Venue Cards */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
                        {venues.map((venue, i) => (
                            <div key={i} className="group relative overflow-hidden rounded-2xl shadow-lg aspect-4/3">
                                <img
                                    src={venue.image}
                                    alt={lang === 'es' ? venue.title_es : venue.title_en}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    loading="lazy"
                                />
                                <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent"></div>
                                <div className="absolute bottom-0 left-0 right-0 p-4">
                                    <h3 className="text-white font-bold text-lg">
                                        {lang === 'es' ? venue.title_es : venue.title_en}
                                    </h3>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* CTA */}
                    <div className="text-center">
                        <p className="text-slate-400 mb-6">
                            {lang === 'es'
                                ? '👉 Pide información sin compromiso y empieza a planear tu celebración.'
                                : '👉 Ask for information with no commitment and start planning your celebration.'}
                        </p>
                        <a
                            href="tel:+34955812221"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-full transition-all shadow-lg hover:scale-105"
                        >
                            <Phone size={20} />
                            {lang === 'es' ? 'Reserva: 955 81 22 21' : 'Book: 955 81 22 21'}
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Celebraciones;
