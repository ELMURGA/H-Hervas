const galleryImages = [
    { src: 'https://hermanoshervas.es/wp-content/uploads/2025/09/14.jpg', alt: 'Plato de cocina andaluza del restaurante Hermanos Hervás' },
    { src: 'https://hermanoshervas.es/wp-content/uploads/2025/09/10.jpg', alt: 'Tapa gourmet elaborada con ingredientes frescos' },
    { src: 'https://hermanoshervas.es/wp-content/uploads/2025/10/20.png', alt: 'Plato tradicional de Los Palacios y Villafranca' },
    { src: 'https://hermanoshervas.es/wp-content/uploads/2025/09/11.jpg', alt: 'Especialidad gastronómica de La Pachanga' },
    { src: 'https://hermanoshervas.es/wp-content/uploads/2025/10/22.png', alt: 'Cocina de autor con raíces andaluzas' },
    { src: 'https://hermanoshervas.es/wp-content/uploads/2025/11/31.jpg', alt: 'Plato de temporada del restaurante' },
    { src: 'https://hermanoshervas.es/wp-content/uploads/2025/10/21.png', alt: 'Receta casera de cocina mediterránea' },
    { src: 'https://hermanoshervas.es/wp-content/uploads/2025/09/12.jpg', alt: 'Gastronomía sevillana en Los Palacios' },
    { src: 'https://hermanoshervas.es/wp-content/uploads/2025/11/29.jpg', alt: 'Presentación de plato del chef' },
    { src: 'https://hermanoshervas.es/wp-content/uploads/2025/11/32.jpg', alt: 'Cocina innovadora con sabor tradicional' },
    { src: 'https://hermanoshervas.es/wp-content/uploads/2025/09/9.jpg', alt: 'Ingredientes de primera calidad' },
    { src: 'https://hermanoshervas.es/wp-content/uploads/2025/11/30.jpg', alt: 'Plato destacado de la carta' },
];

const Gallery = ({ lang }) => {
    return (
        <section className="py-20 bg-slate-50 border-t border-slate-200">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h3 className="text-amber-600 font-bold uppercase tracking-widest text-sm mb-2">
                        {lang === 'es' ? '🔥 Descubre nuestros platos' : '🔥 Discover our dishes'}
                    </h3>
                    <h2 className="text-4xl font-serif font-bold text-slate-800 mb-4">
                        {lang === 'es' ? 'Galería de Imágenes' : 'Image Gallery'}
                    </h2>
                    <div className="w-24 h-1 bg-amber-600 mx-auto rounded-full mb-6"></div>
                    <p className="text-slate-600 max-w-2xl mx-auto">
                        {lang === 'es'
                            ? 'Descubre algunos de nuestros exquisitos platos, elaborados con ingredientes de primera calidad y ese equilibrio perfecto entre la tradición y la innovación que nos caracteriza.'
                            : 'Discover some of our exquisite dishes, made with top quality ingredients and that perfect balance between tradition and innovation that characterizes us.'}
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 max-w-6xl mx-auto">
                    {galleryImages.map((img, i) => (
                        <div key={i} className="group relative overflow-hidden rounded-xl shadow-sm aspect-4/3">
                            <img
                                src={img.src}
                                alt={img.alt}
                                className="w-full h-full object-cover transition-transform duration-500 will-change-transform group-hover:scale-110"
                                loading="lazy"
                                decoding="async"
                                width="400"
                                height="300"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Gallery;
