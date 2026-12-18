import { useEffect, useState } from 'react';
import Header from './components/Header';
import BalanceCard from './components/BalanceCard';
import TransactionForm from './components/TransactionForm';
import FilterBar from './components/FilterBar';
import TransactionList from './components/TransactionList';
import Chart from './components/Chart';
import useLocalStorage from './hooks/useLocalStorage';

function App() {
  const [transactions, setTransactions] = useLocalStorage('transactions', []);
  const [theme, setTheme] = useLocalStorage('theme', 'light');
  const [filter, setFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  function handleSave(data) {
    if (editing) {
      setTransactions(
        transactions.map((t) => (t.id === editing.id ? { ...t, ...data } : t))
      );
      setEditing(null);
    } else {
      const newItem = {
        id: Date.now(),
        createdAt: new Date().toISOString(),
        ...data,
      };
      setTransactions([newItem, ...transactions]);
    }
  }

  function handleDelete(id) {
    if (!window.confirm('Is transaction ko delete karna hai?')) return;
    setTransactions(transactions.filter((t) => t.id !== id));
    if (editing && editing.id === id) setEditing(null);
  }

  function handleEdit(transaction) {
    setEditing(transaction);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleClearAll() {
    if (window.confirm('Saare transactions delete ho jayenge. Pakka?')) {
      setTransactions([]);
      setEditing(null);
    }
  }

  function handleExport() {
    const rows = [['Title', 'Amount', 'Type', 'Category', 'Date']];
    transactions.forEach((t) => {
      rows.push([
        t.title.replace(/,/g, ' '),
        t.amount,
        t.type,
        t.category,
        t.date || t.createdAt.slice(0, 10),
      ]);
    });
    const csv = rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'expense-tracker.csv';
    link.click();
    URL.revokeObjectURL(url);
  }

  const visible = transactions
    .filter((t) => filter === 'All' || t.category === filter)
    .filter((t) => typeFilter === 'all' || t.type === typeFilter)
    .filter((t) => t.title.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      const dateA = new Date(a.date || a.createdAt);
      const dateB = new Date(b.date || b.createdAt);
      if (sortBy === 'oldest') return dateA - dateB;
      if (sortBy === 'high') return b.amount - a.amount;
      if (sortBy === 'low') return a.amount - b.amount;
      return dateB - dateA;
    });

  return (
    <div className="app">
      <Header theme={theme} setTheme={setTheme} />
      <BalanceCard
        transactions={transactions}
        typeFilter={typeFilter}
        setTypeFilter={setTypeFilter}
      />
      <TransactionForm
        onSave={handleSave}
        editing={editing}
        onCancel={() => setEditing(null)}
      />
      <Chart
        transactions={transactions}
        onSelect={(name) => setFilter(filter === name ? 'All' : name)}
      />
      <FilterBar
        filter={filter}
        setFilter={setFilter}
        search={search}
        setSearch={setSearch}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />
      <TransactionList
        transactions={visible}
        onDelete={handleDelete}
        onEdit={handleEdit}
      />
      {transactions.length > 0 && (
        <div className="tools">
          <button onClick={handleExport}>Export CSV</button>
          <button className="danger" onClick={handleClearAll}>Delete all</button>
        </div>
      )}
    </div>
  );
}

export default App;