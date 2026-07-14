import { MongoClient } from 'mongodb';
 
let client: MongoClient | null = null;
let clientConnectPromise: Promise<MongoClient> | null = null;

export async function getExpensesCollection() {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri) {
    throw new Error('MONGODB_URI is required');
  }

  const databaseName = process.env.MONGODB_DB_NAME ?? 'expense_tracker';

  if (!client) {
    client = new MongoClient(mongoUri);
  }

  clientConnectPromise ??= client.connect();

  await clientConnectPromise;

  return client.db(databaseName).collection('expenses');
}
