export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  category: string;
  image: string;
  images: string[];
  rating: number;
  reviewCount: number;
  inStock: boolean;
  featured: boolean;
  tags: string[];
}

export interface Review {
  id: string;
  productId: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
}

export const categories = [
  "Electronics",
  "Clothing",
  "Home & Living",
  "Accessories",
  "Sports",
  "Books",
];

export const products: Product[] = [
  {
    id: "1",
    name: "Wireless Noise-Cancelling Headphones",
    price: 299.99,
    originalPrice: 399.99,
    description: "Premium over-ear headphones with adaptive noise cancellation, 30-hour battery life, and studio-quality sound. Features touch controls and multipoint Bluetooth connectivity.",
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&q=80",
      "https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=600&q=80",
    ],
    rating: 4.8,
    reviewCount: 324,
    inStock: true,
    featured: true,
    tags: ["wireless", "noise-cancelling", "premium"],
  },
  {
    id: "2",
    name: "Minimalist Leather Watch",
    price: 189.00,
    description: "Handcrafted leather strap watch with sapphire crystal glass, Japanese movement, and water resistance up to 50m. Available in black and brown.",
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&q=80",
    ],
    rating: 4.6,
    reviewCount: 156,
    inStock: true,
    featured: true,
    tags: ["leather", "minimalist", "luxury"],
  },
  {
    id: "3",
    name: "Organic Cotton Oversized Tee",
    price: 49.99,
    description: "Ultra-soft organic cotton t-shirt with a relaxed oversized fit. Pre-washed for extra softness. Sustainably made.",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80",
    ],
    rating: 4.4,
    reviewCount: 89,
    inStock: true,
    featured: false,
    tags: ["organic", "cotton", "sustainable"],
  },
  {
    id: "4",
    name: "Smart Home Speaker",
    price: 129.99,
    originalPrice: 159.99,
    description: "Voice-controlled smart speaker with rich 360° sound, built-in voice assistant, and smart home hub capabilities.",
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1543512214-318c7553f230?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1543512214-318c7553f230?w=600&q=80",
    ],
    rating: 4.5,
    reviewCount: 412,
    inStock: true,
    featured: true,
    tags: ["smart-home", "speaker", "voice-control"],
  },
  {
    id: "5",
    name: "Ceramic Pour-Over Coffee Set",
    price: 64.99,
    description: "Artisan ceramic pour-over coffee maker with matching mug. Hand-glazed finish with a natural, earthy aesthetic.",
    category: "Home & Living",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80",
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&q=80",
    ],
    rating: 4.7,
    reviewCount: 67,
    inStock: true,
    featured: false,
    tags: ["ceramic", "coffee", "artisan"],
  },
  {
    id: "6",
    name: "Running Performance Shoes",
    price: 159.99,
    originalPrice: 199.99,
    description: "Lightweight running shoes with responsive cushioning, breathable mesh upper, and durable rubber outsole.",
    category: "Sports",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=80",
    ],
    rating: 4.6,
    reviewCount: 234,
    inStock: true,
    featured: true,
    tags: ["running", "performance", "lightweight"],
  },
  {
    id: "7",
    name: "Wool Blend Overcoat",
    price: 289.00,
    description: "Classic tailored overcoat in premium wool blend. Features a notch lapel, two-button closure, and full lining.",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&q=80",
    ],
    rating: 4.9,
    reviewCount: 45,
    inStock: true,
    featured: true,
    tags: ["wool", "tailored", "winter"],
  },
  {
    id: "8",
    name: "Portable Bluetooth Speaker",
    price: 79.99,
    description: "Waterproof portable speaker with 20-hour battery life, deep bass, and rugged design for outdoor adventures.",
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80",
    ],
    rating: 4.3,
    reviewCount: 178,
    inStock: true,
    featured: false,
    tags: ["bluetooth", "waterproof", "portable"],
  },
  {
    id: "9",
    name: "Minimalist Desk Lamp",
    price: 89.99,
    description: "Adjustable LED desk lamp with touch dimming, USB charging port, and sleek aluminum design.",
    category: "Home & Living",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057ab6fe?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057ab6fe?w=600&q=80",
    ],
    rating: 4.5,
    reviewCount: 92,
    inStock: true,
    featured: false,
    tags: ["LED", "minimalist", "desk"],
  },
  {
    id: "10",
    name: "Canvas Weekender Bag",
    price: 119.99,
    description: "Durable canvas weekender with leather accents, multiple compartments, and detachable shoulder strap.",
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80",
    ],
    rating: 4.4,
    reviewCount: 73,
    inStock: true,
    featured: false,
    tags: ["canvas", "leather", "travel"],
  },
  {
    id: "11",
    name: "Yoga Mat Premium",
    price: 69.99,
    description: "Extra-thick eco-friendly yoga mat with alignment markers, non-slip surface, and carrying strap included.",
    category: "Sports",
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600&q=80",
    ],
    rating: 4.7,
    reviewCount: 156,
    inStock: true,
    featured: false,
    tags: ["yoga", "eco-friendly", "fitness"],
  },
  {
    id: "12",
    name: "Design Thinking Handbook",
    price: 34.99,
    description: "Comprehensive guide to design thinking methodology with real-world case studies and practical exercises.",
    category: "Books",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&q=80",
    ],
    rating: 4.8,
    reviewCount: 201,
    inStock: true,
    featured: false,
    tags: ["design", "business", "education"],
  },
];

