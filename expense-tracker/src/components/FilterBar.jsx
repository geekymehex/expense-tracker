const categories = ['All', 'Food', 'Travel', 'Shopping', 'Bills', 'Health', 'Salary', 'Other'];

function FilterBar({ filter, setFilter, search, setSearch, sortBy, setSortBy }) {
  return (
    <div>
      <div className="toolbar">
        <input
          className="search-input"
          type="text"
          placeholder="Title se search karo..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="newest">Newest pehle</option>
          <option value="oldest">Oldest pehle</option>
          <option value="high">Amount: zyada se kam</option>
          <option value="low">Amount: kam se zyada</option>
        </select>
      </div>

      <div className="filter-bar">
        {categories.map((c) => (
          <button
            key={c}
            className={filter === c ? 'active' : ''}
            onClick={() => setFilter(c)}
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}

export default FilterBar;