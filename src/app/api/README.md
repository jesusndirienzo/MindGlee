# API Routes

This directory contains all API endpoints for the app.

## Example structure

```
api/
  users/
    route.ts           # GET/POST /api/users
    [id]/
      route.ts         # GET/PUT/DELETE /api/users/[id]
  auth/
    route.ts           # POST /api/auth
  journal/
    route.ts           # GET/POST /api/journal
```

## Creating an API Route

### Basic Route

Create a file at `api/your-endpoint/route.ts`: 


### Dynamic Routes

For routes with parameters (e.g., `/api/users/123`), create `api/users/[id]/route.ts`:


