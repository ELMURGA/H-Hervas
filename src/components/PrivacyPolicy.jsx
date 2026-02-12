import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const PrivacyPolicy = ({ currentT }) => {
    return (
        <div className="min-h-screen bg-slate-50">
            {/* Header */}
            <div className="bg-slate-900 text-white py-16 pt-24">
                <div className="container mx-auto px-4">
                    <Link to="/" className="inline-flex items-center gap-2 text-amber-500 hover:text-amber-400 mb-6 transition-colors">
                        <ArrowLeft size={20} />
                        <span>{currentT?.menu?.back || 'Volver a Inicio'}</span>
                    </Link>
                    <h1 className="text-4xl md:text-5xl font-serif font-bold">Política de Privacidad</h1>
                </div>
            </div>

            {/* Content */}
            <div className="container mx-auto px-4 py-12 max-w-4xl">
                <div className="prose prose-slate max-w-none space-y-8">
                    <section>
                        <h2 className="text-2xl font-serif font-bold text-slate-800 mb-4">1. Responsable del tratamiento</h2>
                        <ul className="list-disc pl-6 text-slate-600 space-y-2">
                            <li><strong>Responsable:</strong> Hermanos Hervás</li>
                            <li><strong>Domicilio:</strong> Av. de Sevilla, 62, 41720 Los Palacios y Villafranca, Sevilla</li>
                            <li><strong>Teléfono:</strong> +34 955 81 22 21</li>
                            <li><strong>Sitio web:</strong> <a href="https://hermanoshervas.es" className="text-amber-600 hover:text-amber-700" target="_blank" rel="noopener noreferrer">https://hermanoshervas.es</a></li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif font-bold text-slate-800 mb-4">2. Finalidad del tratamiento de datos</h2>
                        <p className="text-slate-600 leading-relaxed">
                            En Hermanos Hervás tratamos la información que nos facilitan las personas interesadas con el fin de:
                        </p>
                        <ul className="list-disc pl-6 text-slate-600 space-y-2 mt-4">
                            <li>Gestionar las consultas y solicitudes realizadas a través de nuestro sitio web.</li>
                            <li>Enviar información comercial y promociones relacionadas con nuestros servicios de restauración, previo consentimiento.</li>
                            <li>Gestionar reservas y pedidos realizados.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif font-bold text-slate-800 mb-4">3. Legitimación</h2>
                        <p className="text-slate-600 leading-relaxed">
                            La base legal para el tratamiento de sus datos es el consentimiento del interesado, otorgado al 
                            utilizar nuestros formularios de contacto o al realizar una reserva. Usted tiene derecho a retirar 
                            su consentimiento en cualquier momento.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif font-bold text-slate-800 mb-4">4. Conservación de datos</h2>
                        <p className="text-slate-600 leading-relaxed">
                            Los datos personales proporcionados se conservarán mientras se mantenga la relación comercial o 
                            durante los años necesarios para cumplir con las obligaciones legales. Se suprimirán cuando dejen 
                            de ser necesarios para la finalidad para la cual fueron recogidos.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif font-bold text-slate-800 mb-4">5. Comunicación de datos</h2>
                        <p className="text-slate-600 leading-relaxed">
                            Los datos no se comunicarán a terceros, salvo obligación legal. No se realizan transferencias 
                            internacionales de datos.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif font-bold text-slate-800 mb-4">6. Derechos del interesado</h2>
                        <p className="text-slate-600 leading-relaxed">
                            Usted tiene derecho a:
                        </p>
                        <ul className="list-disc pl-6 text-slate-600 space-y-2 mt-4">
                            <li><strong>Acceso:</strong> Conocer qué datos personales tenemos sobre usted.</li>
                            <li><strong>Rectificación:</strong> Modificar sus datos cuando resulten inexactos.</li>
                            <li><strong>Supresión:</strong> Solicitar la eliminación de sus datos.</li>
                            <li><strong>Oposición:</strong> Solicitar que no se traten sus datos para usos concretos.</li>
                            <li><strong>Portabilidad:</strong> Obtener una copia de sus datos en formato electrónico.</li>
                            <li><strong>Limitación del tratamiento:</strong> Solicitar la limitación del tratamiento en determinadas condiciones.</li>
                        </ul>
                        <p className="text-slate-600 leading-relaxed mt-4">
                            Para ejercer cualquiera de estos derechos, puede contactar con nosotros en la dirección indicada 
                            o llamando al teléfono +34 955 81 22 21.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif font-bold text-slate-800 mb-4">7. Seguridad</h2>
                        <p className="text-slate-600 leading-relaxed">
                            De conformidad con lo dispuesto en las normativas vigentes en protección de datos personales, 
                            el Reglamento (UE) 2016/679 (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD), estamos comprometidos 
                            con el cumplimiento de nuestra obligación de secreto de los datos de carácter personal, adoptando 
                            las medidas técnicas y organizativas necesarias para evitar su alteración, pérdida, tratamiento o 
                            acceso no autorizado.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicy;
