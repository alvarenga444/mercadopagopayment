import { Worker } from '@temporalio/worker';

export async function processCreditCardPayment(payment) {
  console.log('💰 Processando pagamento:', payment);

  // Simula uma chamada externa (ex: Mercado Pago)
  await new Promise((resolve) => setTimeout(resolve, 3000));

  console.log(`✅ Pagamento ${payment.id} de R$${payment.amount} concluído com sucesso.`);
  return { status: 'APPROVED', transactionId: `TX-${payment.id}` };
}

async function run() {
  const worker = await Worker.create({
    workflowsPath: require.resolve('../workflows/payment.workflow'),
    activities: { processCreditCardPayment },
    taskQueue: 'payment-queue',
  });

  console.log('🚀 Worker Temporal iniciado. Ouvindo fila: payment-queue');
  await worker.run();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
