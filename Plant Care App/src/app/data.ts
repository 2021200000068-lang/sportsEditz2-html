import { Product, Review } from '@/app/types';

export const products: Product[] = [
  {
    id: '1',
    name: 'FC Barcelona Home Jersey 2023/24',
    slug: 'barcelona-home-jersey-2024',
    description: 'Official FC Barcelona home kit featuring the iconic Blaugrana colors. Made with breathable fabric for maximum comfort.',
    price: 1899,
    oldPrice: 2499,
    discount: 24,
    image: 'https://images.unsplash.com/photo-1522778526097-ce0a22ceb253?w=800',
    images: [
      'https://images.unsplash.com/photo-1522778526097-ce0a22ceb253?w=800',
      'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800',
      'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=800',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800'
    ],
    category: 'jerseys',
    club: 'Barcelona',
    type: 'Home Kit',
    season: '2024',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Blue', 'Red'],
    rating: 4.5,
    reviews: 125,
    inStock: true,
    stockCount: 15,
    badge: 'sale',
    customizable: true
  },
  {
    id: '2',
    name: 'Real Madrid Away Jersey 2023/24',
    slug: 'real-madrid-away-jersey-2024',
    description: 'Real Madrid away jersey in stunning black design. Premium quality with official club badge.',
    price: 1999,
    image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800',
    images: [
      'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800',
      'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800',
      'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=800',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800'
    ],
    category: 'jerseys',
    club: 'Real Madrid',
    type: 'Away Kit',
    season: '2024',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'White'],
    rating: 4.8,
    reviews: 98,
    inStock: true,
    badge: 'new',
    customizable: true
  },
  {
    id: '3',
    name: 'PSG Home Jersey 2023/24',
    slug: 'psg-home-jersey-2024',
    description: 'Paris Saint-Germain home jersey featuring the classic navy blue with red stripe.',
    price: 2199,
    oldPrice: 2699,
    discount: 19,
    image: 'https://images.unsplash.com/photo-1628974538096-0ac4c7ca6032?w=800',
    images: [
      'https://images.unsplash.com/photo-1628974538096-0ac4c7ca6032?w=800',
      'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800',
      'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=800',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800'
    ],
    category: 'jerseys',
    club: 'PSG',
    type: 'Home Kit',
    season: '2024',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Navy', 'Red'],
    rating: 4.6,
    reviews: 87,
    inStock: true,
    badge: 'sale',
    customizable: true
  },
  {
    id: '4',
    name: 'Manchester United Home Jersey 2023/24',
    slug: 'manchester-united-home-jersey-2024',
    description: 'Iconic Manchester United red jersey with club crest. Lightweight and comfortable.',
    price: 1999,
    image: 'https://images.unsplash.com/photo-1511556820780-d912e42b4980?w=800',
    images: [
      'https://images.unsplash.com/photo-1511556820780-d912e42b4980?w=800',
      'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800',
      'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=800',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800'
    ],
    category: 'jerseys',
    club: 'Manchester United',
    type: 'Home Kit',
    season: '2024',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Red', 'White'],
    rating: 4.7,
    reviews: 142,
    inStock: true,
    customizable: true
  },
  {
    id: '5',
    name: 'Argentina Home Jersey 2023/24',
    slug: 'argentina-home-jersey-2024',
    description: 'Celebrate World Cup glory with the Argentina national team jersey.',
    price: 2299,
    oldPrice: 2899,
    discount: 21,
    image: 'https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=800',
    images: [
      'https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=800',
      'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800',
      'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=800',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800'
    ],
    category: 'jerseys',
    country: 'Argentina',
    type: 'Home Kit',
    season: '2024',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Blue', 'White'],
    rating: 5.0,
    reviews: 234,
    inStock: true,
    badge: 'sale',
    customizable: true
  },
  {
    id: '6',
    name: 'Brazil Away Jersey 2023/24',
    slug: 'brazil-away-jersey-2024',
    description: 'Brazil national team away jersey in stunning blue design.',
    price: 2199,
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800',
    images: [
      'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800',
      'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800',
      'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=800',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800'
    ],
    category: 'jerseys',
    country: 'Brazil',
    type: 'Away Kit',
    season: '2024',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Blue', 'Green'],
    rating: 4.8,
    reviews: 156,
    inStock: true,
    customizable: true
  },
  {
    id: '7',
    name: 'Professional Match Football',
    slug: 'professional-match-football',
    description: 'Official size 5 match ball with superior durability and performance.',
    price: 1499,
    oldPrice: 1999,
    discount: 25,
    image: 'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=800',
    images: [
      'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=800',
      'https://images.unsplash.com/photo-1614632537239-d3cfec5d3370?w=800'
    ],
    category: 'footballs',
    sizes: ['Size 5'],
    colors: ['White', 'Blue'],
    rating: 4.6,
    reviews: 78,
    inStock: true,
    badge: 'sale'
  },
  {
    id: '8',
    name: 'Nike Mercurial Football Shoes',
    slug: 'nike-mercurial-shoes',
    description: 'Professional football boots for speed and agility.',
    price: 3499,
    oldPrice: 4299,
    discount: 19,
    image: 'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=800',
    images: [
      'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=800',
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800'
    ],
    category: 'shoes',
    sizes: ['7', '8', '9', '10', '11'],
    colors: ['Black', 'Orange'],
    rating: 4.9,
    reviews: 189,
    inStock: true,
    badge: 'sale'
  },
  {
    id: '9',
    name: 'Training Pants',
    slug: 'training-pants',
    description: 'Comfortable training pants for practice sessions.',
    price: 899,
    image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=800',
    images: ['https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=800'],
    category: 'accessories',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'Blue'],
    rating: 4.3,
    reviews: 56,
    inStock: true
  },
  {
    id: '10',
    name: 'Captain Armband',
    slug: 'captain-armband',
    description: 'Official captain armband with elastic strap.',
    price: 199,
    image: 'https://images.unsplash.com/photo-1556056504-5c7696c4c28d?w=800',
    images: ['https://images.unsplash.com/photo-1556056504-5c7696c4c28d?w=800'],
    category: 'accessories',
    sizes: ['One Size'],
    colors: ['Red', 'Blue', 'Yellow'],
    rating: 4.5,
    reviews: 34,
    inStock: true
  },
  {
    id: '11',
    name: 'Barcelona Retro Jersey 1999',
    slug: 'barcelona-retro-jersey-1999',
    description: 'Classic Barcelona jersey from the legendary 1999 season.',
    price: 2499,
    image: 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=800',
    images: [
      'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=800',
      'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800'
    ],
    category: 'jerseys',
    club: 'Barcelona',
    type: 'Retro',
    season: '1999',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Blue', 'Red'],
    rating: 4.7,
    reviews: 67,
    inStock: true,
    customizable: false
  },
  {
    id: '12',
    name: 'Football Shin Guards',
    slug: 'shin-guards',
    description: 'Protective shin guards with ankle support.',
    price: 599,
    image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800',
    images: ['https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800'],
    category: 'accessories',
    sizes: ['S', 'M', 'L'],
    colors: ['Black', 'White'],
    rating: 4.4,
    reviews: 89,
    inStock: true
  }
];

