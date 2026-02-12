import { Link } from 'react-router-dom';

const Footer = ({ currentT }) => {
    return (
        <footer className="bg-slate-950 text-slate-400 py-8 border-t border-slate-900">
            <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
                <p>© {new Date().getFullYear()} Hermanos Hervás. {currentT.footer.rights}</p>
                <div className="flex gap-6">
                    <Link to="/aviso-legal" className="hover:text-white transition-colors">Aviso Legal</Link>
                    <Link to="/privacidad" className="hover:text-white transition-colors">Privacidad</Link>
                    <Link to="/cookies" className="hover:text-white transition-colors">Cookies</Link>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
