# InkTalk

InkTalk is a full-stack MERN book community. Readers can discover titles, save books to a shelf, write reviews, and find a nearby bookshop on a map. Admins manage the catalog and user accounts.

Repository: https://github.com/LoayAlhabsi/InkTalk

## Features

- Login, registration, and forgot password
- Discover home, book details, reviews, and saved shelf
- Profile editing with photo URL
- Admin book and user management
- Google Map on book details from stored latitude and longitude
- About the Developers page

## Tech stack

- Frontend: React, Redux Toolkit, React Router, Axios, Formik, Yup, Bootstrap, Reactstrap, Vite
- Backend: Express, Mongoose, MongoDB Atlas
- Tests: Vitest, Testing Library

## Run locally

### Server

```bash
cd server
npm install
npm run dev
```

The API runs at `http://localhost:3003`.

Create `server/.env` with your MongoDB Atlas values:

```
DBUSER=your_db_user
DBPASS=your_db_password
```

You can also set `MONGO_URI` instead of `DBUSER` and `DBPASS`.

### Client

```bash
cd client
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

### Tests

```bash
cd client
npm run test:run
```

## Demo accounts

These accounts are created by the seed data when the database is empty:

| Role | Email | Password |
| --- | --- | --- |
| Reader | Loay@hotmail.com | loay123 |
| Admin | admin@inktalk.com | admin123 |

## Docker

```bash
docker compose up --build
```

- Client: `http://localhost:8080`
- Server: `http://localhost:3003`

## Team

| Member | ID | Role |
| --- | --- | --- |
| Loay | 16s2044 | Admin interaction |
| Muayad | 16S21164 | Users interactions |
