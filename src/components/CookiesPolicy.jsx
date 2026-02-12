import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const CookiesPolicy = ({ currentT }) => {
    return (
        <div className="min-h-screen bg-slate-50">
            {/* Header */}
            <div className="bg-slate-900 text-white py-16 pt-24">
                <div className="container mx-auto px-4">
                    <Link to="/" className="inline-flex items-center gap-2 text-amber-500 hover:text-amber-400 mb-6 transition-colors">
                        <ArrowLeft size={20} />
                        <span>{currentT?.menu?.back || 'Volver a Inicio'}</span>
                    </Link>
                    <h1 className="text-4xl md:text-5xl font-serif font-bold">Política de Cookies</h1>
                </div>
            </div>

            {/* Content */}
            <div className="container mx-auto px-4 py-12 max-w-4xl">
                <div className="prose prose-slate max-w-none space-y-8">
                    <section>
                        <h2 className="text-2xl font-serif font-bold text-slate-800 mb-4">1. ¿Qué son las cookies?</h2>
                        <p className="text-slate-600 leading-relaxed">
                            Las cookies son pequeños archivos de texto que los sitios web almacenan en su dispositivo 
                            (ordenador, móvil, tablet) cuando los visita. Se utilizan ampliamente para hacer que los sitios 
                            web funcionen de manera más eficiente y para proporcionar información a los propietarios del sitio.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif font-bold text-slate-800 mb-4">2. ¿Qué cookies utilizamos?</h2>
                        <p className="text-slate-600 leading-relaxed mb-4">
                            En nuestro sitio web utilizamos los siguientes tipos de cookies:
                        </p>

                        <div className="overflow-x-auto">
                            <table className="w-full border-collapse border border-slate-300 text-sm">
                                <thead>
                                    <tr className="bg-slate-100">
                                        <th className="border border-slate-300 px-4 py-3 text-left font-bold text-slate-700">Tipo</th>
                                        <th className="border border-slate-300 px-4 py-3 text-left font-bold text-slate-700">Finalidad</th>
                                        <th className="border border-slate-300 px-4 py-3 text-left font-bold text-slate-700">Duración</th>
                                    </tr>
                                </thead>
                                <tbody className="text-slate-600">
                                    <tr>
                                        <td className="border border-slate-300 px-4 py-3">Técnicas</td>
                                        <td className="border border-slate-300 px-4 py-3">Son necesarias para el funcionamiento del sitio web. Permiten al usuario navegar por el sitio.</td>
                                        <td className="border border-slate-300 px-4 py-3">Sesión</td>
                                    </tr>
                                    <tr className="bg-slate-50">
                                        <td className="border border-slate-300 px-4 py-3">De preferencias</td>
                                        <td className="border border-slate-300 px-4 py-3">Permiten recordar información para que el usuario acceda al servicio con determinadas características (idioma, etc.).</td>
                                        <td className="border border-slate-300 px-4 py-3">1 año</td>
                                    </tr>
                                    <tr>
                                        <td className="border border-slate-300 px-4 py-3">Analíticas</td>
                                        <td className="border border-slate-300 px-4 py-3">Permiten el seguimiento y análisis del comportamiento de los usuarios en el sitio web (Google Analytics, etc.).</td>
                                        <td className="border border-slate-300 px-4 py-3">2 años</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif font-bold text-slate-800 mb-4">3. ¿Cómo gestionar las cookies?</h2>
                        <p className="text-slate-600 leading-relaxed">
                            Usted puede permitir, bloquear o eliminar las cookies instaladas en su equipo mediante la configuración 
                            de las opciones del navegador instalado en su dispositivo. A continuación le ofrecemos enlaces en los 
                            que encontrará información sobre cómo gestionar las cookies en cada navegador:
                        </p>
                        <ul className="list-disc pl-6 text-slate-600 space-y-2 mt-4">
                            <li>
                                <a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" className="text-amber-600 hover:text-amber-700">
                                    Google Chrome
                                </a>
                            </li>
                            <li>
                                <a href="https://support.mozilla.org/es/kb/habilitar-y-deshabilitar-cookies-sitios-web-rastrear-preferencias" target="_blank" rel="noopener noreferrer" className="text-amber-600 hover:text-amber-700">
                                    Mozilla Firefox
                                </a>
                            </li>
                            <li>
                                <a href="https://support.apple.com/es-es/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer" className="text-amber-600 hover:text-amber-700">
                                    Safari
                                </a>
                            </li>
                            <li>
                                <a href="https://support.microsoft.com/es-es/microsoft-edge/eliminar-las-cookies-en-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer" className="text-amber-600 hover:text-amber-700">
                                    Microsoft Edge
                                </a>
                            </li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif font-bold text-slate-800 mb-4">4. Cookies de terceros</h2>
                        <p className="text-slate-600 leading-relaxed">
                            Este sitio web puede utilizar servicios de terceros que, por cuenta propia, recopilan información 
                            con fines estadísticos y de uso del sitio por parte del usuario. Entre estos servicios se encuentra 
                            Google Maps, utilizado para mostrar la ubicación de nuestro restaurante. Google puede almacenar 
                            cookies propias conforme a su política de privacidad.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif font-bold text-slate-800 mb-4">5. Aceptación de cookies</h2>
                        <p className="text-slate-600 leading-relaxed">
                            Al navegar y continuar en nuestro sitio web, el usuario está consintiendo el uso de cookies. 
                            Esta política de cookies puede actualizarse, por lo que le recomendamos revisarla periódicamente.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif font-bold text-slate-800 mb-4">6. Actualización</h2>
                        <p className="text-slate-600 leading-relaxed">
                            La presente política de cookies fue actualizada por última vez en febrero de 2026. Nos reservamos 
                            el derecho a modificarla para adaptarla a novedades legislativas o jurisprudenciales.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default CookiesPolicy;
