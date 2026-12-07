# SyncCraft — Product Inventory Manager

SyncCraft is a full-stack product inventory management application. It provides a dashboard for browsing and managing an inventory catalogue, with user registration and JWT-based authentication. Visitors can view products without signing in; creating, updating, and deleting products requires an authenticated account.


## Features

- Register and log in with an email address and password.
- Browse products in table or grid layouts.
- Search products by name or SKU.
- Filter products by category.
- Sort and paginate product results.
- Create, edit, and delete products when authenticated.
- View product stock quantities and low-stock indicators.
- Responsive interface with light and dark themes.
- API request validation and consistent success/error responses.

## Technology stack

| Area | Technologies |
|---|---|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS |
| Client data and forms | TanStack Query, Axios, React Hook Form, Zod |
| Backend | Node.js 20+, Express 4, TypeScript |
| Database | MongoDB with Mongoose |
| Authentication | JSON Web Tokens (JWT), bcryptjs |
| Backend validation | Zod |
| Security and logging | Helmet, CORS, express-rate-limit, express-mongo-sanitize, HPP, Pino |

## Requirements

Install the following before running the project:

- **Node.js 20 or later** (npm is included with Node.js).
- **MongoDB**, either a local MongoDB server or a MongoDB Atlas database.
- Git (optional, if cloning the repository).

Check your installed versions:

```bash
node --version
npm --version
```

## Project structure

```text
SyncCraft/
├── client/
│   ├── src/
│   │   ├── api/              # Axios client and API functions
│   │   ├── components/       # Reusable UI, layout, and product components
│   │   ├── context/          # Authentication, theme, and toast contexts
│   │   ├── hooks/            # Product and UI hooks
│   │   ├── lib/              # Constants, schemas, formatting, and helpers
│   │   ├── pages/            # Application pages
│   │   └── types/            # Frontend TypeScript types
│   ├── .env.example
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── config/           # Environment and database configuration
│   │   ├── constants/        # Product categories and sorting constants
│   │   ├── controllers/      # HTTP request handlers
│   │   ├── data/             # Sample product data
│   │   ├── middleware/       # Authentication, validation, security, and errors
│   │   ├── models/           # Mongoose Product and User models
│   │   ├── repositories/     # Database access
│   │   ├── routes/           # API route definitions
│   │   ├── services/         # Application business logic
│   │   ├── types/            # Backend TypeScript types
│   │   ├── utils/            # API responses, JWT, errors, and logging
│   │   ├── validators/       # Zod request schemas
│   │   ├── app.ts            # Express application configuration
│   │   └── server.ts         # Server startup
│   ├── .env.example
│   └── package.json
│
└── README.md
```

## Installation and setup

Run the commands from the project root unless a directory change is shown.

### 1. Get the project dependencies

If you cloned the repository:

```bash
git clone <repository-url>
cd SyncCraft
```

If you received the project as a ZIP file, extract it and open a terminal in the extracted `SyncCraft` folder.

### 2. Configure the backend

Move into the server directory and create your local environment file:

```bash
cd server
cp .env.example .env
```

On Windows Command Prompt, use `copy .env.example .env` instead of `cp`.

Edit `server/.env` and configure at least:

```env
MONGO_URI=mongodb://127.0.0.1:27017/craftsync_inventory
JWT_SECRET=replace-with-a-long-random-string-of-at-least-32-chars
```

- `MONGO_URI` must point to a reachable MongoDB database.
- `JWT_SECRET` must contain at least 32 characters. Use a unique, unpredictable value outside local development.

Install backend dependencies:

```bash
npm ci
```

### 3. Configure the frontend

Open a second terminal at the project root and move into the client directory:

```bash
cd client
cp .env.example .env
```

On Windows Command Prompt, use `copy .env.example .env`.

The default client configuration works with the backend running at `http://localhost:5000` through the Vite development proxy. You can keep the example values for a standard local setup.

Install frontend dependencies:

```bash
npm ci
```

## Environment variables

### Backend — `server/.env`

