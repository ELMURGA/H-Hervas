const translations = {
    es: {
        nav: { home: 'Inicio', menu: 'La Carta', reviews: 'Reseñas', contact: 'Contacto', reservations: 'Reservas' },
        hero: {
            welcome: 'Bienvenidos a',
            title: 'Hnos. Hervás',
            subtitle: 'Tradición, sabor y la mejor materia prima en cada plato. Cocina andaluza en Los Palacios y Villafranca.',
            cta: 'Ver La Carta',
            cta2: 'Reservar Mesa'
        },
        menu: {
            title: 'Nuestra Propuesta',
            subtitle: 'Sabores Auténticos',
            download: 'Descargar PDF',
            viewFull: 'Ver Carta Completa',
            fullTitle: 'Nuestra Carta',
            fullSubtitle: 'Carta Completa',
            back: 'Volver a Inicio',
            sauceNote: 'Salsas extra: 1,00€'
        },
        reviews: {
            title: 'Lo que dicen de nosotros',
            subtitle: 'Opiniones Reales'
        },
        location: {
            title: 'Dónde Estamos',
            subtitle: 'Visítanos',
            address: 'Dirección',
            phone: 'Teléfono',
            hours: 'Horario',
            hours_detail: [
                { day: 'Lunes', time: 'Cerrado' },
                { day: 'Martes', time: '07:00 – 00:00' },
                { day: 'Miércoles', time: '07:00 – 00:00' },
                { day: 'Jueves', time: '07:00 – 00:00' },
                { day: 'Viernes', time: '07:00 – 00:00' },
                { day: 'Sábado', time: '07:00 – 00:00' },
                { day: 'Domingo', time: '07:00 – 17:00' }
            ]
        },
        reservations: {
            title: 'Reservar Mesa',
            subtitle: 'Elige fecha, hora y comensales. El sistema te asignará la mejor mesa disponible automáticamente.',
            backHome: 'Volver a Inicio',
            form: {
                date: 'Fecha',
                time: 'Hora',
                guests: 'Comensales',
                moreGuests: '¿Cuántas personas? (más de 10)',
                name: 'Nombre',
                namePlaceholder: 'Tu nombre completo',
                phone: 'Teléfono',
                phonePlaceholder: '600 000 000',
                email: 'Email (opcional)',
                emailPlaceholder: 'tu@email.com',
                notes: 'Notas (opcional)',
                notesPlaceholder: 'Alergias, celebración especial, silla de bebé...',
                submit: 'Confirmar Reserva',
                loading: 'Procesando...',
                disclaimer: 'La reserva se confirma automáticamente si hay disponibilidad. Recibirás confirmación por email.'
            },
            errors: {
                name: 'Introduce tu nombre',
                phone: 'Introduce tu teléfono',
                date: 'Selecciona una fecha',
                time: 'Selecciona una hora',
                guests: 'Selecciona el número de comensales',
                monday: 'Los lunes estamos cerrados',
                noAvailability: 'No hay disponibilidad para esa fecha y hora',
                noAvailabilityHint: 'Prueba con otro horario o fecha. También puedes llamar al 955 81 22 21.',
                generic: 'Ha ocurrido un error. Inténtalo de nuevo o llama al 955 81 22 21.'
            },
            success: {
                title: '¡Reserva confirmada!',
                table: 'Mesa asignada',
                message: 'Tu mesa ha sido reservada. Si proporcionaste tu email, recibirás un correo de confirmación.',
                backHome: 'Volver al Inicio',
                newReservation: 'Nueva Reserva'
            },
            info: {
                hours: { title: 'Horario de comidas', detail: 'Almuerzo: 13:00-16:00 · Cena: 20:30-23:30' },
                groups: { title: 'Grupos y eventos', detail: 'Salones privados para celebraciones hasta 80 personas' },
                tables: { title: 'Asignación automática', detail: 'El sistema te asigna la mejor mesa según el número de comensales' }
            }
        },
        footer: {
            rights: 'Todos los derechos reservados.'
        }
    },
    en: {
        nav: { home: 'Home', menu: 'Menu', reviews: 'Reviews', contact: 'Contact', reservations: 'Reservations' },
        hero: {
            welcome: 'Welcome to',
            title: 'Hnos. Hervás',
            subtitle: 'Tradition, flavor, and the best ingredients in every dish. Andalusian cuisine in Los Palacios y Villafranca.',
            cta: 'View Menu',
            cta2: 'Book a Table'
        },
        menu: {
            title: 'Our Menu',
            subtitle: 'Authentic Flavors',
            download: 'Download PDF',
            viewFull: 'View Full Menu',
            fullTitle: 'Our Menu',
            fullSubtitle: 'Full Menu',
            back: 'Back to Home',
            sauceNote: 'Extra sauces: 1.00€'
        },
        reviews: {
            title: 'What people say',
            subtitle: 'Real Reviews'
        },
        location: {
            title: 'Location',
            subtitle: 'Visit Us',
            address: 'Address',
            phone: 'Phone',
            hours: 'Opening Hours',
            hours_detail: [
                { day: 'Monday', time: 'Closed' },
                { day: 'Tuesday', time: '07:00 – 00:00' },
                { day: 'Wednesday', time: '07:00 – 00:00' },
                { day: 'Thursday', time: '07:00 – 00:00' },
                { day: 'Friday', time: '07:00 – 00:00' },
                { day: 'Saturday', time: '07:00 – 00:00' },
                { day: 'Sunday', time: '07:00 – 17:00' }
            ]
        },
        reservations: {
            title: 'Book a Table',
            subtitle: 'Choose date, time and guests. The system will automatically assign the best available table.',
            backHome: 'Back to Home',
            form: {
                date: 'Date',
                time: 'Time',
                guests: 'Guests',
                moreGuests: 'How many people? (more than 10)',
                name: 'Name',
                namePlaceholder: 'Your full name',
                phone: 'Phone',
                phonePlaceholder: '600 000 000',
                email: 'Email (optional)',
                emailPlaceholder: 'your@email.com',
                notes: 'Notes (optional)',
                notesPlaceholder: 'Allergies, special celebration, baby chair...',
                submit: 'Confirm Reservation',
                loading: 'Processing...',
                disclaimer: 'The reservation is automatically confirmed if there is availability. You will receive confirmation by email.'
            },
            errors: {
                name: 'Enter your name',
                phone: 'Enter your phone number',
                date: 'Select a date',
                time: 'Select a time',
                guests: 'Select number of guests',
                monday: 'We are closed on Mondays',
                noAvailability: 'No availability for that date and time',
                noAvailabilityHint: 'Try another time or date. You can also call 955 81 22 21.',
                generic: 'An error occurred. Try again or call 955 81 22 21.'
            },
            success: {
                title: 'Reservation confirmed!',
                table: 'Assigned table',
                message: 'Your table has been reserved. If you provided your email, you will receive a confirmation email.',
                backHome: 'Back to Home',
                newReservation: 'New Reservation'
            },
            info: {
                hours: { title: 'Meal times', detail: 'Lunch: 13:00-16:00 · Dinner: 20:30-23:30' },
                groups: { title: 'Groups & events', detail: 'Private halls for celebrations up to 80 guests' },
                tables: { title: 'Automatic assignment', detail: 'The system assigns the best table based on the number of guests' }
            }
        },
        footer: {
            rights: 'All rights reserved.'
        }
    }
};

export default translations;
