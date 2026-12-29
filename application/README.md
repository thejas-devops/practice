# Application

Backend:
```powershell
cd backend
npm install
Copy-Item .env.example .env
npm run dev
```

Frontend in another terminal:
```powershell
cd frontend
npm install
npm run dev
```

Frontend: http://localhost:5173
Backend health: http://localhost:3000/health
Products: http://localhost:3000/api/products

The local app defaults to in-memory products. Configure Azure SQL only after completing the database lab.