| Variable | Required | Default / example | Description |
|---|---|---|---|
| `NODE_ENV` | No | `development` | Runtime environment: `development` or `production`. |
| `PORT` | No | `5000` | Port used by the Express server. |
| `MONGO_URI` | Yes | `mongodb://127.0.0.1:27017/craftsync_inventory` | MongoDB connection string. |
| `JWT_SECRET` | Yes | No production default; minimum 32 characters | Secret used to sign and verify JWTs. |
| `JWT_EXPIRES_IN` | No | `1d` | JWT expiration duration. |
| `CORS_ORIGIN` | No | `http://localhost:5173` | Comma-separated list of allowed browser origins. The example file also includes the Vite preview origin. |
| `LOG_LEVEL` | No | `info` | Pino log level: `fatal`, `error`, `warn`, `info`, `debug`, `trace`, or `silent`. |
| `RATE_LIMIT_WINDOW_MS` | No | `900000` | General API rate-limit window in milliseconds (15 minutes). |
| `RATE_LIMIT_MAX` | No | `300` | Maximum general API requests per window. |
| `AUTH_RATE_LIMIT_MAX` | No | `20` | Maximum authentication requests per window. |
| `DEMO_ADMIN_EMAIL` | No | `admin@craftsync.dev` | Email used when creating/updating the seeded demo administrator. |
| `DEMO_ADMIN_PASSWORD` | No | Use the DEMO_ADMIN_PASSWORD configured in your environment. | Password used for the seeded demo administrator; minimum 8 characters. |

The backend validates environment variables at startup and exits if required configuration is invalid. `CORS_ORIGIN` accepts multiple comma-separated origins.

### Frontend — `client/.env`

| Variable | Required | Default / example | Description |
|---|---|---|---|
| `VITE_API_URL` | No | `/api` (when empty) | Base URL used by the Axios API client. Leave empty to use the relative `/api` path and Vite proxy. |
| `VITE_PROXY_TARGET` | No | `http://localhost:5000` | Backend target for Vite's `/api` development and preview proxy. |
| `VITE_DEMO_EMAIL` | No | `admin@craftsync.dev` | Email populated by the frontend demo-login option. Keep it aligned with `DEMO_ADMIN_EMAIL`. |
| `VITE_DEMO_PASSWORD` | No | Use the DEMO_ADMIN_PASSWORD configured in your environment. | Password populated by the frontend demo-login option. Keep it aligned with `DEMO_ADMIN_PASSWORD`. |

Only variables prefixed with `VITE_` are exposed to frontend code. Do not put private keys, database credentials, or the server's JWT secret in the client environment file.

## Running the application

Start MongoDB before starting the backend. Keep the backend and frontend running in separate terminals.

### Start the backend (development)

```bash
cd server
npm run dev
```

The API will be available at:

```text
http://localhost:5000
```

The development script uses `tsx watch` to restart the server when backend source files change.

### Start the frontend (development)

```bash
cd client
npm run dev
```

Open the URL printed by Vite, normally:

```text
http://localhost:5173
```

The Vite configuration proxies requests beginning with `/api` to `VITE_PROXY_TARGET`, which defaults to `http://localhost:5000`. For the usual local setup, the frontend can therefore use `/api` without a separately configured API URL.

### Seed sample data (optional)

The backend includes 25 sample products and a demo administrator. To load them, run:

```bash
cd server
npm run seed
```

**Important:** The seed script runs `Product.deleteMany({})` before inserting the sample products. This deletes all existing product records in the configured database and replaces them with the sample catalogue. It also creates the demo administrator if it does not exist, or updates the configured demo administrator's password and role if it does. Use this command only with a disposable/development database or after backing up data you need to keep.

The default demo credentials are:

```text
Email: admin@craftsync.dev
Password: Use the DEMO_ADMIN_PASSWORD configured in your environment.

The frontend demo-login values come from `VITE_DEMO_EMAIL` and `VITE_DEMO_PASSWORD`. If you change the server's demo credentials, update the corresponding client values as well.

## Production build and start

Build and start the backend:

```bash
cd server
npm run build
npm start
```

Build the frontend:

```bash
cd client
npm run build
```

To preview the built frontend locally:

```bash
npm run start
```

The Vite preview server normally runs at `http://localhost:4173` and uses the configured `/api` proxy. For a real deployment, configure the frontend API URL or hosting/reverse-proxy setup to point to the deployed backend, and set the backend's `NODE_ENV`, `MONGO_URI`, `JWT_SECRET`, and `CORS_ORIGIN` appropriately.

## API documentation

### Base URL

Local development:

```text
http://localhost:5000/api
```

All endpoints below are relative to this base URL. The API uses JSON request bodies and JSON responses. Product listing and health checks are public. Product creation, updating, and deletion require a valid JWT.

### Authentication

After registering or logging in, the API returns a JWT in `data.token`. Send it on protected requests using the HTTP Authorization header:

```http
Authorization: Bearer <JWT_TOKEN>
```

The frontend stores and attaches the token for API requests. The server checks the token and confirms that the associated user still exists.

### Endpoints

