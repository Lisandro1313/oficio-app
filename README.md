# Oficio

Demo of a directory of tradespeople in La Plata, Argentina: bricklayers, electricians, plumbers, gas fitters and painters. Search by need, trade or area, look at past jobs and their cost, and fill in a quote request. The interface is in Spanish.

![Home, search and quote request](docs/capturas.png)

> **This is a demo with sample data.** The people, jobs, prices and reviews are made up. There are no accounts or payments, and quote requests are neither sent nor stored.

## What works

- **Search** in plain words: "pierde agua el termotanque en Tolosa" becomes plumbing in Tolosa, and the page says what it understood.
- **Filters** by trade, area and licence. They live in the URL, so a search can be shared.
- **Area map**: a sketch of the city with its diagonals. Each area is a link with its number of results.
- **Profiles, jobs and teams**, each on its own page.
- **Quote request** checked on the server. It rejects phone numbers and emails, and returns a summary.
- **Saved profiles**, kept only in the browser.

Search and the quote request also work without JavaScript.

## Stack

Next.js 16 (App Router, Server Components, Server Actions), React 19, TypeScript and Tailwind CSS 4. Tests use Node's built-in test runner.

## Run it

Needs Node 22.18 or later.

```bash
npm install
npm run dev     # http://localhost:3000
npm test
npm run build
```

The build downloads the fonts from Google Fonts, so it needs an internet connection.

## Where things are

```
src/
├── app/               one folder per page
│   └── presupuesto/   form and server action
├── components/        map, cards, search form
└── lib/
    ├── data.ts        sample data and lists of trades and areas
    ├── buscar.ts      search and filters
    └── pedido.ts      quote request validation
tests/
```

## Security

- URL and form values are checked against fixed lists on the server.
- Headers: Content-Security-Policy, `nosniff`, Referrer-Policy and Permissions-Policy. The CSP allows inline scripts because Next.js needs them on static pages.

## Photos

Illustrative only; they do not show the jobs described.

| File | Credit |
|---|---|
| `t1.jpg` | Sheep"R"Us, CC BY-NC-ND |
| `t2.jpg` | Howard County Library System, CC BY-NC-ND |
| `t5.jpg` | European Union in Ukraine, CC BY-SA |
| `t3.jpg`, `t4.jpg`, `t6.jpg` | Unsplash |
