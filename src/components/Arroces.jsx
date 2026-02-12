const Arroces = ({ lang }) => {
    const images = [
        { src: 'https://hermanoshervas.es/wp-content/uploads/2025/09/iScreen-Shoter-Safari-251001002329.jpg', alt: 'Arroz cortijero' },
        { src: 'https://hermanoshervas.es/wp-content/uploads/2025/10/19.png', alt: 'Paella' },
        { src: 'https://hermanoshervas.es/wp-content/uploads/2025/09/6.jpg', alt: 'Arroz con mariscos' },
        { src: 'https://hermanoshervas.es/wp-content/uploads/2025/10/25.png', alt: 'Arroz caldoso' },
    ];

    return (
        <section className="py-20 bg-white border-t border-slate-100">
            <div className="container mx-auto px-4">
                <div className="max-w-6xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-12">
                        <h3 className="text-amber-600 font-bold uppercase tracking-widest text-sm mb-2">
                            {lang === 'es' ? 'Los Palacios, tierra de arroces' : 'Los Palacios, land of rice'}
                        </h3>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-800 mb-4">
                            {lang === 'es' ? 'Especialistas en Arroces' : 'Rice Specialists'}
                        </h2>
                        <div className="w-24 h-1 bg-amber-600 mx-auto rounded-full mb-6"></div>
                        <p className="text-slate-600 text-lg max-w-3xl mx-auto leading-relaxed">
                            {lang === 'es'
                                ? 'Déjate conquistar por el sabor de nuestra tierra con el inigualable arroz cortijero, la tradicional paella y exquisitos arroces con mariscos. Ven y vive la auténtica esencia de Los Palacios.'
                                : 'Let yourself be conquered by the flavor of our land with the unmatched cortijero rice, traditional paella and exquisite seafood rice dishes. Come and experience the authentic essence of Los Palacios.'}
                        </p>
                    </div>

                    {/* Image Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {images.map((img, i) => (
                            <div key={i} className="group relative overflow-hidden rounded-2xl shadow-md aspect-4/3">
                                <img
                                    src={img.src}
                                    alt={img.alt}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    loading="lazy"
                                />
                                <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Arroces;
