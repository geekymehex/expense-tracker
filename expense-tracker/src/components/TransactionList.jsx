import TransactionItem from './TransactionItem';

function TransactionList({ transactions, onDelete, onEdit }) {
  if (transactions.length === 0) {
    return <p className="empty">Abhi koi transaction nahi hai.</p>;
  }

  return (
    <>
      <p className="count">
        {transactions.length} transaction{transactions.length > 1 ? 's' : ''}
      </p>
      <ul className="list">
        {transactions.map((t) => (
          <TransactionItem
            key={t.id}
            transaction={t}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}
      </ul>
    </>
  );
}

export default TransactionList;