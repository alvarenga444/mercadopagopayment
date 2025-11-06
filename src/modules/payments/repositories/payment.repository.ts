import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../infra/database/prisma.service';
import { PaymentEntity } from '../entities/payment.entity';
import { CreatePaymentDto } from '../dtos/create-payment.dto';
import { Payment } from '@prisma/client';

@Injectable()
export class PaymentRepository {
  constructor(private prisma: PrismaService) {}

  async create(data: {
    cpf: string;
    description: string;
    amount: number;
    paymentMethod: string;
    status?: string;
  }): Promise<Payment> {
    return this.prisma.payment.create({
      data: {
        cpf: data.cpf,
        description: data.description,
        amount: data.amount,
        paymentMethod: data.paymentMethod,
        status: data.status ?? 'PENDING',
      },
    });
  }

  async updateStatus(id: string, status: string): Promise<PaymentEntity> {
    return this.prisma.payment.update({ where: { id }, data: { status } });
  }

  async findById(id: string): Promise<PaymentEntity | null> {
    return this.prisma.payment.findUnique({ where: { id } });
  }

  async listAll(filter?: Partial<Payment>): Promise<Payment[]> {
    return this.prisma.payment.findMany({
      where: {
        cpf: filter?.cpf,
        paymentMethod: filter?.paymentMethod,
      },
      orderBy: { createdAt: 'desc' },
    });
  }
}
