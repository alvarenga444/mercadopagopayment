import { ApiProperty } from '@nestjs/swagger';
import { IsEnum } from 'class-validator';

export enum PaymentStatus {
  PENDING = 'PENDING',
  PROCESSING = 'PROCESSING',
  PAID = 'PAID',
  FAILED = 'FAILED',
}

export class UpdatePaymentDto {
  @ApiProperty({ enum: PaymentStatus, example: 'PAID', required: false })
  @IsEnum(PaymentStatus)
  status?: PaymentStatus;
}