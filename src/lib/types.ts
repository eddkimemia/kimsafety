export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  icon: string;
  image?: string;
  sortOrder: number;
  isActive: boolean;
  _count?: { products: number };
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description?: string;
  shortDescription?: string;
  price: number;
  originalPrice?: number;
  image?: string;
  images?: string;
  categoryId: string;
  manufacturer?: string;
  brand?: string;
  dosageForm?: string;
  packSize?: string;
  activeIngredients?: string;
  requiresPrescription: boolean;
  inStock: boolean;
  stockCount: number;
  rating: number;
  reviewCount: number;
  isFeatured: boolean;
  isBestseller: boolean;
  isNewArrival: boolean;
  discount?: number;
  tags?: string;
  category?: Category;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderItemInput {
  productId: string;
  productName: string;
  productImage?: string;
  price: number;
  quantity: number;
}

export interface CheckoutInput {
  customerName: string;
  customerEmail?: string;
  customerPhone: string;
  deliveryAddress: string;
  county: string;
  city?: string;
  notes?: string;
  paymentMethod: string;
}

