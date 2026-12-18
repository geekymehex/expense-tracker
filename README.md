# Expense Tracker

A clean and responsive expense tracker built with **React** and **Vite**. Add your income and expenses, filter and search them, see where your money goes in a category chart, and switch between light and dark mode. All data is saved in the browser, so nothing is lost on refresh.

[![Live Demo] -> https://expense-tracker-mu-six-63.vercel.app/
![React](https://img.shields.io/badge/React-19-61dafb?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646cff?style=for-the-badge&logo=vite&logoColor=white)

**Live demo:** https://expense-tracker-mu-six-63.vercel.app/

![Expense Tracker Screenshot](<img width="1920" height="1020" alt="Screenshot 2026-12-19 015225" src="https://github.com/user-attachments/assets/9cb9937e-cfd4-4a3c-94ae-29486c402ff8" />
)

## Features

- Add income and expense transactions with a title, amount, category and date
- Edit and delete any transaction (with a delete confirmation)
- Live **Balance**, **Income** and **Expense** totals
- Click the **Income** or **Expense** card to filter the list by type
- Filter by category, search by title, and sort by date or amount
- Category-wise **pie chart** of expenses; click a slice to filter the list
- **Dark mode** and light mode, remembered between visits
- **Export to CSV** and a **Delete all** option
- Data saved in `localStorage`, no backend or login needed
- Fully responsive, works on mobile and desktop

## Tech Stack

| Area | Tools |
| --- | --- |
| Framework | React (with Hooks) |
| Build tool | Vite |
| Language | JavaScript (ES6+) |
| Charts | Recharts |
| Styling | Plain CSS with CSS variables |
| Storage | Browser localStorage |
| Hosting | Vercel |

## Getting Started

You need [Node.js](https://nodejs.org/) (LTS version) installed.

```bash
# 1. Clone the repository
git clone https://github.com/geekymehex/expense-tracker.git

# 2. Go to the project folder
cd expense-tracker

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open the link shown in the terminal (usually `http://localhost:5173`).

Other useful commands:

```bash
npm run build     # create a production build
npm run preview   # preview the production build locally
```

## Project Structure

```
expense-tracker/
  src/
    components/
      Header.jsx
      BalanceCard.jsx
      TransactionForm.jsx
      TransactionList.jsx
      TransactionItem.jsx
      FilterBar.jsx
      Chart.jsx
    hooks/
      useLocalStorage.js
    App.jsx
    App.css
    main.jsx
  index.html
  package.json
```

## How It Works

- `App.jsx` holds the main state (transactions, filters, search, sort, theme) and passes it down to the components as props.
- `useLocalStorage.js` is a custom hook that works like `useState` but also saves the value in `localStorage`, so data stays after a refresh.
- `Chart.jsx` groups the expenses by category and draws the pie chart with Recharts.
- Theme colors are CSS variables, so switching to dark mode only changes one attribute on the page.

## What I Learned

- Building a full React app with components, props and state
- Using `useState` and `useEffect`, and writing a custom hook
- Lifting state up and conditional rendering
- Filtering, searching and sorting lists with array methods
- Saving data in `localStorage`
- Drawing charts with Recharts
- Responsive layouts and dark mode with CSS variables
- Pushing code to GitHub and deploying on Vercel

## Future Improvements

- Monthly budget with a warning when it is crossed
- Month-wise income vs expense chart
- Custom categories
- Optional login and cloud sync

## Author

**Mehefuj Mondol**

- GitHub: [@geekymehex](https://github.com/geekymehex)
- LinkedIn: [mehefuj-mondol](https://linkedin.com/in/mehefuj-mondol)

If you like this project, please give it a star on GitHub.