export const reviews: Review[] = [
  { id: "r1", productId: "1", user: "Alex M.", rating: 5, comment: "Best headphones I've ever owned. The noise cancellation is incredible.", date: "2024-01-15" },
  { id: "r2", productId: "1", user: "Sarah K.", rating: 4, comment: "Great sound quality, slightly tight on larger heads.", date: "2024-01-10" },
  { id: "r3", productId: "1", user: "James L.", rating: 5, comment: "Worth every penny. Battery life is amazing.", date: "2024-01-05" },
  { id: "r4", productId: "2", user: "Emma R.", rating: 5, comment: "Beautiful watch, gets compliments all the time.", date: "2024-02-01" },
  { id: "r5", productId: "2", user: "David W.", rating: 4, comment: "Elegant design. Leather strap is very comfortable.", date: "2024-01-28" },
  { id: "r6", productId: "6", user: "Mike T.", rating: 5, comment: "Perfect for my daily runs. Very comfortable.", date: "2024-02-10" },
  { id: "r7", productId: "7", user: "Lisa P.", rating: 5, comment: "Stunning coat. The quality is exceptional.", date: "2024-01-20" },
];

export const sampleOrders = [
  { id: "ORD-001", customer: "John Smith", email: "john@example.com", items: 3, total: 459.97, status: "delivered" as const, date: "2024-02-15" },
  { id: "ORD-002", customer: "Emily Davis", email: "emily@example.com", items: 1, total: 299.99, status: "shipped" as const, date: "2024-02-14" },
  { id: "ORD-003", customer: "Michael Brown", email: "michael@example.com", items: 2, total: 179.98, status: "pending" as const, date: "2024-02-13" },
  { id: "ORD-004", customer: "Sarah Wilson", email: "sarah@example.com", items: 4, total: 623.96, status: "processing" as const, date: "2024-02-12" },
  { id: "ORD-005", customer: "Robert Johnson", email: "robert@example.com", items: 1, total: 89.99, status: "delivered" as const, date: "2024-02-11" },
  { id: "ORD-006", customer: "Anna Lee", email: "anna@example.com", items: 2, total: 349.98, status: "shipped" as const, date: "2024-02-10" },
  { id: "ORD-007", customer: "Chris Martin", email: "chris@example.com", items: 1, total: 64.99, status: "pending" as const, date: "2024-02-09" },
  { id: "ORD-008", customer: "Diana Ross", email: "diana@example.com", items: 3, total: 419.97, status: "delivered" as const, date: "2024-02-08" },
];
