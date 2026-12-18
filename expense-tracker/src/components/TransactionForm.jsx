import { useEffect, useState } from 'react';

const categories = ['Food', 'Travel', 'Shopping', 'Bills', 'Health', 'Salary', 'Other'];

function todayDate() {
  return new Date().toLocaleDateString('en-CA');
}

function TransactionForm({ onSave, editing, onCancel }) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense');
  const [category, setCategory] = useState('Food');
  const [date, setDate] = useState(todayDate());
  const [error, setError] = useState('');

  useEffect(() => {
    if (editing) {
      setTitle(editing.title);
      setAmount(editing.amount);
      setType(editing.type);
      setCategory(editing.category);
      setDate(editing.date || editing.createdAt.slice(0, 10));
      setError('');
    }
  }, [editing]);

  function resetForm() {
    setTitle('');
    setAmount('');
    setType('expense');
    setCategory('Food');
    setDate(todayDate());
    setError('');
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) {
      setError('Title likho, jaise Chai ya Salary.');
      return;
    }
    if (!amount || Number(amount) <= 0) {
      setError('Amount 0 se zyada hona chahiye.');
      return;
    }
    onSave({ title: title.trim(), amount: Number(amount), type, category, date });
    resetForm();
  }

  function handleCancel() {
    resetForm();
    onCancel();
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>{editing ? 'Transaction edit karo' : 'Naya transaction'}</h2>

      <div className="type-toggle">
        <button
          type="button"
          className={type === 'expense' ? 'expense active' : 'expense'}
          onClick={() => setType('expense')}
        >
          Expense
        </button>
        <button
          type="button"
          className={type === 'income' ? 'income active' : 'income'}
          onClick={() => setType('income')}
        >
          Income
        </button>
      </div>

      <input
        type="text"
        placeholder="Title (jaise Chai)"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <div className="form-row">
        <input
          type="number"
          min="1"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        {categories.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

      {error && <p className="form-error">{error}</p>}

      <div className="form-row">
        <button type="submit">{editing ? 'Update' : 'Add'}</button>
        {editing && (
          <button type="button" className="cancel" onClick={handleCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default TransactionForm;