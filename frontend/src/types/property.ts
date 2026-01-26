export type PropertyStatus = 'AVAILABLE' | 'RENTED' | 'MAINTENANCE';

export interface Property {
    id: number;
    title: string;
    country: string;
    city: string;
    address: string;
    size_ping: number;
    cost: number;
    status: PropertyStatus;
    createdAt: string;
    updatedAt: string;
    imageUrl?: string;
}

export interface CreatePropertyDto {
    title: string;
    country: string;
    city: string;
    address: string;
    size_ping: number;
    cost: number;
    status: PropertyStatus;
    imageUrl?: string;
}
