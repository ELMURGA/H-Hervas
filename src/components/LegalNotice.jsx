import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const LegalNotice = ({ currentT }) => {
    return (
        <div className="min-h-screen bg-slate-50">
            {/* Header */}
            <div className="bg-slate-900 text-white py-16 pt-24">
                <div className="container mx-auto px-4">
                    <Link to="/" className="inline-flex items-center gap-2 text-amber-500 hover:text-amber-400 mb-6 transition-colors">
                        <ArrowLeft size={20} />
                        <span>{currentT?.menu?.back || 'Volver a Inicio'}</span>
                    </Link>
                    <h1 className="text-4xl md:text-5xl font-serif font-bold">Aviso Legal</h1>
                </div>
            </div>

            {/* Content */}
            <div className="container mx-auto px-4 py-12 max-w-4xl">
                <div className="prose prose-slate max-w-none space-y-8">
                    <section>
                        <h2 className="text-2xl font-serif font-bold text-slate-800 mb-4">1. Datos identificativos</h2>
                        <p className="text-slate-600 leading-relaxed">
                            En cumplimiento con el deber de información recogido en el artículo 10 de la Ley 34/2002, de 11 de julio, 
                            de Servicios de la Sociedad de la Información y del Comercio Electrónico (LSSICE), a continuación se reflejan 
                            los siguientes datos:
                        </p>
                        <ul className="list-disc pl-6 text-slate-600 space-y-2 mt-4">
                            <li><strong>Titular:</strong> Hermanos Hervás</li>
                            <li><strong>Domicilio:</strong> Av. de Sevilla, 62, 41720 Los Palacios y Villafranca, Sevilla</li>
                            <li><strong>Teléfono:</strong> +34 955 81 22 21</li>
                            <li><strong>Sitio web:</strong> <a href="https://hermanoshervas.es" className="text-amber-600 hover:text-amber-700" target="_blank" rel="noopener noreferrer">https://hermanoshervas.es</a></li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif font-bold text-slate-800 mb-4">2. Objeto</h2>
                        <p className="text-slate-600 leading-relaxed">
                            El presente sitio web tiene por objeto facilitar al público en general el conocimiento de las actividades 
                            que esta empresa realiza, así como de los productos y servicios que ofrece. El propietario se reserva el 
                            derecho de modificar, en cualquier momento y sin aviso previo, la presentación y configuración del sitio web.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif font-bold text-slate-800 mb-4">3. Propiedad intelectual e industrial</h2>
                        <p className="text-slate-600 leading-relaxed">
                            Los derechos de propiedad intelectual del contenido de las páginas web, su diseño gráfico y códigos son 
                            titularidad de Hermanos Hervás y, por tanto, queda prohibida su reproducción, distribución, comunicación 
                            pública, transformación o cualquier otra actividad que se pueda realizar con los contenidos de sus páginas 
                            web ni aun citando las fuentes, salvo consentimiento por escrito de Hermanos Hervás.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif font-bold text-slate-800 mb-4">4. Condiciones de uso</h2>
                        <p className="text-slate-600 leading-relaxed">
                            El uso de este sitio web implica la aceptación plena de los términos del presente aviso legal. 
                            Los posibles conflictos relativos a este sitio web se regirán exclusivamente por la legislación 
                            del Estado español, siendo competentes para su resolución los Juzgados y Tribunales de Sevilla.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif font-bold text-slate-800 mb-4">5. Limitación de responsabilidad</h2>
                        <p className="text-slate-600 leading-relaxed">
                            Hermanos Hervás no se hace responsable de los daños y perjuicios de toda naturaleza que pudieran derivarse 
                            de la falta de disponibilidad o continuidad del funcionamiento del sitio web, ni de los contenidos de otros 
                            sitios web a los que se pudiera acceder a través de enlaces externos.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif font-bold text-slate-800 mb-4">6. Legislación aplicable</h2>
                        <p className="text-slate-600 leading-relaxed">
                            Este aviso legal se rige en todos y cada uno de sus extremos por la ley española. Para cualquier 
                            controversia que pudiera surgir en relación con el acceso o uso de este sitio web, las partes se someten 
                            a la jurisdicción de los Juzgados y Tribunales de Sevilla.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default LegalNotice;
