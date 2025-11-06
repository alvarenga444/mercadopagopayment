import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNumber, IsString, Matches } from 'class-validator';
import { IsCPF } from '../../../shared/utils/cpf-validator';

export enum PaymentMethod {
  PIX = 'PIX',
  CREDIT_CARD = 'CREDIT_CARD',
}

export class CreatePaymentDto {
  @ApiProperty({ example: '12345678901', description: 'CPF do cliente (11 dígitos)' })
  @IsString()
  @Matches(/^\d{11}$/, { message: 'CPF deve conter 11 dígitos' })
  @IsCPF({ message: 'CPF inválido. Informe um CPF válido.' })
  cpf!: string;

  @ApiProperty({ example: 'Compra de produto X' })
  @IsString()
  description!: string;

  @ApiProperty({ example: 150.75 })
  @IsNumber()
  amount!: number;

  @ApiProperty({ enum: PaymentMethod, example: PaymentMethod.PIX })
  @IsEnum(PaymentMethod)
  paymentMethod!: PaymentMethod;
}
