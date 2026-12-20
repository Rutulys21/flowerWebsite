# Flower Website

A flower shop website with a product catalog, a photo gallery, and a location map. The admin area is used to manage products, categories, and gallery photos.

## Run locally

You need Java 21, Node.js 22.12 or later, and PostgreSQL.

Create a PostgreSQL database named `gelynas`. Set `DB_USER`, `DB_PASSWORD`, and `JWT_SECRET` in the backend terminal. The default database host and port are `localhost:5432`.

Set `FLOWER_ADMIN_PASSWORD` before the first launch to create the `admin` account. Use a random `JWT_SECRET` of at least 32 bytes.

Start the backend from the project root.

```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

In a second terminal, start the React frontend from the project root.

```powershell
cd frontend
npm ci
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). The API runs on port `8080`.
