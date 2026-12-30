# TradeX Dashboard

The TradeX dashboard is a React single-page application for exploring a sample trading portfolio. It includes a watchlist, portfolio summary, holdings, positions, funds, and a demo order ticket.

> **Educational demo:** TradeX does not connect to a brokerage, provide live market data, or execute real trades. Some screens use sample data.

## Features

- Portfolio views for the dashboard summary, holdings, positions, orders, funds, and apps.
- Watchlist charts and visual summaries built with Chart.js.
- Holdings loaded from the TradeX Express API.
- Demo buy orders submitted to the API's `POST /newOrder` endpoint.
- API server address configured per environment, so local and deployed setups can use different backends.

## Tech stack

- React 18 and React Router 6
- Create React App (`react-scripts`)
- Material UI and Material Icons
- Axios for API requests
- Chart.js and `react-chartjs-2`

## Requirements

- Node.js and npm (an active LTS release is recommended)
- The TradeX backend running locally or a compatible API deployment
- MongoDB for backend features that read or save database records

## Run locally

From the repository root, install the dashboard dependencies and create its local environment file:

```bash
cd dashboard
npm ci
```

Copy the example environment file to `.env` and adjust the API URL if needed:

```bash
cp .env.example .env
```

In PowerShell, use `Copy-Item .env.example .env`.

Start the backend in a separate terminal from the repository root:

```bash
cd backend
npm install
cp .env.example .env
npm start
```

Set `MONGO_URL` in `backend/.env` to your MongoDB connection string. In PowerShell, use `Copy-Item .env.example .env` instead of `cp` if needed. Keep real credentials in local `.env` files; do not commit them.

Then start the dashboard:

```bash
cd dashboard
npm start
```

Create React App serves the dashboard at `http://localhost:3000` when that port is available. If the landing site is already using port 3000, accept the prompt to use another port.

## Configuration

| Variable | Default | Purpose |
| --- | --- | --- |
| `REACT_APP_API_URL` | `http://localhost:3002` | Base URL for the TradeX API. Set this in `dashboard/.env` before starting or building the app. |

The value must be available at build time when creating a production bundle. This app uses Create React App, so only variables prefixed with `REACT_APP_` are exposed to the browser.

## Dashboard routes

| Path | View |
| --- | --- |
| `/` | Portfolio summary and watchlist |
| `/orders` | Orders view |
| `/holdings` | Holdings table and chart |
| `/positions` | Positions table |
| `/funds` | Funds summary |
| `/apps` | Apps view |

## API contract

The dashboard expects the backend described in the repository's root README.

| Method | Endpoint | Used for |
| --- | --- | --- |
| `GET` | `/allHoldings` | Fetch holdings for the holdings view |
| `POST` | `/newOrder` | Submit a demo buy order with `name`, `qty`, `price`, and `mode` |

## Useful commands

```bash
npm start       # Start the development server
npm run build   # Create an optimized production build
npm test        # Run the Create React App test runner
```

## Project structure

```text
dashboard/
├── public/              # HTML shell and static public files
├── src/
│   ├── components/      # Dashboard views and shared UI
│   ├── data/            # Sample portfolio and watchlist data
│   ├── api.js           # Shared API client configuration
│   ├── index.css        # Dashboard styles
│   └── index.js         # React entry point and router
├── .env.example         # Local API URL template
└── package.json         # Scripts and dependencies
```

## Related documentation

See the [repository README](../README.md) for the full TradeX architecture and backend setup.
