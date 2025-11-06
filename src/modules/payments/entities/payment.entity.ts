import { Payment as PaymentModel } from '@prisma/client';

export class PaymentEntity implements PaymentModel {
  id!: string;
  cpf!: string;
  description!: string;
  amount!: number;
  paymentMethod!: string;
  status!: string;
  createdAt!: Date;
  updatedAt!: Date;
}
