import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const COLORS = ['#6366f1', '#22c55e', '#f59e0b', '#ef4444', '#06b6d4', '#a855f7', '#ec4899'];

function Chart({ transactions, onSelect }) {
  const expenses = transactions.filter((t) => t.type === 'expense');

  const totals = {};
  expenses.forEach((t) => {
    totals[t.category] = (totals[t.category] || 0) + t.amount;
  });

  const data = Object.keys(totals).map((key) => ({ name: key, value: totals[key] }));

  if (data.length === 0) return null;

  return (
    <div className="chart">
      <h2>Category wise kharcha</h2>
      <p className="hint">Kisi slice pe click karo, list us category se filter ho jayegi.</p>
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={55}
            outerRadius={95}
            paddingAngle={3}
            onClick={(entry) => onSelect(entry.name)}
            style={{ cursor: 'pointer' }}
          >
            {data.map((entry, i) => (
              <Cell key={entry.name} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => '₹' + value} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default Chart;