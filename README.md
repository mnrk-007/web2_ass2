# Assignment 2 — Events API with Express

- **Full name:** Nurken Mamay
- **Group:** SE-2536
- **Last digit of student ID:** 5
- **Variant:** 5 — Events

## Install and run

```bash
npm install
npm start        # http://localhost:3000 (PORT overrides it)
npm run dev      # restarts on file changes
```

## Endpoints

| Method | Path | Success | Errors |
|---|---|---|---|
| GET | `/` | 200, API info | — |
| GET | `/api/events?city=<name>` | 200, list (filter optional) | — |
| GET | `/api/events/:id` | 200 | 404 |
| POST | `/api/events` | 201 + `Location` | 400 |
| PUT | `/api/events/:id` | 200 | 400, 404 |
| PATCH | `/api/events/:id` | 200 | 400, 404 |
| DELETE | `/api/events/:id` | 204 | 404 |

Unsupported methods return 405 with `Allow`; unknown paths return 404.

Fields: `title`, `city` (non-empty strings), `date` (YYYY-MM-DD), `capacity` (integer > 0).

## Architecture

A request first passes `requestId`, `logger` and `express.json()`. The router matches the method and path, and for POST, PUT and PATCH runs `validate` with the rules from the model. The controller reads `req`, calls the model and sends the JSON response. The model is the only layer that reads or writes `data/events.json`. Unmatched paths reach `notFound`, and thrown errors (including rejected promises) reach `errorHandler`.

## What Express replaced

1. Reading the body from the stream (`parseBody`) → `express.json()`.
2. The `if`/regex router → `express.Router()` and `router.route()`.
3. Extracting and decoding the id by hand → `req.params.id`.
4. Parsing the query with `new URL()` → `req.query`.
5. The `sendJson` helper with `writeHead`/`end` → `res.status().json()`.
6. The `try/catch` around the whole server → Express 5 forwards async errors to the error handler.

## AI usage statement

Claude (Anthropic) was used to convert my Assignment 1 code into this Express MVC project, including the code, README and Postman collection. My Assignment 1 was scaffolded with help from Gemini.
