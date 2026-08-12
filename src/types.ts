export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  sizes: number[];
  colors: string[];
  category: string;
  stockQuantity: number;
  imageUrl: string;
  rating: number;
  reviews: Review[];
  status: 'Active' | 'Draft';
  createdAt: string;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
  size: number;
  color: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'customer' | 'admin';
  password?: string;
  addressBook?: Address;
}

export interface Address {
  fullName: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  size: number;
  color: string;
  imageUrl: string;
}

export interface Order {
  id: string;
  userId: string;
  customerName: string;
  customerEmail: string;
  orderDate: string;
  totalAmount: number;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  shippingAddress: Address;
  items: OrderItem[];
  paymentStatus: 'Paid' | 'Unpaid' | 'Refunded';
  estimatedDelivery: string;
}
