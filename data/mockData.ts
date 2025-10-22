
import { User, Product, Order, UserType } from '../types';

export const mockUsers: { [key: string]: User } = {
  farmer1: {
    id: 'user-farmer-1',
    name: 'أحمد المصري',
    type: UserType.Farmer,
    avatarUrl: 'https://i.pravatar.cc/150?u=farmer1',
    location: 'الدقهلية, مصر'
  },
  farmer2: {
    id: 'user-farmer-2',
    name: 'فاطمة الزهراء',
    type: UserType.Farmer,
    avatarUrl: 'https://i.pravatar.cc/150?u=farmer2',
    location: 'القنيطرة, المغرب'
  },
  trader1: {
    id: 'user-trader-1',
    name: 'شركة الوادي للتجارة',
    type: UserType.Trader,
    avatarUrl: 'https://i.pravatar.cc/150?u=trader1',
    location: 'الرياض, السعودية'
  },
};

export const mockProducts: Product[] = [
  {
    id: 'prod-1',
    name: 'طماطم عضوية',
    category: 'خضروات',
    farmer: mockUsers.farmer1,
    price: 5.50,
    unit: 'كجم',
    quantity: 500,
    imageUrl: 'https://picsum.photos/seed/tomatoes/400/300',
    description: 'طماطم عضوية طازجة من مزارعنا، مزروعة بدون كيماويات.',
    rating: 4.8,
    reviews: 120,
  },
  {
    id: 'prod-2',
    name: 'زيت زيتون بكر',
    category: 'زيوت',
    farmer: mockUsers.farmer2,
    price: 80.00,
    unit: 'لتر',
    quantity: 100,
    imageUrl: 'https://picsum.photos/seed/oliveoil/400/300',
    description: 'زيت زيتون بكر ممتاز معصور على البارد، غني بالنكهة والفوائد الصحية.',
    rating: 4.9,
    reviews: 250,
  },
  {
    id: 'prod-3',
    name: 'خيار بلدي',
    category: 'خضروات',
    farmer: mockUsers.farmer1,
    price: 3.25,
    unit: 'كجم',
    quantity: 800,
    imageUrl: 'https://picsum.photos/seed/cucumber/400/300',
    description: 'خيار بلدي طازج ومقرمش، مثالي للسلطات.',
    rating: 4.6,
    reviews: 85,
  },
  {
    id: 'prod-4',
    name: 'تمور سكري',
    category: 'فواكه مجففة',
    farmer: mockUsers.farmer2,
    price: 45.00,
    unit: 'كجم',
    quantity: 300,
    imageUrl: 'https://picsum.photos/seed/dates/400/300',
    description: 'أجود أنواع التمور السكرية، مذاق حلو طبيعي.',
    rating: 4.9,
    reviews: 310,
  },
   {
    id: 'prod-5',
    name: 'برتقال أبو سرة',
    category: 'فواكه',
    farmer: mockUsers.farmer1,
    price: 8.00,
    unit: 'كجم',
    quantity: 1200,
    imageUrl: 'https://picsum.photos/seed/oranges/400/300',
    description: 'برتقال أبو سرة عالي الجودة، غني بفيتامين سي.',
    rating: 4.7,
    reviews: 150,
  },
  {
    id: 'prod-6',
    name: 'زعفران أصلي',
    category: 'توابل',
    farmer: mockUsers.farmer2,
    price: 150.00,
    unit: 'جرام',
    quantity: 20,
    imageUrl: 'https://picsum.photos/seed/saffron/400/300',
    description: 'زعفران أصلي من أفضل المصادر، يضيف نكهة ولونًا رائعًا.',
    rating: 5.0,
    reviews: 95,
  },
];

export const mockFarmerProducts: Product[] = mockProducts.filter(p => p.farmer.id === mockUsers.farmer1.id);

export const mockTraderOrders: Order[] = [
    {
        id: 'order-1',
        product: mockProducts[1],
        quantity: 10,
        totalPrice: 800.00,
        status: 'تم التسليم',
        orderDate: '2024-05-15',
    },
    {
        id: 'order-2',
        product: mockProducts[0],
        quantity: 50,
        totalPrice: 275.00,
        status: 'في الشحن',
        orderDate: '2024-05-28',
    },
    {
        id: 'order-3',
        product: mockProducts[3],
        quantity: 20,
        totalPrice: 900.00,
        status: 'قيد المعالجة',
        orderDate: '2024-06-01',
    },
];