export const reviews: Review[] = [
  {
    id: '1',
    productId: '1',
    userId: '1',
    userName: 'Rakib Ahmed',
    rating: 5,
    comment: 'Amazing quality! Perfect fit and fast delivery.',
    date: '2024-01-15'
  },
  {
    id: '2',
    productId: '1',
    userId: '2',
    userName: 'Sakib Hasan',
    rating: 4,
    comment: 'Great jersey but slightly expensive.',
    date: '2024-01-10'
  },
  {
    id: '3',
    productId: '5',
    userId: '3',
    userName: 'Fahim Rahman',
    rating: 5,
    comment: 'World Cup champions jersey! Love it!',
    date: '2024-01-12'
  }
];

export const categories = [
  { id: 'club-jerseys', name: 'Club Jerseys', image: 'https://images.unsplash.com/photo-1522778526097-ce0a22ceb253?w=400' },
  { id: 'national-teams', name: 'National Teams', image: 'https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=400' },
  { id: 'retro-jerseys', name: 'Retro Jerseys', image: 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=400' },
  { id: 'custom-jerseys', name: 'Custom Jerseys', image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400' },
  { id: 'match-balls', name: 'Match Balls', image: 'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=400' },
  { id: 'football-shoes', name: 'Football Shoes', image: 'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=400' },
  { id: 'training-gear', name: 'Training Gear', image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=400' },
  { id: 'accessories', name: 'Accessories', image: 'https://images.unsplash.com/photo-1556056504-5c7696c4c28d?w=400' }
];

export const teams = [
  { id: 'barcelona', name: 'Barcelona', logo: 'https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg' },
  { id: 'real-madrid', name: 'Real Madrid', logo: 'https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg' },
  { id: 'psg', name: 'PSG', logo: 'https://upload.wikimedia.org/wikipedia/en/a/a7/Paris_Saint-Germain_F.C..svg' },
  { id: 'manchester-united', name: 'Man United', logo: 'https://upload.wikimedia.org/wikipedia/en/7/7a/Manchester_United_FC_crest.svg' },
  { id: 'argentina', name: 'Argentina', logo: 'https://upload.wikimedia.org/wikipedia/en/c/c1/Argentina_national_football_team_logo.svg' },
  { id: 'brazil', name: 'Brazil', logo: 'https://upload.wikimedia.org/wikipedia/en/2/2f/Brazil_national_football_team_logo.svg' }
];
