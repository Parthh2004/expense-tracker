# Expense Tracker

React + TypeScript expense tracker with a MongoDB-backed API.

## Features

- Add an item name and rupee amount.
- Save every expense to MongoDB.
- View saved history instantly in the app.
- See total entries and total spent.

## Setup

1. Install Node.js if it is not already installed.
2. Start MongoDB locally or use MongoDB Atlas.
3. Create a file named `.env` in the project root.
4. Add these values to `.env`:

```env
MONGODB_URI=mongodb://127.0.0.1:27017
MONGODB_DB_NAME=expense_tracker
PORT=3001
```

## Run

Install dependencies once:

```bash
npm install
```

Start the full project:

```bash
npm run dev
```

The client opens in Vite and the API server runs on port `3001`.

## Build

```bash
npm run build
```

## Notes

- The client talks to the API at `/api/expenses`.
- The API server connects to MongoDB using `MONGODB_URI`.
- If PowerShell blocks `npm`, use `cmd /c` from the project folder.