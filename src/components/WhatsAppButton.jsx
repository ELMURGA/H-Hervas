import WhatsAppIcon from './WhatsAppIcon';

const WhatsAppButton = () => {
    return (
        <a
            href="https://wa.me/34678713515?text=Hola%2C%20les%20contacto%20desde%20hermanoshervas.es"
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
            aria-label="Contactar por WhatsApp"
        >
            <WhatsAppIcon size={28} />
        </a>
    );
};

export default WhatsAppButton;
