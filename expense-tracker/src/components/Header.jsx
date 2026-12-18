function Header({ theme, setTheme }) {
  return (
    <header className="header">
      <div>
        <h1>Expense Tracker</h1>
        <p>Apne kharche ka hisab rakho</p>
      </div>
      <button
        className="theme-btn"
        onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      >
        {theme === 'light' ? 'Dark mode' : 'Light mode'}
      </button>
    </header>
  );
}

export default Header;