import { useEffect, useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { propertyApi } from '../api/properties';
import { type Property } from '../types/property';
import { cn } from '../lib/utils';

const statusMap: Record<string, { label: string; color: string }> = {
    AVAILABLE: { label: '待租中', color: 'bg-green-100 text-green-800' },
    RENTED: { label: '已出租', color: 'bg-blue-100 text-blue-800' },
    MAINTENANCE: { label: '維修中', color: 'bg-yellow-100 text-yellow-800' },
};

export function PropertyList() {
    const [properties, setProperties] = useState<Property[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadProperties();
    }, []);

    const loadProperties = async () => {
        try {
            const data = await propertyApi.getAll();
            setProperties(data);
        } catch (error) {
            console.error('Failed to load properties', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div>載入中...</div>;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-gray-900">不動產管理</h1>
                <Link
                    to="/properties/new"
                    className="flex items-center rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                >
                    <Plus className="mr-2 h-4 w-4" />
                    新增不動產
                </Link>
            </div>

            <div className="rounded-xl border bg-white shadow-sm">
                <div className="border-b px-6 py-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="搜尋物件..."
                            className="w-full rounded-lg border border-gray-200 p-2.5 pl-10 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50 text-gray-500">
                            <tr>
                                <th className="px-6 py-4 font-medium">物件名稱</th>
                                <th className="px-6 py-4 font-medium">地點</th>
                                <th className="px-6 py-4 font-medium">坪數</th>
                                <th className="px-6 py-4 font-medium">成本</th>
                                <th className="px-6 py-4 font-medium">狀態</th>
                                <th className="px-6 py-4 font-medium">建立日期</th>
                                <th className="px-6 py-4 font-medium">操作</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 border-t border-gray-100">
                            {properties.map((property) => (
                                <tr key={property.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 font-medium text-gray-900">
                                        <Link
                                            to={`/properties/${property.id}`}
                                            className="hover:text-blue-600 hover:underline"
                                        >
                                            {property.title}
                                        </Link>
                                    </td>
                                    <td className="px-6 py-4 text-gray-500">
                                        {property.city}, {property.country}
                                    </td>
                                    <td className="px-6 py-4 text-gray-500">
                                        {property.size_ping} 坪
                                    </td>
                                    <td className="px-6 py-4 text-gray-500">
                                        ${property.cost.toLocaleString()}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span
                                            className={cn(
                                                'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
                                                statusMap[property.status]?.color
                                            )}
                                        >
                                            {statusMap[property.status]?.label ?? property.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-gray-500">
                                        {format(new Date(property.createdAt), 'yyyy/MM/dd')}
                                    </td>
                                    <td className="px-6 py-4">
                                        <Link
                                            to={`/properties/${property.id}/edit`}
                                            className="text-blue-600 hover:text-blue-800"
                                        >
                                            編輯
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
