import { proxyActivities } from '@temporalio/workflow';
import type * as activities from '../workers/payment.worker';

// Define as atividades do worker e o timeout máximo
const { processCreditCardPayment } = proxyActivities<typeof activities>({
  startToCloseTimeout: '2 minutes',
});

export interface PaymentWorkflowInput {
  id: string;
  cpf: string;
  description: string;
  amount: number;
  paymentMethod: string;
}

export async function paymentWorkflow(payment: PaymentWorkflowInput) {
  console.log(`💳 Workflow iniciado para pagamento ${payment.id}`);
  await processCreditCardPayment(payment);
  console.log(`✅ Pagamento ${payment.id} concluído`);
}
