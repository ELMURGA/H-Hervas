import { MapPin, Phone, Clock, Instagram, Facebook } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';

const Contact = ({ currentT }) => {
    return (
        <section id="contact" className="relative bg-slate-900 text-white py-20">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* Contact Info */}
                    <div>
                        <div className="mb-10">
                            <h3 className="text-amber-500 font-bold uppercase tracking-widest text-sm mb-2">
                                {currentT.location.subtitle}
                            </h3>
                            <h2 className="text-4xl font-serif font-bold">{currentT.location.title}</h2>
                        </div>

                        <div className="space-y-8">
                            <div className="flex items-start gap-4">
                                <div className="bg-white/10 p-3 rounded-lg text-amber-500">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg mb-1">{currentT.location.address}</h4>
                                    <p className="text-slate-300">
                                        Av. de Sevilla, 62<br />
                                        41720 Los Palacios y Villafranca, Sevilla
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-white/10 p-3 rounded-lg text-amber-500">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg mb-1">{currentT.location.phone}</h4>
                                    <p className="text-slate-300 space-y-1">
                                        <a href="tel:+34955812221" className="hover:text-amber-500 transition-colors block">
                                            955 81 22 21 <span className="text-slate-500 text-xs">(Fijo)</span>
                                        </a>
                                        <a href="tel:+34678713515" className="hover:text-amber-500 transition-colors block">
                                            678 713 515 <span className="text-slate-500 text-xs">(Móvil / WhatsApp)</span>
                                        </a>
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-white/10 p-3 rounded-lg text-amber-500">
                                    <Clock size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg mb-1">{currentT.location.hours}</h4>
                                    <div className="text-slate-300 text-sm space-y-1">
                                        {currentT.location.hours_detail.map((h, i) => (
                                            <div key={i} className="flex justify-between gap-6">
                                                <span className={h.time === 'Cerrado' || h.time === 'Closed' ? 'text-red-400 font-semibold' : ''}>
                                                    {h.day}
                                                </span>
                                                <span className={h.time === 'Cerrado' || h.time === 'Closed' ? 'text-red-400 font-semibold' : ''}>
                                                    {h.time}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Socials */}
                        <div className="mt-10 flex gap-4">
                            <a href="https://www.instagram.com/restaurantehermanoshervas" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-linear-to-br hover:from-purple-600 hover:to-pink-500 transition-colors" aria-label="Instagram">
                                <Instagram size={24} />
                            </a>
                            <a href="https://www.facebook.com/p/Bar-Restaurante-La-Pachanga-100057414010968/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 transition-colors" aria-label="Facebook">
                                <Facebook size={24} />
                            </a>
                            <a href="https://wa.me/34678713515?text=Hola%2C%20les%20contacto%20desde%20hermanoshervas.es" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-green-600 transition-colors" aria-label="WhatsApp">
                                <WhatsAppIcon size={24} />
                            </a>
                        </div>
                    </div>

                    {/* Map - Real location: Av. de Sevilla 62, Los Palacios y Villafranca */}
                    <div className="h-80 lg:h-125 bg-slate-800 rounded-2xl overflow-hidden shadow-2xl border-4 border-slate-800/50">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3179.5!2d-5.9216!3d37.1612!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd12d4b16e76e7e7%3A0x8f2c5e4c5b6f8a1a!2sAv.+de+Sevilla%2C+62%2C+41720+Los+Palacios+y+Villafranca%2C+Sevilla!5e0!3m2!1ses!2ses!4v1700000000000!5m2!1ses!2ses"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            title="Map"
                            className="grayscale hover:grayscale-0 transition-all duration-500"
                        ></iframe>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
