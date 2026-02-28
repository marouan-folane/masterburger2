export type Category = 'BURGER' | 'TACOS' | 'SANDWICH' | 'POUTINE' | 'SALADE' | 'PASTA' | 'DESSERT' | 'DRINK';

export interface MenuItem {
  id: string;
  title: string;
  price: number;
  description?: string;
  category: Category;
  image?: string;
  isNew?: boolean;
  isPopular?: boolean;
}

export const menuData: MenuItem[] = [
  // BURGERS
  {
    id: 'b1',
    title: 'Classic',
    price: 28,
    description: 'Viande hachée, Oignon confit, Champignon',
    category: 'BURGER',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'b2',
    title: 'Cheese Burger',
    price: 30,
    description: 'Viande hachée, Oignon confit, Champignon, Cheddar',
    category: 'BURGER',
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'b3',
    title: 'Star Burger',
    price: 33,
    description: 'Viande hachée, Oignon confit, Champignon, Cheddar, Oeuf',
    category: 'BURGER',
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'b4',
    title: 'Fish Burger',
    price: 33,
    description: 'Poisson pané, Sauce tartare',
    category: 'BURGER',
    image: 'https://images.unsplash.com/photo-1549611016-3a70d82b5040?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'b5',
    title: 'Beldi Burger',
    price: 33,
    description: 'Viande hachée, tactouca, Aubergine cheddar',
    category: 'BURGER',
    isNew: true,
    image: 'https://images.unsplash.com/photo-1596662951482-0c4ba74a6df6?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'b6',
    title: 'Chicken Burger',
    price: 32,
    description: 'Poulet pané',
    category: 'BURGER',
    image: 'https://images.unsplash.com/photo-1615557960916-5f4791effe9d?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'b7',
    title: 'Kid Burger',
    price: 26,
    description: 'Viande hachée, Cheddar',
    category: 'BURGER',
    image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'b8',
    title: 'Double Cheese',
    price: 43,
    description: '2 Viande hachée, 2 Cheddar, Champignon, Oignon confit',
    category: 'BURGER',
    image: 'https://images.unsplash.com/photo-1534790566855-4cf7884971e7?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'b9',
    title: 'Smoky BBQ',
    price: 44,
    description: 'Steak V.H, Dinde Fumé, Tomate, Iceberg, Oignon grillé, Cheddar, BBQ & Ketchup sauce',
    category: 'BURGER',
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1586190848861-99c8a3da7581?q=80&w=800&auto=format&fit=crop'
  },

  // SANDWICH
  {
    id: 's1',
    title: 'Chicken Crispy',
    price: 38,
    description: 'Poulet crispy, Cheddar, Oignon, Sauce aux choix',
    category: 'SANDWICH',
    image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 's2',
    title: 'Tictac',
    price: 36,
    description: 'Poulet, Mozzarella, Sauce aux choix, Oignon, Cornichon, Salade',
    category: 'SANDWICH',
    image: 'https://images.unsplash.com/photo-1509722747741-0903d963d989?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 's3',
    title: 'Nuggets Sandwich',
    price: 34,
    description: '4 pièces nuggets, Fromage, Sauce aux choix',
    category: 'SANDWICH',
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 's4',
    title: 'Double Viande',
    price: 44,
    description: '2 pièces Viandes Hachée, Cheddar, Sauce aux choix, Oignon frais',
    category: 'SANDWICH',
    image: 'https://images.unsplash.com/photo-1553909489-cd47e3b4430f?q=80&w=800&auto=format&fit=crop'
  },

  // TACOS
  {
    id: 't1',
    title: 'Mexicain Viande Hachée',
    price: 37,
    category: 'TACOS',
    image: 'https://images.unsplash.com/photo-1613514785940-daed07799d9b?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 't2',
    title: 'West Coast Poulet',
    price: 36,
    category: 'TACOS',
    image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 't3',
    title: 'Nugget Poulet',
    price: 34,
    category: 'TACOS',
    image: 'https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 't4',
    title: 'Chicken Cheddar',
    price: 39,
    category: 'TACOS',
    image: 'https://images.unsplash.com/photo-1552332386-f8dd00d59226?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 't5',
    title: 'Cordon Bleu',
    price: 39,
    category: 'TACOS',
    image: 'https://images.unsplash.com/photo-1624300626419-4da3954e9280?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 't6',
    title: 'Mix',
    price: 45,
    category: 'TACOS',
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1504544750208-dc0358e63f7f?q=80&w=800&auto=format&fit=crop'
  },

  // POUTINE
  {
    id: 'p1',
    title: 'Poutine Classic',
    price: 22,
    description: 'Sauce poutine, Frites, Fromage',
    category: 'POUTINE',
    image: 'https://images.unsplash.com/photo-1586805608485-add336722759?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'p2',
    title: 'Poutine Poulet',
    price: 33,
    category: 'POUTINE',
    image: 'https://images.unsplash.com/photo-1586805608485-add336722759?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'p3',
    title: 'Poutine Viande Hachée',
    price: 34,
    category: 'POUTINE',
    image: 'https://images.unsplash.com/photo-1586805608485-add336722759?q=80&w=800&auto=format&fit=crop'
  },

  // SALADE
  {
    id: 'sal1',
    title: 'Home Salade',
    price: 28,
    description: 'Tomate cerise, Salade, Thon, Pates, Poulet, Carotte, Haricot vert, Brocoli, Riz, Ebly, Lentilles, Maïs, Pois chiche, Pomme de terre, Courgette, Concombre',
    category: 'SALADE',
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800&auto=format&fit=crop'
  },

  // PASTA
  {
    id: 'pas1',
    title: 'Sauce Bolognaise Fromage',
    price: 38,
    description: 'Choix: Spaghitti, Penné, Tagliatelle (+5dh)',
    category: 'PASTA',
    image: 'https://images.unsplash.com/photo-1626844131082-256783844137?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'pas2',
    title: 'Sauce Champignon Poulet',
    price: 36,
    description: 'Choix: Spaghitti, Penné, Tagliatelle (+5dh)',
    category: 'PASTA',
    image: 'https://images.unsplash.com/photo-1608219992759-8d74ed8d76eb?q=80&w=800&auto=format&fit=crop'
  },

  // DESSERT
  {
    id: 'd1',
    title: 'Crème Brûlée',
    price: 15,
    category: 'DESSERT',
    image: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'd2',
    title: 'Tiramisu',
    price: 15,
    category: 'DESSERT',
    image: 'https://images.unsplash.com/photo-1571875257727-256c39da42af?q=80&w=800&auto=format&fit=crop'
  },

  // DRINKS
  {
    id: 'dr1',
    title: 'Soda (Can)',
    price: 6,
    category: 'DRINK',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'dr2',
    title: 'Soda (Bottle)',
    price: 10,
    category: 'DRINK',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'dr3',
    title: 'Water',
    price: 5,
    category: 'DRINK',
    image: 'https://images.unsplash.com/photo-1564419320461-6870880221ad?q=80&w=800&auto=format&fit=crop'
  }
];

export const saladIngredients = [
  "Tomate cerise", "Salade", "Thon", "Pates", "Poulet", 
  "Carotte", "Haricot vert", "Brocoli", "Riz", "Ebly", 
  "Lentilles", "Poivrons", "Maïs", "Pois chiche", 
  "Pomme de terre", "Courgette", "Concombre"
];
