# Elem

A full-stack demo shop for skincare and home scent. Visitors can browse, review and order products, and admins can manage the catalogue, customers and orders.

**[See the live shop](https://elem-shop.onrender.com)**. It runs on free hosting, so the products can take about a minute to appear on the first visit.

**Django REST Framework · PostgreSQL · React 19 · TypeScript · Redux Toolkit · MUI 9 · Playwright**

![Home page with four product categories](docs/screenshots/home.jpg)

## Features

- **Shop:** categories, search, top-rated products and customer reviews
- **Checkout:** saved cart, delivery details, order summary and order history
- **Admin:** edit products and upload images, manage users, and mark orders as paid or delivered
- **Every screen size:** each page has a phone layout

No real payments are taken. An admin marks orders as paid.

| Product | Category |
|---|---|
| ![Product page](docs/screenshots/product.jpg) | ![Category page](docs/screenshots/category.jpg) |

| Home | Product | Cart |
|---|---|---|
| ![Home page on a phone](docs/screenshots/phone-home.jpg) | ![Product page on a phone](docs/screenshots/phone-product.jpg) | ![Cart on a phone](docs/screenshots/phone-cart.jpg) |

![Product list in the admin pages](docs/screenshots/admin.jpg)

## Worth a look in the code

- **Orders that can't be tampered with or oversold.** The server ignores prices sent by the browser, and locks the products while it checks stock. A test places two orders for the last item at the same time. See [order_views.py](server/base/views/order_views.py) and [tests.py](server/base/tests.py).
- **A small design system.** Colours and type live in [theme](client/src/theme), general building blocks in [ui](client/src/ui) and shop features in [components](client/src/components). [Lint rules](client/eslint.config.js) keep styling out of the pages and shop code out of the design system.
- **Browser tests of the real thing.** Playwright runs the production build against a real API, from registering to seeing the finished order. See [checkout.spec.ts](client/e2e/checkout.spec.ts).
- **Checks on every pull request.** [CI](.github/workflows/ci.yml) runs the server tests on Postgres, the linter, the type checker and the browser tests, then builds and starts the server image.

## Run it locally

You need Python 3.11 and Node 22. The local setup uses SQLite, so there is no database to install.

**1. Start the API**

```sh
cd server
python3.11 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
export DJANGO_SETTINGS_MODULE=backend.settings_local
python manage.py migrate
python manage.py seed_demo
python manage.py runserver
```

**2. Start the client** in a second terminal

```sh
cd client
npm ci
VITE_API_URL=http://localhost:8000/api npm run dev
```

Open http://localhost:5173.

To use the admin pages, run `python manage.py createsuperuser` in the `server` terminal, with an email address as the username, and log in on the shop.

## Run the tests

```sh
# Server, with the environment from step 1
cd server && python manage.py test

# Client
cd client && npm run lint && npm run test:e2e
```

The browser tests need Google Chrome. They start their own servers with a separate database.

## Project structure

```
client/          React client
  src/theme/     colours, type and categories
  src/ui/        design system
  src/components/ shop features
  src/pages/     one file per page
  src/store/     Redux state and API calls
  e2e/           browser tests
server/          Django API
  backend/       settings and routes
  base/          models, views, tests and demo products
render.yaml      hosting setup
```

## Deployment

The shop is set up to run for free on Render, Neon and Cloudinary. See [DEPLOY.md](DEPLOY.md).
