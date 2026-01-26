import { IsString, IsEmail, IsPhoneNumber } from 'class-validator';

export class CreateAgentDto {
    @IsString()
    name: string;

    @IsEmail()
    email: string;

    @IsString()
    phone: string;
}
