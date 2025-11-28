// In-memory database for demo purposes
// Replace with actual MongoDB/database connection in production

import bcrypt from 'bcryptjs';

// Hash passwords for demo users
const adminPasswordHash = bcrypt.hashSync('123456', 10);
const userPasswordHash = bcrypt.hashSync('123456', 10);

const users = [
  {
    _id: 'admin-001',
    name: 'Admin User',
    email: 'admin@test.com',
    phone: '1234567890',
    password: adminPasswordHash,
    role: 'admin',
    createdAt: new Date()
  },
  {
    _id: 'user-001',
    name: 'Regular User',
    email: 'user@test.com',
    phone: '0987654321',
    password: userPasswordHash,
    role: 'user',
    createdAt: new Date()
  }
];

const products = [
  {
    _id: 'prod-001',
    name: 'iPhone 15 Pro Max',
    description: 'Latest Apple iPhone 15 Pro Max with A17 Pro chip, titanium design, 48MP camera system, and USB-C.',
    price: 99999,
    originalPrice: 109999,
    category: 'Electronics',
    stock: 25,
    image: 'https://www.dxomark.com/wp-content/uploads/medias/post-155689/Apple-iPhone-15-Pro-Max_-blue-titanium_featured-image-packshot-review.jpg?auto=compress&cs=tinysrgb&w=500',
    rating: 4.8,
    reviews: [
      {
        id: 'rev-001',
        userId: 'user-001',
        userName: 'Rajesh Kumar',
        rating: 5,
        comment: 'Excellent phone! Camera quality is outstanding and performance is smooth.',
        date: '2024-01-15',
        verified: true
      },
      {
        id: 'rev-002',
        userId: 'user-002',
        userName: 'Priya Sharma',
        rating: 4,
        comment: 'Great value for money. Battery life is impressive.',
        date: '2024-01-10',
        verified: true
      },
      {
        id: 'rev-003',
        userId: 'user-003',
        userName: 'Amit Singh',
        rating: 5,
        comment: 'Best iPhone I have used so far. Highly recommended!',
        date: '2024-01-08',
        verified: false
      }
    ],
    reviewCount: 156,
    featured: true,
    createdAt: new Date()
  },
  {
    _id: 'prod-002',
    name: 'Samsung Galaxy S24 Ultra',
    description: 'Samsung Galaxy S24 Ultra with S Pen, 200MP camera, Snapdragon 8 Gen 3, and AI features.',
    price: 109999,
    category: 'Electronics',
    stock: 18,
    image: 'https://m.media-amazon.com/images/I/71CXhVhpM0L.jpg',
    rating: 4.9,
    reviews: [
      {
        id: 'rev-004',
        userId: 'user-004',
        userName: 'Sneha Patel',
        rating: 5,
        comment: 'Amazing display and S Pen functionality. Perfect for productivity.',
        date: '2024-01-12',
        verified: true
      },
      {
        id: 'rev-005',
        userId: 'user-005',
        userName: 'Vikram Reddy',
        rating: 4,
        comment: 'Good phone but a bit expensive. Camera is excellent though.',
        date: '2024-01-05',
        verified: true
      }
    ],
    reviewCount: 142,
    featured: true,
    createdAt: new Date()
  },
  {
    _id: 'prod-003',
    name: 'MacBook Pro 16" M3',
    description: 'Apple MacBook Pro with M3 Pro chip, 16-inch Liquid Retina XDR display, 18GB RAM, 512GB SSD.',
    price: 209999,
    category: 'Electronics',
    stock: 12,
    image: 'https://m.media-amazon.com/images/I/618d5bS2lUL._UF894,1000_QL80_.jpg',
    rating: 4.8,
    reviews: [
      {
        id: 'rev-006',
        userId: 'user-006',
        userName: 'Arjun Mehta',
        rating: 5,
        comment: 'Incredible performance for video editing and coding. M3 chip is a beast!',
        date: '2024-01-14',
        verified: true
      },
      {
        id: 'rev-007',
        userId: 'user-007',
        userName: 'Kavya Nair',
        rating: 4,
        comment: 'Great laptop but quite heavy. Display quality is superb.',
        date: '2024-01-09',
        verified: false
      }
    ],
    reviewCount: 98,
    featured: true,
    createdAt: new Date()
  },
  {
    _id: 'prod-004',
    name: 'AirPods Pro 2nd Gen',
    description: 'Apple AirPods Pro with H2 chip, adaptive transparency, and personalized spatial audio.',
    price: 20999,
    category: 'Electronics',
    stock: 45,
    image: 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/airpods-pro-2-202409-gallery-1?wid=2824&hei=2400&fmt=jpeg&qlt=90&.v=V3lwSGNUa3E5M1VnNVZBT1RDR3Y2NS9rS3dwK1hySWg2QW9tQ1lqaSsxQXFlellpcE56OWNsOHBzVkJLWjdrYWJGcXNRQnFCV0w3WVRjTExvdm1ic1EvTVdVZ0JiQWtXQjFVOE5MY25KUnVIaWV5SG1KWWRSb1RMSkNqUDJYZHY',
    rating: 4.7,
    reviews: [
      {
        id: 'rev-008',
        userId: 'user-008',
        userName: 'Rohit Gupta',
        rating: 5,
        comment: 'Best earphones I have ever used. Noise cancellation is perfect.',
        date: '2024-01-11',
        verified: true
      },
      {
        id: 'rev-009',
        userId: 'user-009',
        userName: 'Anita Joshi',
        rating: 4,
        comment: 'Good sound quality but a bit pricey.',
        date: '2024-01-06',
        verified: true
      }
    ],
    reviewCount: 234,
    featured: true,
    createdAt: new Date()
  },
  {
    _id: 'prod-005',
    name: 'Samsung Galaxy Buds2 Pro',
    description: 'Samsung Galaxy Buds2 Pro with intelligent ANC, 360 audio, and seamless connectivity.',
    price: 16999,
    category: 'Electronics',
    stock: 67,
    image: 'https://m.media-amazon.com/images/I/61KVX-MbIUL.jpg',
    rating: 4.5,
    reviews: [
      {
        id: 'rev-010',
        userId: 'user-010',
        userName: 'Deepak Agarwal',
        rating: 4,
        comment: 'Good earphones with decent battery life. Comfortable to wear.',
        date: '2024-01-07',
        verified: true
      }
    ],
    reviewCount: 189,
    featured: true,
    createdAt: new Date()
  },
  {
    _id: 'prod-006',
    name: 'Dell XPS 13 Plus',
    description: 'Dell XPS 13 Plus with Intel 12th Gen i7, 16GB RAM, 512GB SSD, and InfinityEdge display.',
    price: 109999,
    category: 'Electronics',
    stock: 15,
    image: 'https://m.media-amazon.com/images/I/811kNtJGJrL.jpg',
    rating: 4.6,
    reviews: [
      {
        id: 'rev-011',
        userId: 'user-011',
        userName: 'Sanjay Kumar',
        rating: 5,
        comment: 'Excellent build quality and performance. Perfect for work.',
        date: '2024-01-13',
        verified: true
      }
    ],
    reviewCount: 87,
    featured: true,
    createdAt: new Date()
  },
  {
    _id: 'prod-007',
    name: 'Sony WH-1000XM5',
    description: 'Sony WH-1000XM5 wireless noise-canceling headphones with 30-hour battery life.',
    price: 29999,
    originalPrice: 34999,
    category: 'Electronics',
    stock: 32,
    image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=500',
    rating: 4.8,
    reviews: [
      {
        id: 'rev-012',
        userId: 'user-012',
        userName: 'Meera Iyer',
        rating: 5,
        comment: 'Outstanding noise cancellation and sound quality. Worth every penny!',
        date: '2024-01-16',
        verified: true
      }
    ],
    reviewCount: 156,
    featured: true,
    createdAt: new Date()
  },
  {
    _id: 'prod-008',
    name: 'iPad Pro 12.9" M2',
    description: 'Apple iPad Pro with M2 chip, 12.9-inch Liquid Retina XDR display, and Apple Pencil support.',
    price: 92999,
    category: 'Electronics',
    stock: 22,
    image: 'https://m.media-amazon.com/images/I/81rxOSprYqL._UF1000,1000_QL80_.jpg',
    rating: 4.7,
    reviews: [
      {
        id: 'rev-013',
        userId: 'user-013',
        userName: 'Kiran Desai',
        rating: 4,
        comment: 'Great tablet for drawing and note-taking. Apple Pencil works flawlessly.',
        date: '2024-01-04',
        verified: true
      }
    ],
    reviewCount: 123,
    featured: true,
    createdAt: new Date()
  },
  {
    _id: 'prod-009',
    name: 'Samsung Galaxy Tab S9 Ultra',
    description: 'Samsung Galaxy Tab S9 Ultra with S Pen, 14.6-inch display, and DeX productivity features.',
    price: 99999,
    category: 'Electronics',
    stock: 18,
    image: 'https://m.media-amazon.com/images/I/61gVQJ5Yy0L._UF1000,1000_QL80_.jpg',
    rating: 4.6,
    reviews: [
      {
        id: 'rev-014',
        userId: 'user-014',
        userName: 'Ravi Chopra',
        rating: 4,
        comment: 'Good Android tablet with excellent display. S Pen is very responsive.',
        date: '2024-01-03',
        verified: false
      }
    ],
    reviewCount: 94,
    createdAt: new Date()
  },
  {
    _id: 'prod-010',
    name: 'Instant Pot Duo 7-in-1',
    description: 'Instant Pot Duo 7-in-1 electric pressure cooker, slow cooker, rice cooker, and more.',
    price: 7999,
    category: 'Home & Garden',
    stock: 45,
    image: 'https://m.media-amazon.com/images/I/61WZ8UkkReL.jpg',
    rating: 4.7,
    reviews: [
      {
        id: 'rev-015',
        userId: 'user-015',
        userName: 'Sunita Rao',
        rating: 5,
        comment: 'Amazing kitchen appliance! Saves so much time. Highly recommended for Indian cooking.',
        date: '2024-01-02',
        verified: true
      }
    ],
    reviewCount: 267,
    featured: true,
    createdAt: new Date()
  },
  {
    _id: 'prod-011',
    name: 'KitchenAid Stand Mixer',
    description: 'KitchenAid Artisan Series 5-Qt stand mixer with 10 speeds and multiple attachments.',
    price: 31999,
    category: 'Home & Garden',
    stock: 25,
    image: 'https://www.kitchenaid.com/is/image/content/dam/global/shot-lists/2012/p120437/additional-p120437-21z.tif?hei=600',
    rating: 4.8,
    reviews: [
      {
        id: 'rev-016',
        userId: 'user-016',
        userName: 'Pooja Malhotra',
        rating: 5,
        comment: 'Perfect for baking! Makes the best cakes and bread. Love it!',
        date: '2024-01-01',
        verified: true
      }
    ],
    reviewCount: 189,
    featured: true,
    createdAt: new Date()
  },
  {
    _id: 'prod-012',
    name: 'Ninja Foodi Air Fryer',
    description: 'Ninja Foodi 8-qt air fryer with pressure cooking, dehydrating, and crisping functions.',
    price: 16999,
    category: 'Home & Garden',
    stock: 38,
    image: 'https://m.media-amazon.com/images/I/51hqXnVSiHL.jpg',
    rating: 4.6,
    reviews: [
      {
        id: 'rev-017',
        userId: 'user-017',
        userName: 'Manoj Tiwari',
        rating: 4,
        comment: 'Good air fryer with multiple functions. Food comes out crispy and delicious.',
        date: '2023-12-30',
        verified: true
      }
    ],
    reviewCount: 145,
    featured: true,
    createdAt: new Date()
  },
  {
    _id: 'prod-013',
    name: 'Stainless Steel Cookware Set',
    description: '12-piece stainless steel cookware set with non-stick coating and heat-resistant handles.',
    price: 12999,
    category: 'Home & Garden',
    stock: 42,
    image: 'https://img.tatacliq.com/images/i20//437Wx649H/MP000000024044349_437Wx649H_202410112050501.jpeg',
    rating: 4.5,
    reviews: [
      {
        id: 'rev-018',
        userId: 'user-018',
        userName: 'Rekha Bansal',
        rating: 4,
        comment: 'Good quality cookware set. Non-stick coating works well.',
        date: '2023-12-28',
        verified: false
      }
    ],
    reviewCount: 98,
    createdAt: new Date()
  },
  {
    _id: 'prod-014',
    name: 'Parker Jotter Ballpoint Pen',
    description: 'Classic Parker Jotter ballpoint pen with stainless steel body and blue ink.',
    price: 999,
    category: 'Stationery',
    stock: 150,
    image: 'https://m.media-amazon.com/images/I/51MzrtUsRsL._UF1000,1000_QL80_.jpg',
    rating: 4.4,
    reviews: [
      {
        id: 'rev-019',
        userId: 'user-019',
        userName: 'Ashok Verma',
        rating: 4,
        comment: 'Classic Parker pen with smooth writing. Good for office use.',
        date: '2023-12-25',
        verified: true
      }
    ],
    reviewCount: 67,
    createdAt: new Date()
  },
  {
    _id: 'prod-015',
    name: 'Moleskine Classic Notebook',
    description: 'Moleskine classic hardcover notebook with dotted pages, elastic closure, and bookmark.',
    price: 1999,
    category: 'Stationery',
    stock: 85,
    image: 'https://5.imimg.com/data5/SELLER/Default/2024/2/393312719/LH/GU/NW/139408613/moleskine-classic-notebook.jpg',
    rating: 4.7,
    reviews: [
      {
        id: 'rev-020',
        userId: 'user-020',
        userName: 'Nisha Agarwal',
        rating: 5,
        comment: 'Excellent notebook quality. Perfect for journaling and note-taking.',
        date: '2023-12-24',
        verified: true
      }
    ],
    reviewCount: 123,
    createdAt: new Date()
  },
  {
    _id: 'prod-016',
    name: 'Staedtler Pencil Set',
    description: 'Staedtler Mars Lumograph drawing pencils set with 12 different hardness grades.',
    price: 1599,
    category: 'Stationery',
    stock: 95,
    image: 'https://m.media-amazon.com/images/I/91ZQiv+EF6L._UF1000,1000_QL80_.jpg',
    rating: 4.6,
    reviews: [
      {
        id: 'rev-021',
        userId: 'user-021',
        userName: 'Suresh Jain',
        rating: 4,
        comment: 'Good pencil set for drawing and sketching. Different hardness levels are useful.',
        date: '2023-12-22',
        verified: false
      }
    ],
    reviewCount: 89,
    createdAt: new Date()
  },
  {
    _id: 'prod-017',
    name: 'Post-it Sticky Notes Pack',
    description: 'Post-it Super Sticky Notes pack with 12 pads in assorted colors, 3x3 inches.',
    price: 1299,
    category: 'Stationery',
    stock: 120,
    image: 'https://m.media-amazon.com/images/I/71YTyOk6lpL.jpg?auto=compress&cs=tinysrgb&w=500',
    rating: 4.3,
    reviews: [
      {
        id: 'rev-022',
        userId: 'user-022',
        userName: 'Geeta Sharma',
        rating: 4,
        comment: 'Handy sticky notes for office work. Good adhesive quality.',
        date: '2023-12-20',
        verified: true
      }
    ],
    reviewCount: 156,
    createdAt: new Date()
  },
  {
    _id: 'prod-018',
    name: 'Kellogg\'s Corn Flakes',
    description: 'Kellogg\'s Corn Flakes breakfast cereal, family size 18 oz box with vitamins and minerals.',
    price: 399,
    category: 'Groceries',
    stock: 200,
    image: 'https://images.kglobalservices.com/www.kelloggs.in/en_in/product/product_2501741/prod_img-5547048_prod_img-940046_in_08901499008343_2202030304_p_1.png?auto=compress&cs=tinysrgb&w=500',
    rating: 4.2,
    reviews: [
      {
        id: 'rev-023',
        userId: 'user-023',
        userName: 'Ramesh Gupta',
        rating: 4,
        comment: 'Good breakfast cereal. Kids love it with milk.',
        date: '2023-12-18',
        verified: true
      }
    ],
    reviewCount: 234,
    createdAt: new Date()
  },
  {
    _id: 'prod-019',
    name: 'Quaker Oats Old Fashioned',
    description: 'Quaker Old Fashioned Oats, 100% whole grain oats, 42 oz container.',
    price: 549,
    category: 'Groceries',
    stock: 180,
    image: 'https://ik.imagekit.io/wlfr/wellness/images/products/234538-1.jpg/tr:w-3840,c-at_max,cm-pad_resize,ar-1210-700,pr-true,f-auto,q-70,l-image,i-Wellness_logo_BDwqbQao9.png,lfo-bottom_right,w-200,h-90,c-at_least,cm-pad_resize,l-end?auto=compress&cs=tinysrgb&w=500',
    rating: 4.5,
    reviews: [
      {
        id: 'rev-024',
        userId: 'user-024',
        userName: 'Lakshmi Pillai',
        rating: 5,
        comment: 'Healthy and nutritious oats. Perfect for breakfast. Good quality.',
        date: '2023-12-15',
        verified: true
      }
    ],
    reviewCount: 189,
    createdAt: new Date()
  },
  {
    _id: 'prod-020',
    name: 'Cheerios Honey Nut',
    description: 'Honey Nut Cheerios breakfast cereal with real honey and natural almond flavor, 19.5 oz.',
    price: 499,
    category: 'Groceries',
    stock: 165,
    image: 'https://m.media-amazon.com/images/I/81nWi4mIr8L._UF1000,1000_QL80_.jpg?auto=compress&cs=tinysrgb&w=500',
    rating: 4.4,
    reviews: [
      {
        id: 'rev-025',
        userId: 'user-025',
        userName: 'Vinod Kumar',
        rating: 4,
        comment: 'Tasty cereal with honey flavor. Good for quick breakfast.',
        date: '2023-12-12',
        verified: false
      }
    ],
    reviewCount: 267,
    createdAt: new Date()
  },
  {
    _id: 'prod-021',
    name: 'Organic Brown Rice',
    description: 'Organic long grain brown rice, 2 lb bag, non-GMO and gluten-free.',
    price: 749,
    category: 'Groceries',
    stock: 145,
    image: 'https://m.media-amazon.com/images/I/81ydsN8clzL.jpg?auto=compress&cs=tinysrgb&w=500',
    rating: 4.3,
    reviews: [
      {
        id: 'rev-026',
        userId: 'user-026',
        userName: 'Shanti Devi',
        rating: 4,
        comment: 'Good quality organic rice. Cooks well and tastes great.',
        date: '2023-12-10',
        verified: true
      }
    ],
    reviewCount: 98,
    createdAt: new Date()
  },
  {
    _id: 'prod-022',
    name: 'Whole Wheat Pasta',
    description: 'Barilla Whole Grain Penne pasta, 16 oz box, made with 100% whole wheat.',
    price: 249,
    category: 'Groceries',
    stock: 220,
    image: 'https://m.media-amazon.com/images/I/71s+J8T11jL.jpg?auto=compress&cs=tinysrgb&w=500',
    rating: 4.1,
    reviews: [
      {
        id: 'rev-027',
        userId: 'user-027',
        userName: 'Mohan Lal',
        rating: 4,
        comment: 'Healthy whole wheat pasta. Good for family meals.',
        date: '2023-12-08',
        verified: true
      }
    ],
    reviewCount: 145,
    createdAt: new Date()
  },
  {
    _id: 'prod-023',
    name: 'iPhone 14 Pro',
    description: 'Apple iPhone 14 Pro with A16 Bionic chip, 48MP camera system, and Dynamic Island.',
    price: 84999,
    category: 'Electronics',
    stock: 28,
    image: 'https://www.switch.sg/cdn/shop/files/iPhone_15_Pro_Natural_Titanium_PDP_Image_Position-1__GBEN_b90dcf3d-3bdc-4e2c-88f7-3e330d4bcbbd.jpg?v=1736410713&width=1445',
    rating: 4.6,
    reviews: [
      {
        id: 'rev-028',
        userId: 'user-028',
        userName: 'Neha Kapoor',
        rating: 5,
        comment: 'Excellent phone with great camera. Dynamic Island is very useful.',
        date: '2023-12-05',
        verified: true
      }
    ],
    reviewCount: 198,
    createdAt: new Date()
  },
  {
    _id: 'prod-024',
    name: 'Samsung Galaxy S23',
    description: 'Samsung Galaxy S23 with Snapdragon 8 Gen 2, 50MP camera, and 8GB RAM.',
    price: 67999,
    category: 'Electronics',
    stock: 35,
    image: 'https://www.mystore.in/s/62ea2c599d1398fa16dbae0a/679c7189ad935db01cf048d4/61j99uufxnl-_sx679_-640x640.jpg',
    rating: 4.5,
    reviews: [
      {
        id: 'rev-029',
        userId: 'user-029',
        userName: 'Ajay Mishra',
        rating: 4,
        comment: 'Good Samsung phone with excellent camera and performance.',
        date: '2023-12-03',
        verified: false
      }
    ],
    reviewCount: 167,
    createdAt: new Date()
  },
  {
    _id: 'prod-025',
    name: 'MacBook Air M2',
    description: 'Apple MacBook Air with M2 chip, 13.6-inch Liquid Retina display, 8GB RAM, 256GB SSD.',
    price: 99999,
    category: 'Electronics',
    stock: 20,
    image: 'https://icentralstore.in/wp-content/uploads/2024/07/mba13-midnight-select-202402.jpg',
    rating: 4.7,
    reviews: [
      {
        id: 'rev-030',
        userId: 'user-030',
        userName: 'Divya Singh',
        rating: 5,
        comment: 'Perfect laptop for students and professionals. M2 chip is very fast.',
        date: '2023-12-01',
        verified: true
      }
    ],
    reviewCount: 134,
    createdAt: new Date()
  },
  {
    _id: 'prod-026',
    name: 'The Alchemist by Paulo Coelho',
    description: 'A magical story about following your dreams. International bestseller translated into 80+ languages.',
    price: 299,
    category: 'Books',
    stock: 150,
    image: 'https://m.media-amazon.com/images/I/51EuelGCH+L._UF1000,1000_QL80_.jpg',
    rating: 4.6,
    reviews: [
      {
        id: 'rev-031',
        userId: 'user-031',
        userName: 'Rahul Sharma',
        rating: 5,
        comment: 'Life-changing book! Must read for everyone.',
        date: '2024-01-20',
        verified: true
      }
    ],
    reviewCount: 245,
    featured: true,
    createdAt: new Date()
  },
  {
    _id: 'prod-027',
    name: 'Rich Dad Poor Dad',
    description: 'Robert Kiyosaki\'s #1 personal finance book that teaches what the rich teach their kids about money.',
    price: 349,
    category: 'Books',
    stock: 120,
    image: 'https://m.media-amazon.com/images/I/81BE7eeKzAL.jpg',
    rating: 4.5,
    reviews: [
      {
        id: 'rev-032',
        userId: 'user-032',
        userName: 'Priya Gupta',
        rating: 4,
        comment: 'Great insights on financial literacy. Highly recommended.',
        date: '2024-01-18',
        verified: true
      }
    ],
    reviewCount: 189,
    featured: true,
    createdAt: new Date()
  },
  {
    _id: 'prod-028',
    name: 'Atomic Habits by James Clear',
    description: 'An easy & proven way to build good habits & break bad ones. Transform your life with tiny changes.',
    price: 399,
    category: 'Books',
    stock: 95,
    image: 'https://m.media-amazon.com/images/I/61M6KzUbf7L._UF1000,1000_QL80_.jpg',
    rating: 4.8,
    reviews: [
      {
        id: 'rev-033',
        userId: 'user-033',
        userName: 'Amit Patel',
        rating: 5,
        comment: 'Excellent book on habit formation. Practical and actionable advice.',
        date: '2024-01-15',
        verified: true
      }
    ],
    reviewCount: 312,
    featured: true,
    createdAt: new Date()
  },
  {
    _id: 'prod-029',
    name: 'Non-Stick Frying Pan Set',
    description: 'Premium non-stick frying pan set with ceramic coating. Set of 3 different sizes (8", 10", 12").',
    price: 2499,
    category: 'Home & Garden',
    stock: 75,
    image: 'https://m.media-amazon.com/images/I/61QjzPvS6HL.jpg',
    rating: 4.4,
    reviews: [
      {
        id: 'rev-034',
        userId: 'user-034',
        userName: 'Sunita Reddy',
        rating: 4,
        comment: 'Good quality pans. Non-stick coating works well. Easy to clean.',
        date: '2024-01-12',
        verified: true
      }
    ],
    reviewCount: 87,
    featured: true,
    createdAt: new Date()
  },
  {
    _id: 'prod-030',
    name: 'Electric Rice Cooker',
    description: 'Automatic electric rice cooker with steamer basket. 1.8L capacity, perfect for families.',
    price: 3999,
    category: 'Home & Garden',
    stock: 60,
    image: 'https://www.bbassets.com/media/uploads/p/l/40332698_1-panasonic-india-warmer-series-22-litre-electric-rice-cooker-with-keep-warm-function-red.jpg',
    rating: 4.3,
    reviews: [
      {
        id: 'rev-035',
        userId: 'user-035',
        userName: 'Rajesh Kumar',
        rating: 4,
        comment: 'Cooks rice perfectly every time. Good value for money.',
        date: '2024-01-10',
        verified: true
      }
    ],
    reviewCount: 156,
    featured: true,
    createdAt: new Date()
  },
  {
    _id: 'prod-031',
    name: 'Stainless Steel Pressure Cooker',
    description: 'Heavy-duty stainless steel pressure cooker. 5L capacity with safety features and whistle.',
    price: 2799,
    category: 'Home & Garden',
    stock: 85,
    image: 'https://5.imimg.com/data5/SELLER/Default/2024/11/464097671/HC/WM/VP/98588321/stainless-steel-pressure-cooker-500x500.jpg',
    rating: 4.6,
    reviews: [
      {
        id: 'rev-036',
        userId: 'user-036',
        userName: 'Meera Joshi',
        rating: 5,
        comment: 'Excellent pressure cooker! Cooks food quickly and evenly.',
        date: '2024-01-08',
        verified: true
      }
    ],
    reviewCount: 203,
    featured: true,
    createdAt: new Date()
  }
];

const carts = [
  // Example cart structure
  // {
  //   _id: 'cart-001',
  //   userId: 'user-001',
  //   items: [
  //     {
  //       _id: 'prod-001',
  //       name: 'MacBook Pro 16"',
  //       price: 2499,
  //       quantity: 1,
  //       image: 'https://example.com/macbook.jpg',
  //       category: 'Electronics'
  //     }
  //   ],
  //   updatedAt: new Date()
  // }
];

const orders = [
  // Example order structure
  // {
  //   _id: 'order-001',
  //   userId: 'user-001',
  //   items: [
  //     {
  //       productId: 'prod-001',
  //       name: 'MacBook Pro 16"',
  //       price: 2499,
  //       quantity: 1
  //     }
  //   ],
  //   total: 2499,
  //   status: 'processing',
  //   createdAt: new Date()
  // }
];

// Helper functions to generate IDs
const generateId = (prefix) => {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

const categories = ['Electronics', 'Clothing', 'Books', 'Home & Garden', 'Sports', 'Toys', 'Stationery', 'Groceries'];

export {
  users,
  products,
  carts,
  orders,
  generateId
};