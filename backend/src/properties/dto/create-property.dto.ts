import { IsString, IsNumber, IsEnum, IsOptional, IsUrl } from 'class-validator';

export class CreatePropertyDto {
    @IsString()
    title: string;

    @IsString()
    country: string;

    @IsString()
    city: string;

    @IsString()
    address: string;

    @IsNumber()
    size_ping: number;

    @IsNumber()
    cost: number;

    @IsString()
    @IsEnum(['AVAILABLE', 'RENTED', 'MAINTENANCE'])
    status: string;

    @IsOptional()
    @IsUrl()
    imageUrl?: string;
}
