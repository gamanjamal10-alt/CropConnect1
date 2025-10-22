
import React, { useState } from 'react';
import { Product } from '../types';
import { mockProducts } from '../data/mockData';

const ProductCard: React.FC<{ product: Product }> = ({ product }) => (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden group transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
        <div className="relative">
            <img className="h-48 w-full object-cover" src={product.imageUrl} alt={product.name} />
            <div className="absolute top-2 left-2 bg-green-600 text-white text-xs font-bold px-2 py-1 rounded">{product.category}</div>
        </div>
        <div className="p-5">
            <h3 className="text-lg font-semibold tracking-tight text-gray-900">{product.name}</h3>
            <p className="text-sm text-gray-500 mt-1">بواسطة: {product.farmer.name}</p>
            <div className="flex items-center mt-2.5 mb-5">
                {[...Array(5)].map((_, i) => (
                    <svg key={i} className={`w-4 h-4 ${i < Math.round(product.rating) ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                ))}
                <span className="bg-green-100 text-green-800 text-xs font-semibold me-2 px-2.5 py-0.5 rounded ms-3">{product.rating.toFixed(1)}</span>
            </div>
            <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-gray-900">{product.price.toFixed(2)} ريال / {product.unit}</span>
                <a href="#" className="text-white bg-green-600 hover:bg-green-700 focus:ring-4 focus:outline-none focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center">أضف للطلب</a>
            </div>
        </div>
    </div>
);


export const ProductList: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [category, setCategory] = useState('all');

    const filteredProducts = mockProducts
        .filter(p => searchTerm === '' || p.name.includes(searchTerm) || p.farmer.name.includes(searchTerm))
        .filter(p => category === 'all' || p.category === category);
    
    const categories = ['all', ...Array.from(new Set(mockProducts.map(p => p.category)))];

    return (
        <div className="p-6">
            <div className="bg-white p-4 rounded-lg border border-gray-200 mb-6 flex items-center gap-4">
                <div className="relative flex-grow">
                     <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                        <svg className="w-5 h-5 text-gray-500" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd"></path></svg>
                    </div>
                    <input 
                        type="text" 
                        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-green-500 focus:border-green-500 block w-full ps-10 p-2.5" 
                        placeholder="ابحث عن منتج أو مزارع..."
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                    />
                </div>
                <div>
                     <select 
                        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-green-500 focus:border-green-500 block w-full p-2.5"
                        value={category}
                        onChange={e => setCategory(e.target.value)}
                     >
                        {categories.map(cat => (
                            <option key={cat} value={cat}>{cat === 'all' ? 'كل الفئات' : cat}</option>
                        ))}
                    </select>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
};
