# Crave — Food Ordering App

A React + Redux Toolkit food ordering demo using Vite, Tailwind CSS v4, Axios, React Router, Lucide icons and SweetAlert2.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build

```bash
npm run build
```

## Features

- Fetches recipe data from DummyJSON using Axios and `createAsyncThunk`
- Search by dish name or cuisine
- Filter by meal type
- Add food to cart
- Increase/decrease quantity and remove items
- Calculate subtotal, demo delivery fee and total
- Simulated checkout and order history

## Notes

DummyJSON Recipes is a recipe/demo API, not a restaurant inventory API. The project adds illustrative prices to recipes because the API does not provide menu prices. Checkout is simulated; no payment or real delivery is processed. Cart and order state are held in Redux memory and reset on a full page reload.
