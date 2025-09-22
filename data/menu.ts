export interface Category {
  id: string;
  name: string;
  order: number;
}

export interface ProductSize {
  id: string;
  name: string;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  categoryId: string;
  sizes: ProductSize[];
  available: boolean;
  featured?: boolean;
}

export const categories: Category[] = [
  { id: 'entradas', name: 'Entradas', order: 1 },
  { id: 'ensaladas', name: 'Ensaladas', order: 2 },
  { id: 'emparedados', name: 'Emparedados', order: 3 },
  { id: 'pizzas', name: 'Pizzas', order: 4 },
  { id: 'pizza-bianca', name: 'Pizza Bianca', order: 5 },
  { id: 'pastas', name: 'Pastas', order: 6 },
  { id: 'lasanas', name: 'Lasañas', order: 7 },
  { id: 'especial', name: 'Menú Especial', order: 8 },
];

export const products: Product[] = [
  // Entradas
  {
    id: 'pan-ajo',
    name: 'Pan de Ajo',
    description: 'Pan fresco con mantequilla de ajo y hierbas aromáticas',
    image: 'https://images.pexels.com/photos/2096719/pexels-photo-2096719.jpeg',
    categoryId: 'entradas',
    sizes: [
      { id: 'reg', name: 'Regular', price: 4.50 },
    ],
    available: true,
  },
  {
    id: 'alitas-bbq',
    name: 'Alitas BBQ',
    description: 'Alitas de pollo glaseadas con salsa BBQ casera',
    image: 'https://images.pexels.com/photos/4518844/pexels-photo-4518844.jpeg',
    categoryId: 'entradas',
    sizes: [
      { id: 'reg', name: '6 piezas', price: 8.50 },
      { id: 'fam', name: '12 piezas', price: 15.00 },
    ],
    available: true,
  },

  // Ensaladas
  {
    id: 'ensalada-caesar',
    name: 'Ensalada Caesar',
    description: 'Lechuga romana, crutones, parmesano y aderezo Caesar',
    image: 'https://images.pexels.com/photos/2097090/pexels-photo-2097090.jpeg',
    categoryId: 'ensaladas',
    sizes: [
      { id: 'reg', name: 'Regular', price: 9.50 },
    ],
    available: true,
  },
  {
    id: 'ensalada-mixta',
    name: 'Ensalada Mixta',
    description: 'Lechugas variadas, tomate, cebolla, pepino y vinagreta',
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg',
    categoryId: 'ensaladas',
    sizes: [
      { id: 'reg', name: 'Regular', price: 7.50 },
    ],
    available: true,
  },

  // Pizzas
  {
    id: 'pizza-margherita',
    name: 'Pizza Margherita',
    description: 'Salsa de tomate, mozzarella fresca, albahaca y aceite de oliva',
    image: 'https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg',
    categoryId: 'pizzas',
    sizes: [
      { id: 'one', name: 'Personal', price: 12.50 },
      { id: 'reg', name: 'Regular', price: 16.50 },
      { id: 'fam', name: 'Familiar', price: 22.50 },
    ],
    available: true,
    featured: true,
  },
  {
    id: 'pizza-pepperoni',
    name: 'Pizza Pepperoni',
    description: 'Salsa de tomate, mozzarella y generoso pepperoni',
    image: 'https://images.pexels.com/photos/708587/pexels-photo-708587.jpeg',
    categoryId: 'pizzas',
    sizes: [
      { id: 'one', name: 'Personal', price: 14.50 },
      { id: 'reg', name: 'Regular', price: 18.50 },
      { id: 'fam', name: 'Familiar', price: 24.50 },
    ],
    available: true,
    featured: true,
  },
  {
    id: 'pizza-hawaiana',
    name: 'Pizza Hawaiana',
    description: 'Salsa de tomate, mozzarella, jamón y piña tropical',
    image: 'https://images.pexels.com/photos/365459/pexels-photo-365459.jpeg',
    categoryId: 'pizzas',
    sizes: [
      { id: 'one', name: 'Personal', price: 13.50 },
      { id: 'reg', name: 'Regular', price: 17.50 },
      { id: 'fam', name: 'Familiar', price: 23.50 },
    ],
    available: true,
  },

  // Pastas
  {
    id: 'pasta-alfredo',
    name: 'Pasta Alfredo',
    description: 'Fettuccine en cremosa salsa Alfredo con parmesano',
    image: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg',
    categoryId: 'pastas',
    sizes: [
      { id: 'reg', name: 'Regular', price: 12.00 },
    ],
    available: true,
  },
  {
    id: 'pasta-carbonara',
    name: 'Pasta Carbonara',
    description: 'Spaghetti con panceta, huevo, parmesano y pimienta negra',
    image: 'https://images.pexels.com/photos/4518844/pexels-photo-4518844.jpeg',
    categoryId: 'pastas',
    sizes: [
      { id: 'reg', name: 'Regular', price: 13.50 },
    ],
    available: true,
  },

  // Emparedados
  {
    id: 'club-sandwich',
    name: 'Club Sandwich',
    description: 'Triple piso con pollo, tocino, lechuga, tomate y mayo',
    image: 'https://images.pexels.com/photos/1639565/pexels-photo-1639565.jpeg',
    categoryId: 'emparedados',
    sizes: [
      { id: 'reg', name: 'Regular', price: 9.50 },
    ],
    available: true,
  },
];