| Method | Endpoint | Authentication | Description |
|---|---|---|---|
| `GET` | `/health` | No | Reports API/database health. |
| `POST` | `/auth/register` | No | Creates a user account and returns a session. |
| `POST` | `/auth/login` | No | Authenticates a user and returns a session. |
| `GET` | `/auth/me` | Yes | Returns the currently authenticated user. |
| `GET` | `/products` | No | Lists products with search, category filtering, sorting, and pagination. |
| `GET` | `/products/:id` | No | Returns one product by MongoDB ObjectId. |
| `POST` | `/products` | Yes | Creates a product. |
| `PUT` | `/products/:id` | Yes | Updates one or more fields of a product. |
| `DELETE` | `/products/:id` | Yes | Deletes a product. |

### Authentication request examples

**Register — `POST /auth/register`**

```json
{
  "name": "Alex Morgan",
  "email": "alex@example.com",
  "password": "StrongPass123"
}
```

Name must be 2–60 characters, email must be valid, and password must be 8–72 characters.

**Login — `POST /auth/login`**

```json
{
  "email": "alex@example.com",
  "password": "StrongPass123"
}
```

Both registration and login return a session containing the user and JWT.

### Product fields

A product has the following fields:

| Field | Type | Required on create | Rules |
|---|---|---|---|
| `name` | String | Yes | 2–100 characters. |
| `description` | String | No | Up to 500 characters. |
| `sku` | String | Yes | 1–50 characters; letters, numbers, dots, hyphens, and underscores only. Stored uppercase and unique. |
| `price` | Number | Yes | Finite number greater than or equal to zero. |
| `quantity` | Integer | No | Whole number greater than or equal to zero; defaults to `0`. |
| `category` | String | Yes | One of the supported categories listed below. |

Supported categories:

- `Electronics`
- `Clothing`
- `Grocery`
- `Furniture`
- `Home Decor`
- `Accessories`

**Create — `POST /products`**

```json
{
  "name": "Aurora Wireless Headphones",
  "description": "Noise-cancelling over-ear headphones with USB-C charging.",
  "sku": "ELE-AWH-1001",
  "price": 149.99,
  "quantity": 42,
  "category": "Electronics"
}
```

**Update — `PUT /products/:id`**

Send only the fields to change. At least one valid field must be provided.

```json
{
  "price": 139.99,
  "quantity": 35
}
```

**Get one — `GET /products/:id`** and **delete — `DELETE /products/:id`** require a 24-character hexadecimal MongoDB ObjectId in `:id`.

### Product listing query parameters

`GET /products` accepts these query parameters:

| Parameter | Type | Default | Description |
|---|---|---|---|
| `search` | String | None | Searches product name or SKU; maximum 100 characters. |
| `category` | String | None | Filters by category. Use `all` or omit it for all categories. |
| `sortBy` | String | `createdAt` | Sort field: `name`, `price`, `quantity`, or `createdAt`. |
| `order` | String | `desc` | Sort direction: `asc` or `desc`. |
| `page` | Integer | `1` | Page number, starting at 1. |
| `limit` | Integer | `10` | Results per page; minimum 1 and maximum 100. |

Example:

```http
GET /api/products?search=headphones&category=Electronics&sortBy=price&order=asc&page=1&limit=10
```

### Response format

Successful API responses use a common envelope. For example, a successful login or product operation has this general shape:

```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": {}
}
```

The `message` field is included when the endpoint provides one. Product listing responses also include pagination metadata:

```json
{
  "success": true,
  "data": [],
  "meta": {
    "pagination": {
      "total": 25,
      "page": 1,
      "limit": 10,
      "totalPages": 3,
      "hasNextPage": true,
      "hasPrevPage": false
    }
  }
}
```

The health endpoint returns `success`, `data.status`, `data.database`, `data.uptimeSeconds`, and `data.timestamp`. It responds with HTTP `200` when MongoDB is connected and `503` otherwise.

Errors return a non-2xx HTTP status and a JSON error response. Validation errors may include an `errors` array with field-level details. Common statuses include `400` for invalid input or IDs, `401` for missing/invalid authentication, `404` for an unknown route or product, and `409` for a duplicate account email or SKU conflict.

## Useful scripts

Run these commands from the relevant `client` or `server` directory.

| Command | Client | Server |
|---|---|---|
| Development server | `npm run dev` | `npm run dev` |
| TypeScript check | `npm run typecheck` | `npm run typecheck` |
| Production build | `npm run build` | `npm run build` |
| Start/preview build | `npm run start` | `npm start` |
| Seed sample data | — | `npm run seed` |


## Deployment

CraftSync is deployed using Netlify.


