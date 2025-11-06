import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaService } from './infra/database/prisma.service';
import { PaymentModule } from './modules/payments/payment.module';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), PaymentModule],
  providers: [PrismaService],
})
export class AppModule {}
