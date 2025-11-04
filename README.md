# Todos JWT Fullstack Example (Node.js + Express + MySQL; React Frontend)

## 1. What is a REST API?

REST (Representational State Transfer) is an architecture for building web services that use HTTP requests to access and manipulate resources. REST APIs typically use HTTP methods: **GET** (read), **POST** (create), **PUT/PATCH** (update), and **DELETE** (remove). Each resource has a unique endpoint (URL), and responses are usually in **JSON** format.

## 2. What is CORS and how is it handled in the backend?

CORS (Cross-Origin Resource Sharing) is a browser security mechanism that restricts HTTP requests between different domains. For example, if a frontend (`http://localhost:3000`) tries to access a backend (`http://localhost:4000`), the browser will block it unless the backend explicitly allows that origin.
In a Node.js/Express backend, CORS is typically handled using the `cors` middleware (npm package) or by manually adding headers like `Access-Control-Allow-Origin`, `Access-Control-Allow-Methods`, and `Access-Control-Allow-Headers`.

Example (Express):

```js
const cors = require('cors');
app.use(cors({ origin: 'http://localhost:3000' }));
```

## 3. Difference between SQL and NoSQL databases

* **SQL (Relational)**: Examples include MySQL and PostgreSQL.
  Uses tables, strict schemas, and relationships between tables; supports ACID transactions. Ideal for structured data and complex queries (e.g., JOIN operations).
* **NoSQL (Non-relational)**: Examples include MongoDB.
  Generally more flexible (dynamic schema), suitable for unstructured data, and easier to scale horizontally — but often trades off relational consistency (depending on the consistency model).

## 4. What is middleware?

Middleware is a function that runs during the request-response cycle in Express, before the final route handler. Middleware can handle tasks such as logging, body parsing, authentication (token checks), CORS handling, and error handling.

Example:

```js
app.use(express.json()); // built-in middleware to parse JSON body
app.use((req, res, next) => { console.log(req.method, req.url); next(); });
```

---

## Repository Structure

* `backend/` — Express API (MySQL + Sequelize)
* `frontend/` — Simple React app
* `.env.example` — Sample environment variables
* `README.md` — (this file) + run instructions

---

## Running Locally (backend + frontend)

### Prerequisites

* Node.js (v18+ recommended)
* MySQL (database & user)
* Yarn or npm

### Steps (backend)

1. Copy `.env.example` to `.env` and update values as needed:

```
DB_HOST=localhost
DB_PORT=3306
DB_NAME=todosdb
DB_USER=mysql
DB_PASS=password
JWT_SECRET=your_jwt_secret_here
PORT=4000
```

2. Go to the backend folder:

```bash
cd backend
npm install
npx sequelize-cli db:create   # (optional) or create the DB manually in MySQL
npx sequelize-cli db:migrate  # if migrations are provided
npm run dev
```

### Steps (frontend)

```bash
cd frontend
npm install
npm run dev
```

By default, the frontend runs at **[http://localhost:5173](http://localhost:5173)** (Vite) and the backend at **[http://localhost:4000](http://localhost:4000)**.

---

## Implementation Notes

* Backend uses **Express + Sequelize (MySQL)**.
* Authentication: `/auth/register` and `/auth/login` endpoints use **JWT**.
* Todos endpoints are protected by middleware that verifies the JWT and ensures each user can only perform CRUD operations on their own todos.
* Frontend is a simple **React + Fetch API** app (Vite template) that includes register/login functionality and todos CRUD.
