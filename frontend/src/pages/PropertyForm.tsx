import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { ArrowLeft, Save } from 'lucide-react';
import { propertyApi } from '../api/properties';
import { type CreatePropertyDto } from '../types/property';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

export function PropertyForm() {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEditMode = Boolean(id);
    const [loading, setLoading] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
    } = useForm<CreatePropertyDto>();

    useEffect(() => {
        if (isEditMode && id) {
            loadProperty(Number(id));
        }
    }, [isEditMode, id]);

    const loadProperty = async (propertyId: number) => {
        setLoading(true);
        try {
            const data = await propertyApi.getOne(propertyId);
            reset({
                ...data,
                // @ts-ignore
                status: data.status, // Type compatibility issue with enum/string
            });
        } catch (error) {
            console.error('Failed to load property', error);
            alert('載入失敗，找不到該物件');
            navigate('/properties');
        } finally {
            setLoading(false);
        }
    };

    const onSubmit = async (data: CreatePropertyDto) => {
        try {
            const payload = {
                ...data,
                size_ping: Number(data.size_ping),
                cost: Number(data.cost),
                imageUrl: data.imageUrl || undefined,
            };

            if (isEditMode && id) {
                await propertyApi.update(Number(id), payload);
            } else {
                await propertyApi.create(payload);
            }
            navigate('/properties');
        } catch (error: any) {
            console.error('Failed to save property', error);
            const errorMessage = error.response?.data?.message
                ? JSON.stringify(error.response.data.message)
                : error.message;
            alert(`${isEditMode ? '更新' : '新增'}失敗: ${errorMessage}`);
        }
    };

    if (loading) return <div>載入中...</div>;

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4">
                <Link
                    to="/properties"
                    className="rounded-full p-2 hover:bg-gray-100"
                >
                    <ArrowLeft className="h-6 w-6 text-gray-500" />
                </Link>
                <h1 className="text-2xl font-bold text-gray-900">
                    {isEditMode ? '編輯不動產' : '新增不動產'}
                </h1>
            </div>

            <div className="rounded-xl border bg-white p-8 shadow-sm">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid gap-6 md:grid-cols-2">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">
                                物件名稱
                            </label>
                            <input
                                {...register('title', { required: '請輸入物件名稱' })}
                                className="w-full rounded-lg border border-gray-200 p-2.5 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                placeholder="例如：信義區豪華公寓"
                            />
                            {errors.title && (
                                <p className="text-sm text-red-500">{errors.title.message}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">狀態</label>
                            <select
                                {...register('status')}
                                className="w-full rounded-lg border border-gray-200 p-2.5 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                            >
                                <option value="AVAILABLE">待租中</option>
                                <option value="RENTED">已出租</option>
                                <option value="MAINTENANCE">維修中</option>
                            </select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">國家</label>
                            <input
                                {...register('country', { required: '請輸入國家' })}
                                className="w-full rounded-lg border border-gray-200 p-2.5 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                defaultValue="Taiwan"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">城市</label>
                            <input
                                {...register('city', { required: '請輸入城市' })}
                                className="w-full rounded-lg border border-gray-200 p-2.5 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                placeholder="例如：台北市"
                            />
                        </div>

                        <div className="col-span-2 space-y-2">
                            <label className="text-sm font-medium text-gray-700">地址</label>
                            <input
                                {...register('address', { required: '請輸入地址' })}
                                className="w-full rounded-lg border border-gray-200 p-2.5 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                placeholder="完整地址"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">
                                坪數
                            </label>
                            <input
                                type="number"
                                step="0.01"
                                {...register('size_ping', { required: '請輸入坪數' })}
                                className="w-full rounded-lg border border-gray-200 p-2.5 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">
                                購入成本
                            </label>
                            <input
                                type="number"
                                {...register('cost', { required: '請輸入成本' })}
                                className="w-full rounded-lg border border-gray-200 p-2.5 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                            />
                        </div>

                        <div className="col-span-2 space-y-2">
                            <label className="text-sm font-medium text-gray-700">
                                圖片網址 (選填)
                            </label>
                            <input
                                {...register('imageUrl')}
                                className="w-full rounded-lg border border-gray-200 p-2.5 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                placeholder="https://..."
                            />
                        </div>
                    </div>

                    <div className="flex justify-end pt-4">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex items-center rounded-lg bg-blue-600 px-6 py-2.5 text-white hover:bg-blue-700 disabled:bg-blue-300"
                        >
                            <Save className="mr-2 h-4 w-4" />
                            {isSubmitting ? '儲存中...' : '儲存資料'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
