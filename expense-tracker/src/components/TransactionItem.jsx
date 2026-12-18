function TransactionItem({ transaction, onDelete, onEdit }) {
  const { id, title, amount, type, category, date, createdAt } = transaction;
  const shownDate = new Date(date || createdAt).toLocaleDateString('en-IN');

  return (
    <li className={`item ${type}`}>
      <div>
        <strong>{title}</strong>
        <small>
          <span className="badge">{category}</span>
          {shownDate}
        </small>
      </div>
      <div className="right">
        <span>{type === 'income' ? '+' : '-'}₹{amount.toLocaleString('en-IN')}</span>
        <button onClick={() => onEdit(transaction)}>Edit</button>
        <button className="delete" onClick={() => onDelete(id)}>Delete</button>
      </div>
    </li>
  );
}

export default TransactionItem;