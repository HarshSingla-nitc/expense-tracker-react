# Expense Tracker

A full-stack personal expense tracking web application built with **React**, **Vite**, **Tailwind CSS**, **Express**, and **MongoDB**. Users can create an account, sign in with session-based authentication, and add, view, edit, and delete their personal expenses.

## Features

- **User Authentication**: Sign up, log in, and log out using `express-session` cookies and `bcrypt` password hashing.
- **Add Expenses**: Record expenses with a title, amount (₹), category (`Food`, `Travel`, `Shopping`, `Bills`, `Entertainment`, `Other`), date, and optional description.
- **View & Manage Expenses**: View all personal expenses on the dashboard with a live expense count.
- **Edit & Delete**: Update existing expense details inline in the form or delete expenses, protected by server-side ownership checks.
- **Responsive Design**: Clean, responsive interface styled with Tailwind CSS v4.

## Tech Stack

- **Frontend**: React 19, Vite 8, React Router DOM 7, Tailwind CSS 4
- **Backend**: Node.js (ES Modules), Express 4, `express-session`, `bcrypt`, `cors`
- **Database**: MongoDB with Mongoose 9
- **Tooling**: ESLint 10, Nodemon

## Project Structure

```text
expense-tracker-react/
├── backend/
│   ├── models/
│   │   ├── Expense.js          # Mongoose Expense schema
│   │   └── User.js             # Mongoose User schema
│   └── server.js               # Express API server & session configuration
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── ExpenseCard.jsx     # Expense item card with edit/delete actions
│   │   ├── ExpenseForm.jsx     # Form for creating and editing expenses
│   │   ├── ExpenseList.jsx     # Fetches and renders user expenses
│   │   └── Navbar.jsx          # Navigation bar with logout button
│   ├── App.jsx                 # Client-side routes (/, /login, /signup, /dashboard)
│   ├── Dashboard.jsx           # Main dashboard view
│   ├── Login.jsx               # Login page
│   ├── Signup.jsx              # Registration page
│   ├── index.css               # Tailwind CSS entrypoint
│   └── main.jsx                # Application root
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- [MongoDB](https://www.mongodb.com/) running locally on `mongodb://127.0.0.1:27017/expense`

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/HarshSingla-nitc/expense-tracker-react.git
   cd expense-tracker-react
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

### Running Locally

1. Start the backend server (runs on `http://localhost:5000`):

   ```bash
   npx nodemon backend/server.js
   ```

   Or without nodemon:

   ```bash
   node backend/server.js
   ```

2. In a separate terminal, start the frontend development server (runs on `http://localhost:5173`):

   ```bash
   npm run dev
   ```

3. Open `http://localhost:5173` in your browser.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the frontend for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

## API Endpoints

All expense endpoints require an active user session (`connect.sid` cookie).

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/signup` | Register a new user (`name`, `email`, `password`, `confirmPassword`) |
| `POST` | `/api/login` | Authenticate user and initialize session (`email`, `password`) |
| `POST` | `/api/logout` | Destroy active session and clear cookie |
| `GET` | `/api/expenses` | Get all expenses for the logged-in user |
| `POST` | `/api/expenses` | Create a new expense |
| `PUT` | `/api/expenses/:id` | Update an expense owned by the logged-in user |
| `DELETE` | `/api/expenses/:id` | Delete an expense owned by the logged-in user |
