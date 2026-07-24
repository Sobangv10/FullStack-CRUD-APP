# Full Stack CRUD App — Product Manager
React + Spring Boot + MySQL

## What this app does
A "Product Manager" where you can Create, Read, Update, and Delete products
(name, description, price, quantity). It's a template — once it works, rename
fields/entity to whatever your real project needs (Employee, Student, Order, etc.)
by editing `Product.java` and the matching React files.

---

## 0. Prerequisites (install these first)
- **Java 17+** — `java -version` to check
- **Maven** — usually bundled if you use an IDE; else install separately, check with `mvn -version`
- **Node.js 18+ and npm** — `node -v` and `npm -v`
- **MySQL Server** (8.x recommended) — running locally, and you know the root password
- An IDE: **IntelliJ IDEA** or **VS Code** (with Java extensions) for backend, VS Code for frontend

---

## 1. Folder structure
```
fullstack-crud/
├── backend/     ← Spring Boot (Java) project
├── frontend/    ← React project
└── README.md
```
Keep them as two SEPARATE projects — you'll run two separate servers
(backend on port 8080, frontend on port 3000).

---

## 2. Set up MySQL
Open your MySQL client (MySQL Workbench, terminal, or `mysql -u root -p`) and just make sure the server is running. You do NOT need to manually create the database —
`application.properties` is configured with `createDatabaseIfNotExist=true`, so
Spring Boot creates the `crud_db` database automatically on first run.

**Only thing you need to do:** open
`backend/src/main/resources/application.properties` and replace
`YOUR_MYSQL_PASSWORD` with your actual MySQL root password:

```properties
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

---

## 3. Run the backend (Spring Boot)

### Option A — IntelliJ IDEA (recommended for beginners)
1. Open IntelliJ → `Open` → select the `backend` folder.
2. Wait for Maven to download dependencies (bottom-right progress bar).
3. Open `DemoApplication.java` → click the green ▶ run button.
4. Console should show `Backend is running on http://localhost:8080` and no red errors.

### Option B — Command line
```bash
cd fullstack-crud/backend
mvn spring-boot:run
```

### Verify it works
Open browser → `http://localhost:8080/api/products`
You should see `[]` (empty array) — that means the backend + database connection is working.

**Common errors:**
- `Access denied for user 'root'` → wrong password in `application.properties`
- `Communications link failure` → MySQL server isn't running, start it first
- Port 8080 already in use → close whatever else is using it, or change `server.port` in `application.properties`

---

## 4. Run the frontend (React)

```bash
cd fullstack-crud/frontend
npm install
npm start
```

This will:
1. Install all dependencies (`axios`, `react`, etc.) — takes 1-2 minutes first time.
2. Auto-open `http://localhost:3000` in your browser.

You should see the "📦 Product Manager" page. Add a product using the form —
it should instantly appear in the table below (this confirms frontend ↔ backend ↔ database
are all connected).

---

## 5. How the pieces connect (so you understand it, not just run it)

```
React (localhost:3000)
   │  axios HTTP calls (GET/POST/PUT/DELETE)
   ▼
Spring Boot REST API (localhost:8080/api/products)
   │  Controller → Service → Repository
   ▼
MySQL Database (crud_db.products table)
```

- **`ProductController.java`** — defines the URL endpoints (`/api/products`)
- **`ProductService.java`** — business logic (validation, lookups)
- **`ProductRepository.java`** — talks to MySQL via Spring Data JPA (no SQL needed — `save()`, `findAll()`, etc. are auto-generated)
- **`Product.java`** — the entity; its fields become the table's columns automatically
- **React `productService.js`** — the frontend's single place where API URLs live
- **`App.js`** — holds the product list in state, passes data down to `ProductForm` and `ProductList`

### The 5 REST endpoints
| Method | URL | Purpose |
|---|---|---|
| GET | `/api/products` | list all |
| GET | `/api/products/{id}` | get one |
| POST | `/api/products` | create |
| PUT | `/api/products/{id}` | update |
| DELETE | `/api/products/{id}` | delete |

---

## 6. Testing the API directly (optional, useful for debugging)
With the backend running, test with `curl` or Postman:

```bash
curl -X POST http://localhost:8080/api/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Laptop","description":"14-inch","price":55000,"quantity":5}'
```

```bash
curl http://localhost:8080/api/products
```

---

## 7. Making it your own
To turn this into your actual project (e.g., "Employee CRUD" instead of "Product"):
1. Rename `Product.java` fields to match your entity (e.g., `empName`, `department`, `salary`).
2. Update `ProductRepository`, `ProductService`, `ProductController` — just find/replace `Product` → `Employee`.
3. Update `productService.js` API URL and `ProductForm.js` / `ProductList.js` field names to match.
4. Restart both servers.

---

## 8. Next steps once this works
- Add authentication (Spring Security + JWT)
- Add pagination/search on the product list
- Deploy backend (Render/Railway) + frontend (Vercel/Netlify) + DB (PlanetScale/Aiven)
- Add unit tests with JUnit (backend) and Jest (frontend)

Good luck — this is a genuinely solid, resume-worthy first full stack project once it's running end-to-end.
