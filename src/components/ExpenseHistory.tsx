import { ExpenseEntry } from '../types';

type ExpenseHistoryProps = {
  entries: ExpenseEntry[];
  isLoading: boolean;
};

export default function ExpenseHistory({ entries, isLoading }: ExpenseHistoryProps) {
  return (
    <section className="history-panel">
      <div className="panel-header">
        <h2>History</h2>
        <span>{entries.length} saved</span>
      </div>

      {isLoading ? (
        <p className="empty-state">Loading expenses from MongoDB...</p>
      ) : entries.length === 0 ? (
        <p className="empty-state">No expenses added yet.</p>
      ) : (
        <ul className="history-list">
          {entries.map((entry) => (
            <li key={entry.id} className="history-item">
              <div>
                <strong>{entry.item}</strong>
                <p>{new Date(entry.createdAt).toLocaleString()}</p>
              </div>
              <span>Rs. {entry.amount.toFixed(0)}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}