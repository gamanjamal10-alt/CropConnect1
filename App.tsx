
import React, { useState, useMemo } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { ProductList } from './components/ProductList';
import { FarmerProducts } from './components/FarmerProducts';
import { TraderOrders } from './components/TraderOrders';
import { mockUsers } from './data/mockData';
import { User, UserType } from './types';

const viewTitles: { [key: string]: string } = {
    'dashboard': 'لوحة التحكم',
    'products': 'تصفح المنتجات',
    'my-products': 'منتجاتي',
    'my-orders': 'طلباتي',
    'logistics': 'الخدمات اللوجستية',
};

// A placeholder component for views that are not yet implemented
const Placeholder: React.FC<{ title: string }> = ({ title }) => (
    <div className="p-6 flex items-center justify-center h-full">
        <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-700">{title}</h2>
            <p className="text-gray-500 mt-2">هذه الميزة قيد التطوير حاليًا.</p>
        </div>
    </div>
);

export default function App() {
    // This state would typically come from an auth context
    const [currentUser, setCurrentUser] = useState<User>(mockUsers.farmer1); 
    const [activeView, setActiveView] = useState('dashboard');
    
    // Simple user switcher for demo purposes
    const toggleUserType = () => {
        setCurrentUser(currentUser.type === UserType.Farmer ? mockUsers.trader1 : mockUsers.farmer1);
        setActiveView('dashboard');
    }

    const CurrentView = useMemo(() => {
        switch(activeView) {
            case 'dashboard': return <Dashboard />;
            case 'products': return <ProductList />;
            case 'my-products': return currentUser.type === UserType.Farmer ? <FarmerProducts /> : <Placeholder title={viewTitles[activeView]}/>;
            case 'my-orders': return currentUser.type === UserType.Trader ? <TraderOrders /> : <Placeholder title={viewTitles[activeView]}/>;
            case 'logistics': return <Placeholder title={viewTitles[activeView]} />;
            default: return <Dashboard />;
        }
    }, [activeView, currentUser]);

    return (
        <div className="min-h-screen bg-gray-50">
            <Sidebar 
                currentUser={currentUser}
                activeView={activeView} 
                setActiveView={setActiveView} 
            />
            
            <div className="ms-64">
                <Header title={viewTitles[activeView] || 'AgriLink'}/>
                
                {/* Demo button to switch user type */}
                <div className="fixed top-20 end-6 z-50">
                    <button 
                        onClick={toggleUserType}
                        className="bg-green-600 text-white px-4 py-2 rounded-lg shadow-md hover:bg-green-700 transition-colors"
                    >
                       تبديل إلى {currentUser.type === UserType.Farmer ? 'تاجر' : 'مزارع'}
                    </button>
                </div>


                <main className="pt-16">
                   {CurrentView}
                </main>
            </div>
        </div>
    );
}
