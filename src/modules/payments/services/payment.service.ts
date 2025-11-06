import { Injectable, NotFoundException } from '@nestjs/common';
import { TemporalClient } from '../../../infra/temporal/client';
import { v4 as uuid } from 'uuid';
import { paymentWorkflow, PaymentWorkflowInput } from '../../../infra/temporal/workflows/payment.workflow';
import { PaymentRepository } from '../repositories/payment.repository';
import { Payment } from '@prisma/client';
import { PaymentNotificationDto } from '../dtos/payment-notification.dto';

@Injectable()
export class PaymentService {
  constructor(private readonly repo: PaymentRepository) {}

  async createPayment(data: Omit<PaymentWorkflowInput, 'id'>): Promise<Payment> {
    const id = uuid();
    const client = await TemporalClient.getInstance();
  
    // Cria no banco como PENDING
    const payment = await this.repo.create({
      cpf: data.cpf,
      description: data.description,
      amount: data.amount,
      paymentMethod: data.paymentMethod,
      status: 'PENDING',
    });
  
    // Dispara o workflow Temporal
    await client.start(paymentWorkflow, {
      args: [{ id, ...data }],
      taskQueue: 'payment-queue',
      workflowId: `payment-${id}`,
    });
  
    return payment;
  }

  async findPayment(id: string): Promise<Payment> {
    const payment = await this.repo.findById(id);
    if (!payment) throw new NotFoundException(`Pagamento ${id} não encontrado`);
    return payment;
  }

  async listPayments(filter: { cpf?: string; paymentMethod?: string }): Promise<Payment[]> {
    return this.repo.listAll(filter);
  }

  async updateStatus(id: string, status: string): Promise<Payment> {
    return this.repo.updateStatus(id, status);
  }

  async handleNotification(notification: PaymentNotificationDto) {
    const { id, status } = notification;
  
    console.log('🔔 Notificação recebida do Mercado Pago:', notification);
  
    const payment = await this.repo.findById(id);
  
    if (!payment) {
      console.warn(`Pagamento ${id} não encontrado.`);
      return { message: 'Pagamento não encontrado' };
    }
  
    const updated = await this.repo.updateStatus(id, status?.toUpperCase() ?? 'PENDING');
  
    console.log(`✅ Pagamento ${id} atualizado para ${updated.status}`);
    return updated;
  }
}
