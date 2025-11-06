import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional } from 'class-validator';

export class PaymentNotificationDto {
  @ApiProperty({ example: '7dfb1b73-bb6b-4a39-b4cd-7d52ccf89123' })
  @IsString()
  id!: string;

  @ApiProperty({ example: 'PAID', required: false })
  @IsOptional()
  @IsString()
  status?: string;

  @ApiProperty({ example: 'payment', required: false })
  @IsOptional()
  @IsString()
  topic?: string;

  @ApiProperty({ example: '7dfb1b73-bb6b-4a39-b4cd-7d52ccf89123', required: false })
  @IsOptional()
  @IsString()
  external_reference?: string;
}
