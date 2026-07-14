import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import { WithId } from 'mongodb';
import { getExpensesCollection } from './db.js';

type ExpenseDocument = {
  item: string;
  amount: number;
  createdAt: string;
};

dotenv.config();

const app = express();
const port = Number(process.env.PORT ?? 3001);

app.use(cors());
app.use(express.json());

app.get('/api/expenses', async (_request, response) => {
  try {
    const collection = await getExpensesCollection();
    const expenses = await collection
      .find({})
      .sort({ createdAt: -1 })
      .toArray() as WithId<ExpenseDocument>[];

    response.json(
      expenses.map((expense) => ({
        id: expense._id.toString(),
        item: expense.item,
        amount: expense.amount,
        createdAt: expense.createdAt,
      })),
    );
  } catch (error) {
    console.error('Failed to load expenses', error);
    response.status(500).json({ message: 'Failed to load expenses' });
  }
});

app.post('/api/expenses', async (request, response) => {
  try {
    const { item, amount, createdAt } = request.body as {
      item?: string;
      amount?: number;
      createdAt?: string;
    };

    if (!item || typeof amount !== 'number' || amount <= 0 || !createdAt) {
      return response.status(400).json({ message: 'Invalid expense payload' });
    }

    const collection = await getExpensesCollection();
    const insertResult = await collection.insertOne({
      item,
      amount,
      createdAt,
    });

    response.status(201).json({
      id: insertResult.insertedId.toString(),
      item,
      amount,
      createdAt,
    });
  } catch (error) {
    console.error('Failed to save expense', error);
    response.status(500).json({ message: 'Failed to save expense' });
  }
});

app.listen(port, () => {
  console.log(`Expense API running on http://localhost:${port}`);
});