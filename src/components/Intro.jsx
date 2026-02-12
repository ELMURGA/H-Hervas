import logoWebp from '../assets/logo.webp';

const Intro = ({ lang }) => {
    return (
        <section className="py-20 bg-white border-b border-slate-100">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto text-center">
                    {/* Logo */}
                    <div className="mb-8">
                        <img
                            src={logoWebp}
                            alt="Hermanos Hervás"
                            className="w-28 h-28 mx-auto rounded-2xl shadow-lg object-contain"
                        />
                    </div>

                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-slate-800 mb-2">
                        Restaurante Hermanos Hervás
                    </h2>
                    <p className="text-amber-600 font-bold text-xl md:text-2xl font-serif mb-8">
                        "La Pachanga"
                    </p>

                    <div className="w-24 h-1 bg-amber-600 mx-auto rounded-full mb-8"></div>

                    <p className="text-slate-600 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
                        {lang === 'es'
                            ? 'En Los Palacios y Villafranca encontrarás un lugar donde la cocina tradicional se une con toques innovadores, siempre respetando la esencia de nuestras raíces.'
                            : 'In Los Palacios y Villafranca you will find a place where traditional cuisine meets innovative touches, always respecting the essence of our roots.'}
                    </p>
                    <p className="text-slate-600 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto mt-4">
                        {lang === 'es'
                            ? 'Trabajamos con la mejor calidad, para que cada plato sea una experiencia única que sabe a tradición… con un guiño al presente.'
                            : 'We work with the best quality, so that every dish is a unique experience that tastes of tradition... with a nod to the present.'}
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Intro;
