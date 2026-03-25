export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'european' | 'korean' | 'drinks' | 'desserts';
  tags?: string[];
  isSpicy?: boolean;
  isPopular?: boolean;
  isNew?: boolean;
}

export const MENU_DATA: MenuItem[] = [
  // Korean
  {
    id: 'k1',
    name: 'Бибимбап',
    description: 'Традиционное корейское блюдо: рис, овощи, говядина и яйцо с острым соусом кочудян.',
    price: 550,
    image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?q=80&w=800&auto=format&fit=crop',
    category: 'korean',
    isPopular: true,
    isSpicy: true,
  },
  {
    id: 'k2',
    name: 'Кимчи Тиге',
    description: 'Острый суп с ферментированной капустой кимчи, свининой и тофу.',
    price: 480,
    image: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?q=80&w=800&auto=format&fit=crop',
    category: 'korean',
    isSpicy: true,
  },
  {
    id: 'k3',
    name: 'Пульгоги',
    description: 'Тонко нарезанная говядина, маринованная в соевом соусе и обжаренная на гриле.',
    price: 620,
    image: 'https://images.unsplash.com/photo-1635158174107-29bf38208999?q=80&w=800&auto=format&fit=crop',
    category: 'korean',
    isPopular: true,
  },
  // European
  {
    id: 'e1',
    name: 'Стейк Рибай',
    description: 'Премиальная говядина зернового откорма, подается с соусом из печеного чеснока.',
    price: 1200,
    image: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=800&auto=format&fit=crop',
    category: 'european',
    isPopular: true,
  },
  {
    id: 'e2',
    name: 'Паста Карбонара',
    description: 'Классическая паста с гуанчиале, желтком и сыром пекорино романо.',
    price: 450,
    image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?q=80&w=800&auto=format&fit=crop',
    category: 'european',
  },
  {
    id: 'e3',
    name: 'Салат Цезарь',
    description: 'Романо, куриное филе су-вид, пармезан и фирменный соус.',
    price: 420,
    image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?q=80&w=800&auto=format&fit=crop',
    category: 'european',
  },
  // Desserts
  {
    id: 'd1',
    name: 'Тирамису',
    description: 'Нежный десерт на основе маскарпоне и кофе.',
    price: 350,
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=800&auto=format&fit=crop',
    category: 'desserts',
  },
  {
    id: 'd2',
    name: 'Моти с матчей',
    description: 'Японский рисовый десерт с кремом из зеленого чая.',
    price: 280,
    image: 'https://images.unsplash.com/photo-1582760901252-f31467f3f5d7?q=80&w=800&auto=format&fit=crop',
    category: 'desserts',
    isNew: true,
  },
  // Drinks
  {
    id: 'dr1',
    name: 'Лимонад Юдзу',
    description: 'Освежающий напиток с цитрусом юдзу и мятой.',
    price: 320,
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop',
    category: 'drinks',
    isPopular: true,
  },
];

export const CATEGORIES = [
  { id: 'european', label: 'Европейская' },
  { id: 'korean', label: 'Корейская' },
  { id: 'drinks', label: 'Напитки' },
  { id: 'desserts', label: 'Десерты' },
];
