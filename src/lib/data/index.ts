import { Product, Category, Brand, Review, Banner, FlashSale, BlogPost, DashboardStats, Order, Customer, PaymentGateway, DeliveryOption, Coupon } from "@/lib/types";

// ============================================================
// Categories
// ============================================================
export const categories: Category[] = [
  { id: "cat-1", name: "Women's Fashion", slug: "womens-fashion", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&q=80", productCount: 245, icon: "👗" },
  { id: "cat-2", name: "Men's Fashion", slug: "mens-fashion", image: "https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=400&q=80", productCount: 189, icon: "👔" },
  { id: "cat-3", name: "Electronics", slug: "electronics", image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&q=80", productCount: 156, icon: "📱" },
  { id: "cat-4", name: "Beauty & Skincare", slug: "beauty-skincare", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&q=80", productCount: 198, icon: "💄" },
  { id: "cat-5", name: "Home & Living", slug: "home-living", image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=400&q=80", productCount: 167, icon: "🏠" },
  { id: "cat-6", name: "Shoes & Bags", slug: "shoes-bags", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&q=80", productCount: 134, icon: "👟" },
  { id: "cat-7", name: "Watches & Accessories", slug: "watches-accessories", image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&q=80", productCount: 112, icon: "⌚" },
  { id: "cat-8", name: "Groceries", slug: "groceries", image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&q=80", productCount: 320, icon: "🛒" },
];

// ============================================================
// Brands
// ============================================================
export const brands: Brand[] = [
  { id: "brand-1", name: "Aarong", slug: "aarong", logo: "", productCount: 85 },
  { id: "brand-2", name: "Yellow", slug: "yellow", logo: "", productCount: 67 },
  { id: "brand-3", name: "Sailor", slug: "sailor", logo: "", productCount: 45 },
  { id: "brand-4", name: "Richman", slug: "richman", logo: "", productCount: 38 },
  { id: "brand-5", name: "Ecstasy", slug: "ecstasy", logo: "", productCount: 52 },
  { id: "brand-6", name: "Apex", slug: "apex", logo: "", productCount: 41 },
  { id: "brand-7", name: "Bata", slug: "bata", logo: "", productCount: 58 },
  { id: "brand-8", name: "Samsung", slug: "samsung", logo: "", productCount: 76 },
];

// ============================================================
// Sample Reviews
// ============================================================
const sampleReviews: Review[] = [
  { id: "r1", author: "Fatima Akter", rating: 5, title: "Absolutely love it!", content: "The quality exceeded my expectations. Fast delivery in Dhaka. Will definitely order again.", isVerified: true, helpful: 24, createdAt: "2025-12-15" },
  { id: "r2", author: "Rahim Hossain", rating: 4, title: "Great product, fast shipping", content: "Product matches the description. Pathao courier delivered within 2 days.", isVerified: true, helpful: 18, createdAt: "2025-12-10" },
  { id: "r3", author: "Nusrat Jahan", rating: 5, title: "Best purchase this year", content: "Premium quality and the packaging was beautiful. Loved every detail!", isVerified: true, helpful: 31, createdAt: "2025-11-28" },
  { id: "r4", author: "Karim Uddin", rating: 4, title: "Good value for money", content: "Exactly as shown in the pictures. Worth every taka spent.", isVerified: false, helpful: 12, createdAt: "2025-11-20" },
  { id: "r5", author: "Ayesha Siddiqua", rating: 5, title: "Stunning quality!", content: "I've been shopping online for years and this is by far the best experience. The product is gorgeous!", isVerified: true, helpful: 45, createdAt: "2025-12-01" },
];

// ============================================================
// Products
// ============================================================
export const products: Product[] = [
  {
    id: "prod-1",
    name: "Premium Jamdani Saree — Royal Collection",
    slug: "premium-jamdani-saree-royal",
    description: "Handwoven premium Jamdani saree from Narayanganj. This exquisite piece features intricate geometric patterns woven by master artisans with over 20 years of experience. Made with the finest muslin cotton, each saree takes approximately 45 days to complete. Perfect for special occasions, weddings, and festive celebrations.",
    shortDescription: "Handwoven premium Jamdani — a masterpiece of Bangladeshi craftsmanship",
    price: 12500,
    salePrice: 9999,
    sku: "BS-JAM-001",
    barcode: "8801234567890",
    category: categories[0],
    brand: brands[0],
    images: [
      { id: "img-1", url: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80", alt: "Jamdani Saree Front", isPrimary: true, order: 1 },
      { id: "img-2", url: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=800&q=80", alt: "Jamdani Saree Detail", isPrimary: false, order: 2 },
      { id: "img-3", url: "https://images.unsplash.com/photo-1594463750939-ebb28c3f7f75?w=800&q=80", alt: "Jamdani Saree Back", isPrimary: false, order: 3 },
    ],
    variants: [
      { id: "v1", name: "White & Gold", sku: "BS-JAM-001-WG", price: 12500, salePrice: 9999, stock: 8, attributes: [{ name: "Color", value: "White & Gold" }] },
      { id: "v2", name: "Red & Gold", sku: "BS-JAM-001-RG", price: 12500, salePrice: 9999, stock: 5, attributes: [{ name: "Color", value: "Red & Gold" }] },
      { id: "v3", name: "Blue & Silver", sku: "BS-JAM-001-BS", price: 13500, stock: 3, attributes: [{ name: "Color", value: "Blue & Silver" }] },
    ],
    attributes: [{ name: "Color", values: ["White & Gold", "Red & Gold", "Blue & Silver"] }, { name: "Material", values: ["Muslin Cotton"] }],
    stock: 16,
    lowStockThreshold: 5,
    isPublished: true,
    isFeatured: true,
    isTrending: true,
    isNewArrival: false,
    rating: 4.9,
    reviewCount: 128,
    reviews: sampleReviews,
    tags: ["jamdani", "saree", "traditional", "handwoven", "premium"],
    weight: 400,
    shippingInfo: { freeShipping: true, estimatedDays: { min: 2, max: 4 }, codAvailable: true },
    seoTitle: "Premium Jamdani Saree — Buy Authentic Handwoven Jamdani Online",
    seoDescription: "Buy authentic premium Jamdani saree from Narayanganj. Handwoven by master artisans. Free shipping across Bangladesh.",
    createdAt: "2025-10-01",
    updatedAt: "2025-12-15",
  },
  {
    id: "prod-2",
    name: "Slim Fit Premium Panjabi — Midnight",
    slug: "slim-fit-premium-panjabi-midnight",
    description: "Modern slim-fit panjabi crafted from premium cotton fabric. Features subtle embroidery on the collar and cuffs. Perfect for Eid, weddings, and formal occasions. Machine washable and wrinkle-resistant.",
    shortDescription: "Modern slim-fit panjabi with subtle embroidery details",
    price: 3500,
    salePrice: 2799,
    sku: "BS-PAN-002",
    category: categories[1],
    brand: brands[3],
    images: [
      { id: "img-4", url: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80", alt: "Panjabi Front", isPrimary: true, order: 1 },
      { id: "img-5", url: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&q=80", alt: "Panjabi Detail", isPrimary: false, order: 2 },
    ],
    variants: [
      { id: "v4", name: "M", sku: "BS-PAN-002-M", price: 3500, salePrice: 2799, stock: 15, attributes: [{ name: "Size", value: "M" }] },
      { id: "v5", name: "L", sku: "BS-PAN-002-L", price: 3500, salePrice: 2799, stock: 20, attributes: [{ name: "Size", value: "L" }] },
      { id: "v6", name: "XL", sku: "BS-PAN-002-XL", price: 3500, salePrice: 2799, stock: 12, attributes: [{ name: "Size", value: "XL" }] },
    ],
    attributes: [{ name: "Size", values: ["M", "L", "XL", "XXL"] }, { name: "Color", values: ["Midnight Blue", "Black", "Olive"] }],
    stock: 47,
    lowStockThreshold: 10,
    isPublished: true,
    isFeatured: true,
    isTrending: false,
    isNewArrival: true,
    rating: 4.7,
    reviewCount: 89,
    reviews: sampleReviews.slice(0, 3),
    tags: ["panjabi", "mens", "eid", "formal"],
    weight: 300,
    shippingInfo: { freeShipping: false, freeShippingThreshold: 2000, estimatedDays: { min: 1, max: 3 }, codAvailable: true },
    createdAt: "2025-11-01",
    updatedAt: "2025-12-10",
  },
  {
    id: "prod-3",
    name: "Samsung Galaxy S25 Ultra — 256GB",
    slug: "samsung-galaxy-s25-ultra",
    description: "The Samsung Galaxy S25 Ultra features a stunning 6.9-inch Dynamic AMOLED display, Snapdragon 8 Gen 4 processor, and a 200MP camera system. With S Pen support and 5000mAh battery, it's the ultimate smartphone experience. Official Samsung Bangladesh warranty included.",
    shortDescription: "Flagship smartphone with 200MP camera and S Pen",
    price: 164999,
    salePrice: 149999,
    sku: "BS-SAM-003",
    category: categories[2],
    brand: brands[7],
    images: [
      { id: "img-6", url: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800&q=80", alt: "Galaxy S25 Ultra", isPrimary: true, order: 1 },
      { id: "img-7", url: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80", alt: "Galaxy S25 Ultra Back", isPrimary: false, order: 2 },
    ],
    variants: [
      { id: "v7", name: "256GB - Titanium Black", sku: "BS-SAM-003-256-BK", price: 164999, salePrice: 149999, stock: 10, attributes: [{ name: "Storage", value: "256GB" }, { name: "Color", value: "Titanium Black" }] },
      { id: "v8", name: "512GB - Titanium Gray", sku: "BS-SAM-003-512-GR", price: 184999, salePrice: 169999, stock: 6, attributes: [{ name: "Storage", value: "512GB" }, { name: "Color", value: "Titanium Gray" }] },
    ],
    attributes: [{ name: "Storage", values: ["256GB", "512GB", "1TB"] }, { name: "Color", values: ["Titanium Black", "Titanium Gray", "Titanium Blue"] }],
    stock: 16,
    lowStockThreshold: 3,
    isPublished: true,
    isFeatured: true,
    isTrending: true,
    isNewArrival: true,
    rating: 4.8,
    reviewCount: 256,
    reviews: sampleReviews,
    tags: ["samsung", "smartphone", "galaxy", "flagship"],
    weight: 233,
    shippingInfo: { freeShipping: true, estimatedDays: { min: 1, max: 2 }, codAvailable: true },
    createdAt: "2025-09-15",
    updatedAt: "2025-12-15",
  },
  {
    id: "prod-4",
    name: "Korean Glass Skin Serum — Advanced Formula",
    slug: "korean-glass-skin-serum",
    description: "Achieve the coveted glass skin look with this advanced Korean serum. Formulated with Hyaluronic Acid, Niacinamide, and Centella Asiatica extract. Lightweight, fast-absorbing, and suitable for all skin types. Dermatologically tested.",
    shortDescription: "Advanced Korean serum for radiant glass skin",
    price: 1899,
    salePrice: 1499,
    sku: "BS-SKN-004",
    category: categories[3],
    images: [
      { id: "img-8", url: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80", alt: "Glass Skin Serum", isPrimary: true, order: 1 },
      { id: "img-9", url: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&q=80", alt: "Serum Texture", isPrimary: false, order: 2 },
    ],
    variants: [
      { id: "v9", name: "30ml", sku: "BS-SKN-004-30", price: 1899, salePrice: 1499, stock: 50, attributes: [{ name: "Size", value: "30ml" }] },
      { id: "v10", name: "50ml", sku: "BS-SKN-004-50", price: 2699, salePrice: 2199, stock: 30, attributes: [{ name: "Size", value: "50ml" }] },
    ],
    attributes: [{ name: "Size", values: ["30ml", "50ml"] }],
    stock: 80,
    lowStockThreshold: 15,
    isPublished: true,
    isFeatured: true,
    isTrending: true,
    isNewArrival: false,
    rating: 4.6,
    reviewCount: 342,
    reviews: sampleReviews.slice(0, 4),
    tags: ["skincare", "serum", "korean", "glass-skin"],
    weight: 100,
    shippingInfo: { freeShipping: false, freeShippingThreshold: 1500, estimatedDays: { min: 1, max: 3 }, codAvailable: true },
    createdAt: "2025-08-20",
    updatedAt: "2025-12-05",
  },
  {
    id: "prod-5",
    name: "Scandinavian Minimalist Desk Lamp",
    slug: "scandinavian-minimalist-desk-lamp",
    description: "Elegant Scandinavian-inspired desk lamp with adjustable brightness and color temperature. Features a solid wooden base with matte metal shade. USB-C charging port built-in. Perfect for study desks, office tables, and bedside tables.",
    shortDescription: "Elegant adjustable desk lamp with USB-C charging",
    price: 4500,
    salePrice: 3599,
    sku: "BS-HOM-005",
    category: categories[4],
    images: [
      { id: "img-10", url: "https://images.unsplash.com/photo-1507473885765-e6ed057ab6fe?w=800&q=80", alt: "Desk Lamp", isPrimary: true, order: 1 },
      { id: "img-11", url: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800&q=80", alt: "Desk Lamp in Use", isPrimary: false, order: 2 },
    ],
    variants: [
      { id: "v11", name: "Matte Black", sku: "BS-HOM-005-BK", price: 4500, salePrice: 3599, stock: 12, attributes: [{ name: "Color", value: "Matte Black" }] },
      { id: "v12", name: "White Oak", sku: "BS-HOM-005-WO", price: 4500, salePrice: 3599, stock: 8, attributes: [{ name: "Color", value: "White Oak" }] },
    ],
    attributes: [{ name: "Color", values: ["Matte Black", "White Oak", "Walnut"] }],
    stock: 20,
    lowStockThreshold: 5,
    isPublished: true,
    isFeatured: false,
    isTrending: false,
    isNewArrival: true,
    rating: 4.5,
    reviewCount: 67,
    reviews: sampleReviews.slice(0, 2),
    tags: ["lamp", "desk", "scandinavian", "minimalist"],
    weight: 1200,
    shippingInfo: { freeShipping: true, estimatedDays: { min: 3, max: 5 }, codAvailable: true },
    createdAt: "2025-11-15",
    updatedAt: "2025-12-12",
  },
  {
    id: "prod-6",
    name: "Handcrafted Leather Oxford Shoes",
    slug: "handcrafted-leather-oxford-shoes",
    description: "Premium handcrafted leather Oxford shoes made by skilled artisans. Full grain genuine leather upper with leather sole. Goodyear welted construction for durability. Perfect for formal occasions and professional settings.",
    shortDescription: "Premium handcrafted genuine leather Oxford shoes",
    price: 8500,
    salePrice: 6999,
    sku: "BS-SHO-006",
    category: categories[5],
    brand: brands[5],
    images: [
      { id: "img-12", url: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=800&q=80", alt: "Oxford Shoes", isPrimary: true, order: 1 },
      { id: "img-13", url: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=800&q=80", alt: "Oxford Shoes Side", isPrimary: false, order: 2 },
    ],
    variants: [
      { id: "v13", name: "40 - Brown", sku: "BS-SHO-006-40-BR", price: 8500, salePrice: 6999, stock: 6, attributes: [{ name: "Size", value: "40" }, { name: "Color", value: "Brown" }] },
      { id: "v14", name: "42 - Brown", sku: "BS-SHO-006-42-BR", price: 8500, salePrice: 6999, stock: 8, attributes: [{ name: "Size", value: "42" }, { name: "Color", value: "Brown" }] },
      { id: "v15", name: "42 - Black", sku: "BS-SHO-006-42-BK", price: 8500, salePrice: 6999, stock: 10, attributes: [{ name: "Size", value: "42" }, { name: "Color", value: "Black" }] },
    ],
    attributes: [{ name: "Size", values: ["39", "40", "41", "42", "43", "44"] }, { name: "Color", values: ["Brown", "Black", "Tan"] }],
    stock: 24,
    lowStockThreshold: 5,
    isPublished: true,
    isFeatured: true,
    isTrending: false,
    isNewArrival: false,
    rating: 4.8,
    reviewCount: 95,
    reviews: sampleReviews,
    tags: ["shoes", "oxford", "leather", "formal"],
    weight: 800,
    shippingInfo: { freeShipping: true, estimatedDays: { min: 2, max: 4 }, codAvailable: true },
    createdAt: "2025-07-10",
    updatedAt: "2025-11-28",
  },
  {
    id: "prod-7",
    name: "Luxury Automatic Watch — Chronograph",
    slug: "luxury-automatic-watch-chronograph",
    description: "Swiss-inspired automatic chronograph watch with sapphire crystal glass and genuine leather strap. 42mm case diameter, 100m water resistance. Precision Japanese movement with 48-hour power reserve.",
    shortDescription: "Automatic chronograph with sapphire crystal",
    price: 18500,
    salePrice: 14999,
    sku: "BS-WAT-007",
    category: categories[6],
    images: [
      { id: "img-14", url: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80", alt: "Chronograph Watch", isPrimary: true, order: 1 },
      { id: "img-15", url: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=800&q=80", alt: "Watch on Wrist", isPrimary: false, order: 2 },
    ],
    variants: [
      { id: "v16", name: "Silver Dial", sku: "BS-WAT-007-SLV", price: 18500, salePrice: 14999, stock: 5, attributes: [{ name: "Dial", value: "Silver" }] },
      { id: "v17", name: "Black Dial", sku: "BS-WAT-007-BLK", price: 18500, salePrice: 14999, stock: 7, attributes: [{ name: "Dial", value: "Black" }] },
    ],
    attributes: [{ name: "Dial", values: ["Silver", "Black", "Blue"] }],
    stock: 12,
    lowStockThreshold: 3,
    isPublished: true,
    isFeatured: true,
    isTrending: true,
    isNewArrival: false,
    rating: 4.9,
    reviewCount: 73,
    reviews: sampleReviews.slice(0, 3),
    tags: ["watch", "automatic", "chronograph", "luxury"],
    weight: 150,
    shippingInfo: { freeShipping: true, estimatedDays: { min: 1, max: 2 }, codAvailable: true },
    createdAt: "2025-06-15",
    updatedAt: "2025-12-01",
  },
  {
    id: "prod-8",
    name: "Organic Darjeeling First Flush Tea",
    slug: "organic-darjeeling-first-flush-tea",
    description: "Premium organic Darjeeling first flush tea sourced directly from Himalayan gardens. Light, floral, and aromatic with muscatel notes. USDA Organic certified. Perfect for tea connoisseurs who appreciate fine, delicate flavors.",
    shortDescription: "Premium organic first flush Darjeeling tea",
    price: 850,
    salePrice: 699,
    sku: "BS-TEA-008",
    category: categories[7],
    images: [
      { id: "img-16", url: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&q=80", alt: "Darjeeling Tea", isPrimary: true, order: 1 },
      { id: "img-17", url: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800&q=80", alt: "Tea Leaves", isPrimary: false, order: 2 },
    ],
    variants: [
      { id: "v18", name: "100g Pouch", sku: "BS-TEA-008-100", price: 850, salePrice: 699, stock: 100, attributes: [{ name: "Size", value: "100g" }] },
      { id: "v19", name: "250g Tin", sku: "BS-TEA-008-250", price: 1899, salePrice: 1599, stock: 50, attributes: [{ name: "Size", value: "250g" }] },
    ],
    attributes: [{ name: "Size", values: ["100g", "250g", "500g"] }],
    stock: 150,
    lowStockThreshold: 20,
    isPublished: true,
    isFeatured: false,
    isTrending: false,
    isNewArrival: true,
    rating: 4.4,
    reviewCount: 156,
    reviews: sampleReviews.slice(0, 3),
    tags: ["tea", "organic", "darjeeling", "premium"],
    weight: 100,
    shippingInfo: { freeShipping: false, freeShippingThreshold: 1000, estimatedDays: { min: 2, max: 4 }, codAvailable: true },
    createdAt: "2025-10-20",
    updatedAt: "2025-12-10",
  },
];

// ============================================================
// Banners
// ============================================================
export const banners: Banner[] = [
  {
    id: "banner-1",
    title: "Eid Collection 2026",
    subtitle: "Up to 40% Off",
    description: "Discover our exclusive Eid collection featuring premium Panjabi, Saree, and accessories",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80",
    link: "/shop?collection=eid",
    buttonText: "Shop Now",
    position: "hero",
  },
  {
    id: "banner-2",
    title: "New Arrivals",
    subtitle: "Fresh styles just dropped",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&q=80",
    link: "/shop?sort=newest",
    buttonText: "Discover",
    position: "hero",
  },
];

// ============================================================
// Flash Sale
// ============================================================
export const flashSale: FlashSale = {
  id: "fs-1",
  title: "Flash Sale ⚡",
  description: "Limited time offers — grab them before they're gone!",
  startTime: "2026-07-01T00:00:00Z",
  endTime: "2026-07-10T23:59:59Z",
  products: products.filter((p) => p.salePrice),
};

// ============================================================
// Blog Posts
// ============================================================
export const blogPosts: BlogPost[] = [
  {
    id: "blog-1",
    title: "10 Must-Have Fashion Pieces for Eid 2026",
    slug: "must-have-fashion-eid-2026",
    excerpt: "Curate the perfect Eid wardrobe with our top 10 picks for men and women. From designer Panjabis to stunning Jamdani sarees.",
    content: "",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80",
    author: "Style Team",
    category: "Fashion",
    tags: ["fashion", "eid", "trends"],
    readTime: 5,
    createdAt: "2025-12-01",
  },
  {
    id: "blog-2",
    title: "The Complete Skincare Routine for Bangladesh Weather",
    slug: "skincare-routine-bangladesh",
    excerpt: "Learn how to protect your skin from humidity, pollution, and sun with our expertly crafted skincare routine.",
    content: "",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&q=80",
    author: "Beauty Expert",
    category: "Beauty",
    tags: ["skincare", "beauty", "tips"],
    readTime: 7,
    createdAt: "2025-11-15",
  },
  {
    id: "blog-3",
    title: "Smart Home Setup Guide for Beginners",
    slug: "smart-home-setup-guide",
    excerpt: "Transform your home with smart devices. Our beginner-friendly guide covers everything from smart lights to security cameras.",
    content: "",
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?w=600&q=80",
    author: "Tech Team",
    category: "Technology",
    tags: ["smart-home", "technology", "guide"],
    readTime: 8,
    createdAt: "2025-11-01",
  },
];

// ============================================================
// Payment Gateways
// ============================================================
export const paymentGateways: PaymentGateway[] = [
  { id: "cod", name: "Cash on Delivery", icon: "💵", description: "Pay when you receive your order", isActive: true },
  { id: "bkash", name: "bKash", icon: "📱", description: "Pay with bKash mobile banking", isActive: true, charges: 1.5 },
  { id: "nagad", name: "Nagad", icon: "📱", description: "Pay with Nagad digital payment", isActive: true, charges: 1.5 },
  { id: "rocket", name: "Rocket (DBBL)", icon: "📱", description: "Pay with Rocket mobile banking", isActive: true, charges: 1.8 },
  { id: "sslcommerz", name: "Card / Net Banking", icon: "💳", description: "Visa, Mastercard, or Internet Banking via SSLCommerz", isActive: true, charges: 2.0 },
  { id: "bank_transfer", name: "Bank Transfer", icon: "🏦", description: "Direct bank transfer", isActive: true },
];

// ============================================================
// Delivery Options
// ============================================================
export const deliveryOptions: DeliveryOption[] = [
  { id: "standard", name: "Standard Delivery", description: "Regular delivery via courier", estimatedDays: { min: 3, max: 5 }, cost: 80, icon: "📦" },
  { id: "express", name: "Express Delivery", description: "Fast delivery within Dhaka", estimatedDays: { min: 1, max: 2 }, cost: 150, icon: "⚡" },
  { id: "steadfast", name: "SteadFast", description: "Nationwide courier service", estimatedDays: { min: 2, max: 4 }, cost: 100, icon: "🚚" },
  { id: "pathao", name: "Pathao Courier", description: "Dhaka city same-day delivery", estimatedDays: { min: 1, max: 1 }, cost: 60, icon: "🏍️" },
  { id: "redx", name: "RedX", description: "Reliable nationwide delivery", estimatedDays: { min: 2, max: 3 }, cost: 120, icon: "📮" },
];

// ============================================================
// Coupons
// ============================================================
export const coupons: Coupon[] = [
  { code: "WELCOME10", type: "percentage", value: 10, minOrder: 500, maxDiscount: 200, expiresAt: "2026-12-31" },
  { code: "EID25", type: "percentage", value: 25, minOrder: 2000, maxDiscount: 1000, expiresAt: "2026-07-30" },
  { code: "FLAT500", type: "fixed", value: 500, minOrder: 3000, expiresAt: "2026-09-30" },
];

// ============================================================
// Dashboard Stats
// ============================================================
export const dashboardStats: DashboardStats = {
  totalRevenue: 2847500,
  totalOrders: 1256,
  totalCustomers: 3842,
  totalProducts: 456,
  revenueGrowth: 23.5,
  orderGrowth: 18.2,
  customerGrowth: 31.4,
  averageOrderValue: 2267,
  revenueByMonth: [
    { month: "Jan", revenue: 185000, orders: 82 },
    { month: "Feb", revenue: 210000, orders: 95 },
    { month: "Mar", revenue: 195000, orders: 88 },
    { month: "Apr", revenue: 245000, orders: 110 },
    { month: "May", revenue: 268000, orders: 121 },
    { month: "Jun", revenue: 312000, orders: 142 },
    { month: "Jul", revenue: 298000, orders: 135 },
    { month: "Aug", revenue: 285000, orders: 128 },
    { month: "Sep", revenue: 342000, orders: 156 },
    { month: "Oct", revenue: 378000, orders: 172 },
    { month: "Nov", revenue: 425000, orders: 193 },
    { month: "Dec", revenue: 465000, orders: 212 },
  ],
  topProducts: [
    { name: "Premium Jamdani Saree", sales: 128, revenue: 1279872 },
    { name: "Galaxy S25 Ultra", sales: 45, revenue: 6749955 },
    { name: "Slim Fit Panjabi", sales: 234, revenue: 655266 },
    { name: "Glass Skin Serum", sales: 342, revenue: 512658 },
    { name: "Oxford Shoes", sales: 95, revenue: 664905 },
  ],
  recentOrders: [],
  ordersByStatus: [
    { status: "Pending", count: 23 },
    { status: "Confirmed", count: 45 },
    { status: "Processing", count: 38 },
    { status: "Shipped", count: 67 },
    { status: "Delivered", count: 1056 },
    { status: "Cancelled", count: 27 },
  ],
};

// ============================================================
// Bangladesh Districts
// ============================================================
export const districts = [
  "Dhaka", "Chittagong", "Rajshahi", "Khulna", "Barisal", "Sylhet", "Rangpur", "Mymensingh",
  "Comilla", "Gazipur", "Narayanganj", "Narsingdi", "Tangail", "Faridpur", "Jessore",
  "Bogra", "Dinajpur", "Noakhali", "Cox's Bazar", "Brahmanbaria", "Habiganj",
  "Kishoreganj", "Netrokona", "Sherpur", "Jamalpur", "Moulvibazar", "Sunamganj",
  "Sirajganj", "Pabna", "Natore", "Nawabganj", "Kushtia", "Meherpur", "Chuadanga",
  "Jhenaidah", "Magura", "Narail", "Satkhira", "Bagerhat", "Pirojpur", "Bhola",
  "Patuakhali", "Barguna", "Jhalokathi", "Rangamati", "Bandarban", "Khagrachari",
];

export const dhakaCities = [
  "Dhanmondi", "Gulshan", "Banani", "Uttara", "Mirpur", "Mohammadpur", "Tejgaon",
  "Motijheel", "Wari", "Old Dhaka", "Farmgate", "Shantinagar", "Malibagh",
  "Rampura", "Badda", "Bashundhara", "Baridhara", "Lalmatia", "Jigatola",
];

// ============================================================
// Testimonials
// ============================================================
export const testimonials = [
  {
    id: "t1",
    name: "Rashida Begum",
    role: "Fashion Enthusiast",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
    content: "The best online shopping experience in Bangladesh! The quality of products is exceptional and delivery is always on time. I've recommended BanglaShop to all my friends.",
    rating: 5,
  },
  {
    id: "t2",
    name: "Ahsan Khan",
    role: "Tech Professional",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
    content: "Finally, an e-commerce site that feels premium. The product descriptions are accurate, prices are competitive, and the payment process with bKash is seamless.",
    rating: 5,
  },
  {
    id: "t3",
    name: "Sadia Islam",
    role: "Skincare Blogger",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
    content: "I love how they curate their beauty collection. Every product I've ordered has been genuine and well-packaged. The customer service is outstanding!",
    rating: 5,
  },
  {
    id: "t4",
    name: "Mahbub Alam",
    role: "Business Owner",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
    content: "As a business owner, I appreciate the professionalism. Quick COD processing, easy returns, and the prices are very fair. This is how e-commerce should be.",
    rating: 4,
  },
];
