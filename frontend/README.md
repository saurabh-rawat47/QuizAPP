# Frontend for Quiz Microservices

- API base: `VITE_API_BASE` (default `http://localhost:8765`)
- Endpoints used:
  - `POST /quiz/create` -> returns quiz id
  - `GET /quiz/get/{id}` -> returns questions
  - `POST /quiz/submit/{id}` -> accepts `[ { id, response } ]`, returns score
  - `POST /question/add-question` -> adds a question

## Run

```
cd frontend
cp .env.example .env # adjust if needed
npm install
npm run dev
```

Open the app and ensure backend services and gateway are running.
