
import React from 'react';
import { User, UserType } from '../types';
import { DashboardIcon } from './icons/DashboardIcon';
import { ProductIcon } from './icons/ProductIcon';
import { OrderIcon } from './icons/OrderIcon';
import { LogisticsIcon } from './icons/LogisticsIcon';

interface SidebarProps {
  currentUser: User;
  activeView: string;
  setActiveView: (view: string) => void;
}

const NavItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => (
  <li>
    <a
      href="#"
      onClick={(e) => { e.preventDefault(); onClick(); }}
      className={`flex items-center p-3 rounded-lg text-gray-900 transition-colors duration-200 ${isActive ? 'bg-green-100 text-green-800' : 'hover:bg-gray-100'}`}
    >
      {icon}
      <span className="ms-3">{label}</span>
    </a>
  </li>
);

export const Sidebar: React.FC<SidebarProps> = ({ currentUser, activeView, setActiveView }) => {
  const isFarmer = currentUser.type === UserType.Farmer;
  const isTrader = currentUser.type === UserType.Trader;

  return (
    <aside className="w-64 bg-white border-e border-gray-200 h-screen fixed top-0 start-0 pt-16 flex flex-col">
      <div className="p-4">
        <h2 className="text-2xl font-bold text-green-700">AgriLink</h2>
        <p className="text-sm text-gray-500">سوق المزارعين العالمي</p>
      </div>
      <div className="flex-grow p-4">
        <ul className="space-y-2 font-medium">
          <NavItem 
            icon={<DashboardIcon className="w-6 h-6" />}
            label="لوحة التحكم"
            isActive={activeView === 'dashboard'}
            onClick={() => setActiveView('dashboard')}
          />
          <NavItem 
            icon={<ProductIcon className="w-6 h-6" />}
            label="تصفح المنتجات"
            isActive={activeView === 'products'}
            onClick={() => setActiveView('products')}
          />
          {isFarmer && (
            <NavItem 
              icon={<ProductIcon className="w-6 h-6" />}
              label="منتجاتي"
              isActive={activeView === 'my-products'}
              onClick={() => setActiveView('my-products')}
            />
          )}
          {isTrader && (
             <NavItem 
              icon={<OrderIcon className="w-6 h-6" />}
              label="طلباتي"
              isActive={activeView === 'my-orders'}
              onClick={() => setActiveView('my-orders')}
            />
          )}
          <NavItem 
            icon={<LogisticsIcon className="w-6 h-6" />}
            label="الخدمات اللوجستية"
            isActive={activeView === 'logistics'}
            onClick={() => setActiveView('logistics')}
          />
        </ul>
      </div>
       <div className="p-4 border-t border-gray-200 mt-auto">
         <div className="flex items-center">
            <img className="w-10 h-10 rounded-full" src={currentUser.avatarUrl} alt={currentUser.name} />
            <div className="ms-3">
              <p className="text-sm font-semibold text-gray-800">{currentUser.name}</p>
              <p className="text-xs text-gray-500">{currentUser.location}</p>
            </div>
         </div>
       </div>
    </aside>
  );
};
