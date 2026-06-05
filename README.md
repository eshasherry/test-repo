# basic-auth-api

A minimal Node.js + Express REST API demonstrating JWT-based authentication.

## Endpoints

| Method | Path | Auth required | Description |
|--------|------|---------------|-------------|
| `GET` | `/health` | No | Health check |
| `POST` | `/auth/register` | No | Create a new account |
| `POST` | `/auth/login` | No | Obtain a JWT |
| `GET` | `/auth/me` | Yes (Bearer JWT) | Return the current user |

## Quick start

```bash
npm install
npm start          # listens on http://localhost:3000
```

## Running tests

```bash
npm test
```

## Example usage

```bash
# Register
curl -X POST http://localhost:3000/auth/register \
  -H 'Content-Type: application/json' \
  -d '{"username":"alice","password":"s3cr3t"}'

# Login — copy the token from the response
curl -X POST http://localhost:3000/auth/login \
  -H 'Content-Type: application/json' \
  -d '{"username":"alice","password":"s3cr3t"}'

# Access protected route
curl http://localhost:3000/auth/me \
  -H 'Authorization: Bearer <token>'
```

## Environment variables

| Variable | Default | Description |
|----------|---------|-------------|
| `JWT_SECRET` | `change-me-in-production` | Secret used to sign JWTs — **always override in production** |
| `JWT_EXPIRES_IN` | `1h` | Token lifetime (any value accepted by `jsonwebtoken`) |
| `PORT` | `3000` | HTTP port |
