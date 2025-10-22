
import React from 'react';

const StatCard: React.FC<{ title: string; value: string; change: string; isPositive: boolean }> = ({ title, value, change, isPositive }) => (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <div className="mt-2 flex items-baseline">
            <p className="text-3xl font-bold text-gray-900">{value}</p>
            <p className={`ms-2 flex items-baseline text-sm font-semibold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                {isPositive ? (
                    <svg className="w-4 h-4 self-center me-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.293 7.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 5.414V16a1 1 0 11-2 0V5.414L6.707 7.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                ) : (
                    <svg className="w-4 h-4 self-center me-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M14.707 12.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 14.586V4a1 1 0 112 0v10.586l2.293-2.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                )}
                {change}
            </p>
        </div>
    </div>
);


export const Dashboard: React.FC = () => {
  return (
    <div className="p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard title="إجمالي المبيعات (هذا الشهر)" value="125,000 ريال" change="+12.5%" isPositive={true} />
            <StatCard title="الطلبات الجديدة" value="82" change="+3" isPositive={true} />
            <StatCard title="المنتجات النشطة" value="45" change="-2" isPositive={false} />
            <StatCard title="تقييم المزرعة" value="4.8 / 5" change="+0.1" isPositive={true} />
        </div>
        
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">الطلبات الأخيرة</h3>
            <div className="overflow-x-auto">
                 <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">رقم الطلب</th>
                            <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">المنتج</th>
                            <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">الحالة</th>
                            <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">الإجمالي</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        <tr>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#1024</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">طماطم عضوية (50 كجم)</td>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">قيد المعالجة</span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">275.00 ريال</td>
                        </tr>
                        <tr>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#1023</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">زيت زيتون بكر (10 لتر)</td>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">في الشحن</span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">800.00 ريال</td>
                        </tr>
                        <tr>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#1022</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">تمور سكري (20 كجم)</td>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">تم التسليم</span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">900.00 ريال</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
  );
};
