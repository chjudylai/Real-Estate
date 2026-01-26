import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit, User, FileText, Briefcase } from 'lucide-react';
import { propertyApi } from '../api/properties';
import { format } from 'date-fns';

interface PropertyDetailData {
    id: number;
    title: string;
    description?: string;
    address: string;
    city: string;
    country: string;
    price: number;
    size_ping: number;
    bedrooms: number;
    bathrooms: number;
    cost: number;
    status: string;
    imageUrl?: string;
    leases: {
        id: number;
        startDate: string;
        endDate: string;
        monthlyRent: number;
        deposit: number;
        isActive: boolean;
        tenant: {
            id: number;
            name: string;
            email: string;
            phone: string;
        };
        agent?: {
            id: number;
            name: string;
            email: string;
            phone: string;
        };
    }[];
}

const statusMap: Record<string, { label: string; color: string }> = {
    AVAILABLE: { label: '待租中', color: 'bg-green-100 text-green-800' },
    RENTED: { label: '已出租', color: 'bg-blue-100 text-blue-800' },
    MAINTENANCE: { label: '維修中', color: 'bg-yellow-100 text-yellow-800' },
};

export function PropertyDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [property, setProperty] = useState<PropertyDetailData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) return;
        loadProperty(Number(id));
    }, [id]);

    const loadProperty = async (propertyId: number) => {
        try {
            const data = await propertyApi.getOne(propertyId);
            // @ts-ignore
            setProperty(data);
        } catch (error) {
            console.error('Failed to load property', error);
            alert('找不到該物件資料');
            navigate('/properties');
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div>載入中...</div>;
    if (!property) return null;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link to="/properties" className="rounded-full p-2 hover:bg-gray-100">
                        <ArrowLeft className="h-6 w-6 text-gray-500" />
                    </Link>
                    <h1 className="text-2xl font-bold text-gray-900">{property.title}</h1>
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${statusMap[property.status]?.color}`}>
                        {statusMap[property.status]?.label ?? property.status}
                    </span>
                </div>
                <Link
                    to={`/properties/${property.id}/edit`}
                    className="flex items-center rounded-lg bg-white border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-50"
                >
                    <Edit className="mr-2 h-4 w-4" />
                    編輯物件
                </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Info */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white rounded-xl border shadow-sm p-6 space-y-4">
                        <h2 className="text-lg font-semibold flex items-center">
                            基本資料
                        </h2>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <p className="text-sm text-gray-500">地點</p>
                                <p className="font-medium">{property.city}, {property.country}</p>
                                <p className="text-sm text-gray-400">{property.address}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">坪數</p>
                                <p className="font-medium">{property.size_ping} 坪</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">購入成本</p>
                                <p className="font-medium">${property.cost.toLocaleString()}</p>
                            </div>
                        </div>
                        {property.imageUrl && (
                            <div className="mt-4 aspect-video w-full overflow-hidden rounded-lg bg-gray-100">
                                <img src={property.imageUrl} alt={property.title} className="h-full w-full object-cover" />
                            </div>
                        )}
                    </div>

                    {/* Lease & Tenant History */}
                    <div className="bg-white rounded-xl border shadow-sm p-6">
                        <h2 className="text-lg font-semibold mb-4 flex items-center">
                            <FileText className="mr-2 h-5 w-5 text-gray-500" />
                            租約與房客紀錄
                        </h2>
                        {property.leases && property.leases.length > 0 ? (
                            <div className="space-y-6">
                                {property.leases.map((lease) => (
                                    <div key={lease.id} className="border-b last:border-0 pb-6 last:pb-0">
                                        <div className="flex justify-between items-start mb-2">
                                            <div>
                                                <p className="font-medium text-blue-600">
                                                    {format(new Date(lease.startDate), 'yyyy/MM/dd')} - {format(new Date(lease.endDate), 'yyyy/MM/dd')}
                                                </p>
                                                <p className="text-sm text-gray-500">
                                                    月租: ${lease.monthlyRent.toLocaleString()} / 押金: ${lease.deposit.toLocaleString()}
                                                </p>
                                            </div>
                                            {lease.isActive && (
                                                <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">有效合約</span>
                                            )}
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3 bg-gray-50 p-4 rounded-lg">
                                            <div className="flex items-start gap-3">
                                                <User className="h-5 w-5 text-gray-400 mt-0.5" />
                                                <div>
                                                    <p className="text-sm font-medium">房客: {lease.tenant.name}</p>
                                                    <p className="text-xs text-gray-500">{lease.tenant.email}</p>
                                                    <p className="text-xs text-gray-500">{lease.tenant.phone}</p>
                                                </div>
                                            </div>
                                            {lease.agent && (
                                                <div className="flex items-start gap-3">
                                                    <Briefcase className="h-5 w-5 text-gray-400 mt-0.5" />
                                                    <div>
                                                        <p className="text-sm font-medium">經辦仲介: {lease.agent.name}</p>
                                                        <p className="text-xs text-gray-500">{lease.agent.email}</p>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-gray-500 text-center py-4">目前沒有租約紀錄</p>
                        )}
                    </div>
                </div>

                {/* Sidebar Info (Stats or Actions) */}
                <div className="space-y-6">
                    <div className="bg-white rounded-xl border shadow-sm p-6">
                        <h3 className="font-semibold text-gray-900 mb-4">快速操作</h3>
                        <div className="space-y-2">
                            <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-50 text-sm font-medium text-gray-700">
                                建立新租約
                            </button>
                            <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-50 text-sm font-medium text-gray-700">
                                登記維修
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
