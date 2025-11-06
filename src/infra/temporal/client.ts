import { Connection, WorkflowClient } from '@temporalio/client';

export class TemporalClient {
  private static client: WorkflowClient;

  static async getInstance() {
    if (!TemporalClient.client) {
      const connection = await Connection.connect({
        address: 'localhost:7233', // conexão com o Temporal Server
      });

      TemporalClient.client = new WorkflowClient({
        connection,
        namespace: 'default',
      });
    }

    return TemporalClient.client;
  }
}
