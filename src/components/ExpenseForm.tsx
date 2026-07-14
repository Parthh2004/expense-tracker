import { FormEvent } from 'react';

type ExpenseFormProps = {
  item: string;
  amount: string;
  onItemChange: (value: string) => void;
  onAmountChange: (value: string) => void;
  onSubmit: () => void;
};

export default function ExpenseForm({
  item,
  amount,
  onItemChange,
  onAmountChange,
  onSubmit,
}: ExpenseFormProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <div className="field-group">
        <label htmlFor="item">Grocery or item</label>
        <input
          id="item"
          type="text"
          value={item}
          onChange={(event) => onItemChange(event.target.value)}
          placeholder="Milk, rice, phone bill..."
        />
      </div>

      <div className="field-group">
        <label htmlFor="amount">Rupee spent</label>
        <input
          id="amount"
          type="number"
          min="0"
          step="1"
          value={amount}
          onChange={(event) => onAmountChange(event.target.value)}
          placeholder="Enter amount"
        />
      </div>

      <button type="submit" className="add-button">
        Add
      </button>
    </form>
  );
}