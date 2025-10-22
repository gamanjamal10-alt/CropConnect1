
export enum UserType {
  Farmer = 'FARMER',
  Trader = 'TRADER',
  Logistics = 'LOGISTICS',
}

export interface User {
  id: string;
  name: string;
  type: UserType;
  avatarUrl: string;
  location: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  farmer: User;
  price: number;
  unit: string;
  quantity: number;
  imageUrl: string;
  description: string;
  rating: number;
  reviews: number;
}

export interface Order {
  id: string;
  product: Product;
  quantity: number;
  totalPrice: number;
  status: 'قيد المعالجة' | 'في الشحن' | 'تم التسليم' | 'ملغي';
  orderDate: string;
}
