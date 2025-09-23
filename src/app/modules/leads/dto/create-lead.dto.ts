import { IsEmail, IsNotEmpty, IsPhoneNumber, IsString } from 'class-validator';

export class CreateLeadDto {
  @IsString({ message: () => 'Escreva um Nome Válido.' })
  @IsNotEmpty({ message: () => 'O Nome é obrigatório.' })
  name: string;

  @IsEmail({}, { message: () => 'Escreva um Email Válido.' })
  @IsNotEmpty({ message: () => 'O Email é obrigatório.' })
  email: string;

  @IsPhoneNumber('BR', {
    message: () => 'Escreva um Telefone Válido.',
  })
  phone: string;
}
