export const MENU_CATEGORIES = [
    { id: 'entrantes', title_es: 'Entrantes', title_en: 'Starters' },
    { id: 'tostas', title_es: 'Tostas', title_en: 'Toasts' },
    { id: 'alinos', title_es: 'Aliños', title_en: 'Dressings & Cold Dishes' },
    { id: 'mariscos', title_es: 'Mariscos', title_en: 'Seafood' },
    { id: 'ensaladas', title_es: 'Ensaladas', title_en: 'Salads' },
    { id: 'fritos', title_es: 'Fritos', title_en: 'Fried Dishes' },
    { id: 'revueltos', title_es: 'Revueltos y Huevos', title_en: 'Scrambled Eggs & Egg Dishes' },
    { id: 'pescados', title_es: 'Pescados', title_en: 'Fish' },
    { id: 'croquetas', title_es: 'Croquetas', title_en: 'Croquettes' },
    { id: 'carnes', title_es: 'Carnes', title_en: 'Meats' },
    { id: 'especialidades', title_es: 'Especialidades', title_en: 'Specialties' },
    { id: 'postres', title_es: 'Postres', title_en: 'Desserts' }
];

export const MENU_ITEMS = [
    // --- ENTRANTES ---
    {
        category: 'entrantes',
        name_es: 'Jamón Ibérico',
        name_en: 'Iberian Ham',
        desc_es: '½ Ración / Ración',
        desc_en: '½ Portion / Full portion',
        price: '10€ / 20€'
    },
    {
        category: 'entrantes',
        name_es: 'Surtido Ibérico',
        name_en: 'Iberian Assortment',
        desc_es: 'Jamón, caña, lomo y queso.',
        desc_en: 'Ham, caña, loin, and cheese.',
        price: '20€'
    },
    {
        category: 'entrantes',
        name_es: 'Queso Viejo',
        name_en: 'Aged Cheese',
        desc_es: '½ Ración / Ración',
        desc_en: '½ Portion / Full portion',
        price: '9€ / 14€'
    },
    {
        category: 'entrantes',
        name_es: 'Tabla Surtida de Quesos',
        name_en: 'Assorted Cheese Board',
        desc_es: 'Selección variada de quesos.',
        desc_en: 'Varied cheese selection.',
        price: '16€'
    },

    // --- TOSTAS ---
    {
        category: 'tostas',
        name_es: 'Tosta de Jamón Ibérico con Salmorejo',
        name_en: 'Iberian Ham Toast with Salmorejo',
        desc_es: '',
        desc_en: '',
        price: '14€'
    },
    {
        category: 'tostas',
        name_es: 'Tosta de Anchoas del Cantábrico',
        name_en: 'Cantabrian Anchovies Toast',
        desc_es: '',
        desc_en: '',
        price: '14€'
    },
    {
        category: 'tostas',
        name_es: 'Tosta de Atún Marinado con Guacamole',
        name_en: 'Marinated Tuna Toast with Guacamole',
        desc_es: '',
        desc_en: '',
        price: '14€'
    },

    // --- ALIÑOS ---
    {
        category: 'alinos',
        name_es: 'Salpicón de Mariscos',
        name_en: 'Seafood Salpicón',
        desc_es: '',
        desc_en: '',
        price: '8€'
    },
    {
        category: 'alinos',
        name_es: 'Pulpo',
        name_en: 'Octopus',
        desc_es: '',
        desc_en: '',
        price: '8€'
    },
    {
        category: 'alinos',
        name_es: 'Ensaladilla de la Casa',
        name_en: 'House Potato Salad',
        desc_es: '',
        desc_en: '',
        price: '8€'
    },
    {
        category: 'alinos',
        name_es: 'Salmorejo',
        name_en: 'Salmorejo',
        desc_es: '',
        desc_en: '',
        price: '5,50€'
    },

    // --- MARISCOS ---
    {
        category: 'mariscos',
        name_es: 'Gambas Blancas',
        name_en: 'White Prawns',
        desc_es: 'Cocidas o a la plancha. ½ Ración / Ración',
        desc_en: 'Boiled or grilled. ½ Portion / Full portion',
        price: '11€ / 20€'
    },
    {
        category: 'mariscos',
        name_es: 'Coquinas',
        name_en: 'Wedge Clams',
        desc_es: 'Al ajillo o a la marinera. ½ Ración / Ración',
        desc_en: 'Garlic or marinara style. ½ Portion / Full portion',
        price: '9€ / 15€'
    },
    {
        category: 'mariscos',
        name_es: 'Langostinos Encebollados',
        name_en: 'Langoustines with Onions',
        desc_es: '',
        desc_en: '',
        price: '13€'
    },
    {
        category: 'mariscos',
        name_es: 'Langostinos al Ajillo',
        name_en: 'Garlic Langoustines',
        desc_es: '',
        desc_en: '',
        price: '13€'
    },

    // --- ENSALADAS ---
    {
        category: 'ensaladas',
        name_es: 'Ensalada Mixta',
        name_en: 'Mixed Salad',
        desc_es: '',
        desc_en: '',
        price: '9€'
    },
    {
        category: 'ensaladas',
        name_es: 'Ensalada César',
        name_en: 'Caesar Salad',
        desc_es: '',
        desc_en: '',
        price: '10€'
    },
    {
        category: 'ensaladas',
        name_es: 'Ensalada de Salmón',
        name_en: 'Salmon Salad',
        desc_es: '',
        desc_en: '',
        price: '13€'
    },
    {
        category: 'ensaladas',
        name_es: 'Ensalada de Pollo',
        name_en: 'Chicken Salad',
        desc_es: '',
        desc_en: '',
        price: '8€'
    },
    {
        category: 'ensaladas',
        name_es: 'Ensalada Templada',
        name_en: 'Warm Salad',
        desc_es: 'Pimientos asados, gambas cristal y huevo.',
        desc_en: 'Roasted peppers, crystal prawns, and egg.',
        price: '12€'
    },
    {
        category: 'ensaladas',
        name_es: 'Tomates Los Palacios con Ventresca de Atún',
        name_en: 'Los Palacios Tomatoes with Tuna Belly',
        desc_es: '',
        desc_en: '',
        price: '10€'
    },

    // --- FRITOS ---
    {
        category: 'fritos',
        name_es: 'Chocos Fritos',
        name_en: 'Fried Cuttlefish',
        desc_es: '½ Ración / Ración',
        desc_en: '½ Portion / Full portion',
        price: '9€ / 14€'
    },
    {
        category: 'fritos',
        name_es: 'Pescados Variados',
        name_en: 'Assorted Fried Fish',
        desc_es: 'Por persona.',
        desc_en: 'Per person.',
        price: '10€'
    },
    {
        category: 'fritos',
        name_es: 'Fritura de la Huerta',
        name_en: 'Garden Fry',
        desc_es: '½ Ración / Ración',
        desc_en: '½ Portion / Full portion',
        price: '8€ / 12€'
    },
    {
        category: 'fritos',
        name_es: 'Pollo Frito',
        name_en: 'Fried Chicken',
        desc_es: '½ Ración / Ración',
        desc_en: '½ Portion / Full portion',
        price: '9€ / 12€'
    },

    // --- REVUELTOS Y HUEVOS ---
    {
        category: 'revueltos',
        name_es: 'Huevos Rotos con Jamón Ibérico',
        name_en: 'Broken Eggs with Iberian Ham',
        desc_es: '',
        desc_en: '',
        price: '12€'
    },
    {
        category: 'revueltos',
        name_es: 'Revuelto Casero',
        name_en: 'Homemade Scramble',
        desc_es: 'Espárragos, champiñones, gambas o jamón.',
        desc_en: 'Asparagus, mushrooms, prawns, or ham.',
        price: '10€'
    },
    {
        category: 'revueltos',
        name_es: 'Revuelto de Bacalao Dorado',
        name_en: 'Golden Cod Scramble',
        desc_es: '',
        desc_en: '',
        price: '12€'
    },
    {
        category: 'revueltos',
        name_es: 'Huevos Fritos con Patatas y Jamón Ibérico',
        name_en: 'Fried Eggs with Potatoes and Iberian Ham',
        desc_es: '',
        desc_en: '',
        price: '12€'
    },

    // --- PESCADOS ---
    {
        category: 'pescados',
        name_es: 'Bacalao Gratinado',
        name_en: 'Gratin Cod',
        desc_es: 'Con frita de tomate.',
        desc_en: 'With fried tomato.',
        price: '16€'
    },
    {
        category: 'pescados',
        name_es: 'Pez Espada a la Plancha',
        name_en: 'Grilled Swordfish',
        desc_es: '',
        desc_en: '',
        price: '14€'
    },
    {
        category: 'pescados',
        name_es: 'Tataki de Atún Rojo',
        name_en: 'Red Tuna Tataki',
        desc_es: '',
        desc_en: '',
        price: '13€'
    },
    {
        category: 'pescados',
        name_es: 'Pata de Pulpo sobre Parmentier',
        name_en: 'Octopus Leg on Parmentier',
        desc_es: '',
        desc_en: '',
        price: '15€'
    },

    // --- CROQUETAS ---
    {
        category: 'croquetas',
        name_es: 'Croquetas de Puchero',
        name_en: 'Stew Croquettes',
        desc_es: '½ Ración / Ración',
        desc_en: '½ Portion / Full portion',
        price: '8€ / 14€'
    },
    {
        category: 'croquetas',
        name_es: 'Croquetas de Gambas al Ajillo',
        name_en: 'Garlic Prawn Croquettes',
        desc_es: '½ Ración / Ración',
        desc_en: '½ Portion / Full portion',
        price: '8€ / 14€'
    },
    {
        category: 'croquetas',
        name_es: 'Croquetas de Caña de Lomo',
        name_en: 'Loin Croquettes',
        desc_es: '½ Ración / Ración',
        desc_en: '½ Portion / Full portion',
        price: '8€ / 14€'
    },
    {
        category: 'croquetas',
        name_es: 'Croquetas Variadas',
        name_en: 'Assorted Croquettes',
        desc_es: '½ Ración / Ración',
        desc_en: '½ Portion / Full portion',
        price: '8€ / 14€'
    },

    // --- CARNES ---
    {
        category: 'carnes',
        name_es: 'Presa Ibérica',
        name_en: 'Iberian Presa',
        desc_es: '',
        desc_en: '',
        price: '18€'
    },
    {
        category: 'carnes',
        name_es: 'Solomillo de Ternera',
        name_en: 'Beef Sirloin',
        desc_es: '',
        desc_en: '',
        price: '22€'
    },
    {
        category: 'carnes',
        name_es: 'Entrecot de Ternera',
        name_en: 'Beef Entrecote',
        desc_es: '',
        desc_en: '',
        price: '26€'
    },
    {
        category: 'carnes',
        name_es: 'Carrillada Ibérica',
        name_en: 'Iberian Pork Cheeks',
        desc_es: '',
        desc_en: '',
        price: '11€'
    },
    {
        category: 'carnes',
        name_es: 'Churrasco de Cerdo',
        name_en: 'Pork Churrasco',
        desc_es: '',
        desc_en: '',
        price: '11€'
    },
    {
        category: 'carnes',
        name_es: 'Solomillo de Cerdo',
        name_en: 'Pork Tenderloin',
        desc_es: 'Con salsa a elegir.',
        desc_en: 'With choice of sauce.',
        price: '12€'
    },
    {
        category: 'carnes',
        name_es: 'Costillar BBQ',
        name_en: 'BBQ Ribs',
        desc_es: 'A baja temperatura.',
        desc_en: 'Low temperature.',
        price: '16€'
    },
    {
        category: 'carnes',
        name_es: 'Parrillada Ibérica',
        name_en: 'Iberian Grill',
        desc_es: 'Para 2 personas.',
        desc_en: 'For 2 people.',
        price: '20€'
    },
    {
        category: 'carnes',
        name_es: 'Pollo Empanado',
        name_en: 'Breaded Chicken',
        desc_es: '',
        desc_en: '',
        price: '10€'
    },
    {
        category: 'carnes',
        name_es: 'Pollo a la Plancha',
        name_en: 'Grilled Chicken',
        desc_es: '',
        desc_en: '',
        price: '9,50€'
    },
    {
        category: 'carnes',
        name_es: 'Pollo en Salsa',
        name_en: 'Chicken in Sauce',
        desc_es: '',
        desc_en: '',
        price: '11€'
    },
    {
        category: 'carnes',
        name_es: 'Hamburguesa Angus',
        name_en: 'Angus Burger',
        desc_es: 'Con salsa bacon.',
        desc_en: 'With bacon sauce.',
        price: '12€'
    },
    {
        category: 'carnes',
        name_es: 'Chuletitas de Cordero Lechal',
        name_en: 'Suckling Lamb Chops',
        desc_es: '',
        desc_en: '',
        price: '18€'
    },

    // --- ESPECIALIDADES ---
    {
        category: 'especialidades',
        name_es: 'Patatas Arrieras',
        name_en: 'Arrieras Potatoes',
        desc_es: '',
        desc_en: '',
        price: '12€'
    },
    {
        category: 'especialidades',
        name_es: 'Patatas Bravas con Espuma de Alioli',
        name_en: 'Bravas Potatoes with Aioli Foam',
        desc_es: '',
        desc_en: '',
        price: '5€'
    },
    {
        category: 'especialidades',
        name_es: 'Berenjenas Rellenas',
        name_en: 'Stuffed Aubergines',
        desc_es: '',
        desc_en: '',
        price: '9,50€'
    },
    {
        category: 'especialidades',
        name_es: 'Nido de Lagartitos con Mojo Picón',
        name_en: 'Lagartitos Nest with Mojo Picón',
        desc_es: '',
        desc_en: '',
        price: '12€'
    },
    {
        category: 'especialidades',
        name_es: 'Gambón en Tempura',
        name_en: 'King Prawn Tempura',
        desc_es: 'Sobre tortillita de calabacín y guacamole.',
        desc_en: 'Over zucchini omelette and guacamole.',
        price: '6,50€'
    },

    // --- POSTRES ---
    {
        category: 'postres',
        name_es: 'Torrija Caramelizada',
        name_en: 'Caramelized Torrija',
        desc_es: '',
        desc_en: '',
        price: '5€'
    },
    {
        category: 'postres',
        name_es: 'Flan',
        name_en: 'Flan',
        desc_es: '',
        desc_en: '',
        price: '5€'
    },
    {
        category: 'postres',
        name_es: 'Tarta de Chocolate Blanco',
        name_en: 'White Chocolate Cake',
        desc_es: '',
        desc_en: '',
        price: '5€'
    },
    {
        category: 'postres',
        name_es: 'Tarta de Queso',
        name_en: 'Cheesecake',
        desc_es: '',
        desc_en: '',
        price: '5€'
    },
    {
        category: 'postres',
        name_es: 'Tarta de Limón',
        name_en: 'Lemon Tart',
        desc_es: '',
        desc_en: '',
        price: '5€'
    },
    {
        category: 'postres',
        name_es: 'Brownie de Chocolate 70%',
        name_en: '70% Chocolate Brownie',
        desc_es: '',
        desc_en: '',
        price: '5,50€'
    },
    {
        category: 'postres',
        name_es: 'Fruta de Temporada',
        name_en: 'Seasonal Fruit',
        desc_es: '',
        desc_en: '',
        price: 'S/M'
    }
];

// Categorías destacadas para la vista previa en la página principal
export const FEATURED_CATEGORIES = ['entrantes', 'carnes', 'pescados', 'postres'];
