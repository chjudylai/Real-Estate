import { IsBoolean, IsDateString, IsNumber, IsOptional } from 'class-validator';

export class CreateLeaseDto {
    @IsNumber()
    propertyId: number;

    @IsNumber()
    tenantId: number;

    @IsOptional()
    @IsNumber()
    agentId?: number;

    @IsDateString()
    startDate: string;

    @IsDateString()
    endDate: string;

    @IsNumber()
    deposit: number;

    @IsNumber()
    monthlyRent: number;

    @IsOptional()
    @IsBoolean()
    isActive?: boolean;
}
