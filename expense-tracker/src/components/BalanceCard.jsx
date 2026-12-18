function BalanceCard({ transactions, typeFilter, setTypeFilter }) {
  const income = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = income - expense;

  function pick(value) {
    setTypeFilter(typeFilter === value ? 'all' : value);
  }

  function handleKey(e, value) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      pick(value);
    }
  }

  return (
    <div className="balance-card">
      <div
        className={typeFilter === 'all' ? 'box clickable active' : 'box clickable'}
        role="button"
        tabIndex={0}
        onClick={() => setTypeFilter('all')}
        onKeyDown={(e) => handleKey(e, 'all')}
      >
        <h3>Balance</h3>
        <p className={balance >= 0 ? 'green' : 'red'}>₹{balance.toLocaleString('en-IN')}</p>
        <small>Sab dikhao</small>
      </div>
      <div
        className={typeFilter === 'income' ? 'box clickable active' : 'box clickable'}
        role="button"
        tabIndex={0}
        onClick={() => pick('income')}
        onKeyDown={(e) => handleKey(e, 'income')}
      >
        <h3>Income</h3>
        <p className="green">₹{income.toLocaleString('en-IN')}</p>
        <small>Sirf income dikhao</small>
      </div>
      <div
        className={typeFilter === 'expense' ? 'box clickable active' : 'box clickable'}
        role="button"
        tabIndex={0}
        onClick={() => pick('expense')}
        onKeyDown={(e) => handleKey(e, 'expense')}
      >
        <h3>Expense</h3>
        <p className="red">₹{expense.toLocaleString('en-IN')}</p>
        <small>Sirf expense dikhao</small>
      </div>
    </div>
  );
}

export default BalanceCard;