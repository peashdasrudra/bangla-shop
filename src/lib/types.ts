// ============================================================
// BanglaShop — Core Type Definitions
// ============================================================

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  price: number;
  salePrice?: number;
  sku: string;
  barcode?: string;
  category: Category;
  brand?: Brand;
  images: ProductImage[];
  variants: ProductVariant[];
  attributes: ProductAttribute[];
  stock: number;
  lowStockThreshold: number;
  isPublished: boolean;
  isFeatured: boolean;
  isTrending: boolean;
  isNewArrival: boolean;
  rating: number;
  reviewCount: number;
  reviews: Review[];
  tags: string[];
  weight?: number;
  dimensions?: { length: number; width: number; height: number };
  shippingInfo: ShippingInfo;
  seoTitle?: string;
  seoDescription?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProductImage {
  id: string;
  url: string;
  alt: string;
  isPrimary: boolean;
  order: number;
}

export interface ProductVariant {
  id: string;
  name: string;
  sku: string;
  price: number;
  salePrice?: number;
  stock: number;
  attributes: { name: string; value: string }[];
  image?: string;
}

export interface ProductAttribute {
  name: string;
  values: string[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  icon?: string;
  parentId?: string;
  children?: Category[];
  productCount: number;
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  logo?: string;
  description?: string;
  productCount: number;
}

export interface Review {
  id: string;
  author: string;
  avatar?: string;
  rating: number;
  title: string;
  content: string;
  images?: string[];
  isVerified: boolean;
  helpful: number;
  createdAt: string;
}

export interface ShippingInfo {
  freeShipping: boolean;
  freeShippingThreshold?: number;
  estimatedDays: { min: number; max: number };
  weight?: number;
  codAvailable: boolean;
}

export interface CartItem {
  product: Product;
  variant?: ProductVariant;
  quantity: number;
  selectedAttributes?: { name: string; value: string }[];
}

export interface Cart {
  items: CartItem[];
  coupon?: Coupon;
  subtotal: number;
  discount: number;
  shippingCost: number;
  tax: number;
  total: number;
}

export interface Coupon {
  code: string;
  type: "percentage" | "fixed";
  value: number;
  minOrder?: number;
  maxDiscount?: number;
  expiresAt: string;
}

export interface Order {
  id: string;
  orderId: string;
  items: CartItem[];
  customer: Customer;
  shippingAddress: Address;
  billingAddress?: Address;
  paymentMethod: PaymentMethod;
  paymentStatus: "pending" | "paid" | "failed" | "refunded";
  orderStatus: "pending" | "confirmed" | "processing" | "shipped" | "delivered" | "cancelled" | "returned";
  subtotal: number;
  discount: number;
  shippingCost: number;
  tax: number;
  total: number;
  coupon?: Coupon;
  trackingNumber?: string;
  courierService?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  addresses: Address[];
  orders: Order[];
  wishlist: string[];
  isVerified: boolean;
  createdAt: string;
}

export interface Address {
  id: string;
  name: string;
  phone: string;
  address: string;
  area: string;
  city: string;
  district: string;
  upazila: string;
  postalCode: string;
  isDefault: boolean;
}

export type PaymentMethod =
  | "cod"
  | "bkash"
  | "nagad"
  | "rocket"
  | "sslcommerz"
  | "shurjopay"
  | "bank_transfer"
  | "card";

export interface PaymentGateway {
  id: PaymentMethod;
  name: string;
  icon: string;
  description: string;
  isActive: boolean;
  charges?: number;
}

export type CourierService = "steadfast" | "pathao" | "redx" | "paperfly" | "sundarban";

export interface DeliveryOption {
  id: CourierService | "standard" | "express";
  name: string;
  description: string;
  estimatedDays: { min: number; max: number };
  cost: number;
  icon: string;
}

export interface FlashSale {
  id: string;
  title: string;
  description: string;
  startTime: string;
  endTime: string;
  products: Product[];
  banner?: string;
}

export interface Banner {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  image: string;
  link?: string;
  buttonText?: string;
  position: "hero" | "sidebar" | "bottom";
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  category: string;
  tags: string[];
  readTime: number;
  createdAt: string;
}

export interface StoreSettings {
  name: string;
  tagline: string;
  description: string;
  logo: string;
  favicon: string;
  currency: string;
  currencySymbol: string;
  phone: string;
  email: string;
  address: string;
  socialLinks: {
    facebook?: string;
    instagram?: string;
    youtube?: string;
    tiktok?: string;
    whatsapp?: string;
  };
}

export interface DashboardStats {
  totalRevenue: number;
  totalOrders: number;
  totalCustomers: number;
  totalProducts: number;
  revenueGrowth: number;
  orderGrowth: number;
  customerGrowth: number;
  averageOrderValue: number;
  revenueByMonth: { month: string; revenue: number; orders: number }[];
  topProducts: { name: string; sales: number; revenue: number }[];
  recentOrders: Order[];
  ordersByStatus: { status: string; count: number }[];
}

// Theme types
export interface ThemePreset {
  id: string;
  name: string;
  industry: string;
  colors: {
    primary: string;
    primaryDark: string;
    primaryLight: string;
    accent: string;
    accentDark: string;
    background: string;
    surface: string;
    surfaceHover: string;
    text: string;
    textSecondary: string;
    textMuted: string;
    border: string;
    success: string;
    warning: string;
    error: string;
    // Dark mode
    darkBackground: string;
    darkSurface: string;
    darkSurfaceHover: string;
    darkText: string;
    darkTextSecondary: string;
    darkBorder: string;
  };
  heroContent: {
    title: string;
    subtitle: string;
    cta: string;
    backgroundGradient: string;
  };
  sampleCategories: string[];
}
