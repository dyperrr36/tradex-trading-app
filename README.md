# TradeX

TradeX is an educational stock trading and portfolio dashboard built with React, Express, and MongoDB. It includes a landing site, a portfolio dashboard, and a small API for holdings, positions, and orders.

> TradeX is a demo project. It is not a brokerage and does not connect to a broker or place real trades.

## Features

- Landing pages for home, products, pricing, about, signup, and support.
- Dashboard views for portfolio summary, holdings, positions, orders, funds, and a watchlist.
- REST API backed by MongoDB for reading holdings and positions and saving orders.
- Separate React applications for the public landing site and the trading dashboard.

## Technology

- **Frontend:** React 18, React Router, Create React App
- **Dashboard:** React 18, Material UI, Chart.js, Axios
- **Backend:** Node.js, Express, Mongoose
- **Database:** MongoDB

## Repository layout

```text
backend/    Express API, Mongoose models and schemas
dashboard/  Portfolio dashboard React app
frontend/   Public landing site React app
```

See [dashboard/README.md](dashboard/README.md) for dashboard-specific setup, configuration, routes, and API details.

## Requirements

- Node.js and npm
- A MongoDB instance, local or hosted

## Run locally

Install each package's dependencies once:

```bash
cd backend && npm install
cd ../frontend && npm install
cd ../dashboard && npm install
```

Create `backend/.env` using the example file and set `MONGO_URL` to your MongoDB connection string:

```bash
cp backend/.env.example backend/.env
```

On Windows PowerShell, use `Copy-Item backend/.env.example backend/.env` instead. Keep the real connection string in `.env`; it is ignored by Git.

Run each app in a separate terminal from the repository root:

```bash
cd backend
npm start
```

```bash
cd frontend
npm start
```

```bash
cd dashboard
npm start
```

The API listens on `http://localhost:3002`. The landing site uses the default React development port, `http://localhost:3000`; the dashboard uses the next available port, usually `http://localhost:3001`.

## API

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/allHoldings` | Return holdings from MongoDB |
| `GET` | `/allPositions` | Return positions from MongoDB |
| `POST` | `/newOrder` | Save an order with `name`, `qty`, `price`, and `mode` fields |

The dashboard currently sends API requests to `http://localhost:3002`.

## Images and assets

Image files and screenshots are intentionally excluded from this repository. The root `.gitignore` ignores common image formats so they are not added accidentally.

## Security

Do not commit `.env` files, access tokens, database credentials, or other secrets. Start from `backend/.env.example` and use your own MongoDB connection string locally.
