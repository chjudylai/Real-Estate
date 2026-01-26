import api from './axios';
import { type Property, type CreatePropertyDto } from '../types/property';

export const propertyApi = {
    getAll: async () => {
        const response = await api.get<Property[]>('/properties');
        return response.data;
    },

    getOne: async (id: number) => {
        const response = await api.get<Property>(`/properties/${id}`);
        return response.data;
    },

    create: async (data: CreatePropertyDto) => {
        const response = await api.post<Property>('/properties', data);
        return response.data;
    },

    update: async (id: number, data: Partial<CreatePropertyDto>) => {
        const response = await api.patch<Property>(`/properties/${id}`, data);
        return response.data;
    },

    delete: async (id: number) => {
        await api.delete(`/properties/${id}`);
    },
};
