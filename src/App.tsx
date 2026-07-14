import { useEffect, useMemo, useState } from 'react';
import ExpenseForm from './components/ExpenseForm';
import ExpenseHistory from './components/ExpenseHistory';
import { ExpenseEntry } from './types';

const API_BASE = '/api/expenses';

export default function App() {
  const [item, setItem] = useState('');
  const [amount, setAmount] = useState('');
  const [entries, setEntries] = useState<ExpenseEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    let isActive = true;

    fetch(API_BASE)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to load expenses');
        }

        return response.json() as Promise<ExpenseEntry[]>;
      })
      .then((savedEntries) => {
        if (isActive) {
          setEntries(savedEntries);
        }
      })
      .catch((error) => {
        console.error('Failed to load expenses from MongoDB API', error);
        if (isActive) {
          setErrorMessage('Could not load expense history. Check the server and MongoDB connection.');
        }
      })
      .finally(() => {
        if (isActive) {
          setIsLoading(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, []);

  const totalSpent = useMemo(
    () => entries.reduce((sum, entry) => sum + entry.amount, 0),
    [entries],
  );

  const handleAddExpense = async () => {
    const trimmedItem = item.trim();
    const parsedAmount = Number(amount);

    if (!trimmedItem || Number.isNaN(parsedAmount) || parsedAmount <= 0) {
      return;
    }

    const newEntry: ExpenseEntry = {
      id: crypto.randomUUID(),
      item: trimmedItem,
      amount: parsedAmount,
      createdAt: new Date().toISOString(),
    };

    try {
      const response = await fetch(API_BASE, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newEntry),
      });

      if (!response.ok) {
        throw new Error('Failed to save expense');
      }

      const savedEntry = (await response.json()) as ExpenseEntry;
      setEntries((currentEntries) => [savedEntry, ...currentEntries]);
      setItem('');
      setAmount('');
      setErrorMessage('');
    } catch (error) {
      console.error('Failed to save expense to MongoDB API', error);
      setErrorMessage('Could not save the expense. Make sure the API server and MongoDB are running.');
    }
  };

  return (
    <main className="app-shell">
      <section className="hero-card">
        <p className="eyebrow">Expense Tracker</p>
        <h1>Track groceries and daily spending in one simple list.</h1>
        <p className="hero-copy">
          Add an item name and the rupee amount, then save it to your history.
        </p>
        <p className="hero-copy">Data is now stored in MongoDB through the API server.</p>
        {errorMessage ? <p className="hero-error">{errorMessage}</p> : null}

        <div className="summary-strip">
          <div>
            <span>Total entries</span>
            <strong>{entries.length}</strong>
          </div>
          <div>
            <span>Total spent</span>
            <strong>Rs. {totalSpent.toFixed(0)}</strong>
          </div>
        </div>
      </section>

      <section className="content-grid">
        <ExpenseForm
          item={item}
          amount={amount}
          onItemChange={setItem}
          onAmountChange={setAmount}
          onSubmit={handleAddExpense}
        />
        <ExpenseHistory entries={entries} isLoading={isLoading} />
      </section>
    </main>
  );
}