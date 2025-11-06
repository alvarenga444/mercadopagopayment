import { Module } from '@nestjs/common';
import { PaymentController } from './controllers/payment.controller';
import { PaymentService } from './services/payment.service';
import { PaymentRepository } from './repositories/payment.repository';
import { PrismaService } from '../../infra/database/prisma.service';
import { TemporalClient } from '../../infra/temporal/client';

@Module({
  controllers: [PaymentController],
  providers: [PaymentService, PaymentRepository, PrismaService, TemporalClient],
})
export class PaymentModule {}
