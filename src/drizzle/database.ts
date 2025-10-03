import { drizzle } from 'drizzle-orm/node-postgres';
import { Client } from 'pg';
import * as schema from './schema';

const client = new Client({
  connectionString:
    process.env.DATABASE_URL ||
    'postgres://postgres:postgres@localhost:5432/checkout_base',
});

let isConnected = false;

const connectToDatabase = async (): Promise<void> => {
  if (!isConnected) {
    try {
      await client.connect();
      isConnected = true;
      console.log('Connected to PostgreSQL database');
    } catch (error) {
      console.error('Failed to connect to database:', error);
      throw error;
    }
  }
};

export const db = drizzle(client, { schema });

export const closeConnection = async (): Promise<void> => {
  if (isConnected) {
    try {
      await client.end();
      isConnected = false;
      console.log('Database connection closed');
    } catch (error) {
      console.error('Error closing database connection:', error);
    }
  }
};

export const ensureConnection = async (): Promise<void> => {
  await connectToDatabase();
};
