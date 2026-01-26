import { IsString, IsEmail, IsPhoneNumber } from 'class-validator';

export class CreateTenantDto {
    @IsString()
    name: string;

    @IsEmail()
    email: string;

    @IsString()
    phone: string;
}
