# StatsUSA Dataset Explorer

A small full-stack application that lets users browse, search, and filter a
collection of sample datasets (demographics, healthcare, education, housing,
economics) and view full details for each one.

## Project Overview

- **`backend/`** — REST API built with Node.js + Express.js + MongoDB (Mongoose)
- **`frontend/`** — React app built with Vite + Tailwind CSS

## Technology Stack

| Layer     | Technology                          |
|-----------|--------------------------------------|
| Frontend  | React (Vite), Tailwind CSS           |
| Backend   | Node.js, Express.js                  |
| Database  | MongoDB (via Mongoose ODM)           |
| Other     | dotenv (env vars), cors              |

## Project Structure

```
dataset-explorer/
├── backend/
│   ├── config/
│   │   └── db.js                  # MongoDB connection setup
│   ├── controllers/
│   │   └── datasetController.js   # Route handler logic (business logic)
│   ├── data/
│   │   ├── sampleDatasets.js      # 18 sample dataset records
│   │   └── seed.js                # Script to load sample data into MongoDB
│   ├── models/
│   │   └── Dataset.js             # Mongoose schema/model
│   ├── routes/
│   │   └── datasetRoutes.js       # Express route definitions
│   ├── .env.example
│   ├── package.json
│   └── server.js                  # App entry point
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── SearchBar.jsx
│   │   │   ├── CategoryFilter.jsx
│   │   │   ├── CategoryBadge.jsx
│   │   │   ├── DatasetCard.jsx
│   │   │   ├── DatasetList.jsx
│   │   │   ├── DatasetDetailsModal.jsx
│   │   │   ├── Loader.jsx
│   │   │   └── EmptyState.jsx
│   │   ├── services/
│   │   │   └── api.js          
│   │   ├── App.jsx            
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── tailwind.config.js
│   └── package.json
│
└── README.md
```

## How the Pieces Fit Together

1. `App.jsx` holds the search term, selected category, and dataset list in
   React state.
2. Whenever the search term or category changes, it calls `fetchDatasets()`
   from `services/api.js`, which hits `GET /api/datasets?q=...&category=...`.
3. The Express route forwards the request to `datasetController.js`, which
   builds a MongoDB filter and queries the `Dataset` collection via Mongoose.
4. Clicking a dataset card calls `fetchDatasetById()`, hitting
   `GET /api/datasets/:id`, and opens a details modal.

## API Endpoints

| Method | Endpoint                              | Description                                  |
|--------|-----------------------------------------|-----------------------------------------------|
| GET    | `/api/datasets`                         | Get all datasets                              |
| GET    | `/api/datasets?category=Healthcare`      | Filter datasets by category                   |
| GET    | `/api/datasets?q=income`                | Filter datasets by keyword (name/description) |
| GET    | `/api/datasets/search?q=health`         | Dedicated search endpoint                     |
| GET    | `/api/datasets/:id`                     | Get a single dataset by its MongoDB `_id`     |

Search and category filters can be combined, e.g.
`GET /api/datasets?category=Healthcare&q=access`.

### Example Responses

**Success (`GET /api/datasets`)**
```json
{
  "success": true,
  "count": 18,
  "data": [ { "_id": "...", "name": "...", "category": "...", ... } ]
}
```

**Invalid ID (`GET /api/datasets/123`)**
```json
{ "success": false, "message": "Invalid dataset ID format" }
```

**Not found (`GET /api/datasets/64f...`)**
```json
{ "success": false, "message": "Dataset not found" }
```

## Setup Instructions

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB — either a local install, or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster

### 1. Database Setup

**Option A — Local MongoDB**
Install MongoDB Community Edition and make sure `mongod` is running
(default URI: `mongodb://127.0.0.1:27017`).

**Option B — MongoDB Atlas (cloud, no local install needed)**
1. Create a free cluster at https://www.mongodb.com/atlas
2. Create a database user and allow your IP (or `0.0.0.0/0` for testing)
3. Copy the connection string,

### 2. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
npm run seed     
npm run dev      
```

You should see:
```
MongoDB connected: <host>
Server running on http://localhost:5000
```

### 3. Frontend Setup

Open a **second terminal**:

```bash
cd frontend
npm install
cp .env.example .env
# Default VITE_API_BASE_URL=http://localhost:5000/api is correct if
# you didn't change the backend PORT
npm run dev
```

Open the printed local URL (typically `http://localhost:5173`).

## Environment Variables

**backend/.env**
```
MONGO_URI=mongodb://127.0.0.1:27017/dataset-explorer
PORT=5000
```

**frontend/.env**
```
VITE_API_BASE_URL=http://localhost:5000/api
```

## Assumptions Made

- Category values are restricted to the 5 given in the assignment
  (Demographics, Healthcare, Education, Housing, Economics), enforced at the
  schema level via a Mongoose `enum`.
- Search matches against both dataset **name** and **description**
  (case-insensitive partial match), since real users often search by topic
  keywords rather than exact dataset titles.
- `GET /api/datasets` and `GET /api/datasets/search` both support filtering
  to satisfy "you may combine search and filtering if you prefer" from the
  spec, while still keeping a dedicated `/search` route as explicitly listed.
- No authentication was implemented since it wasn't required — all endpoints
  are public, matching a typical public data-catalog use case.
- A 300ms debounce is used on the search input to avoid firing an API
  request on every keystroke.

## Possible Next Steps (Not Implemented)

- Pagination for larger datasets
- Sorting by year / name
- Automated API tests (e.g. Jest + Supertest)
- Docker Compose setup for one-command startup

## Published on vercel domain
<!-- https://dataset-explorer-blond.vercel.app/ -->