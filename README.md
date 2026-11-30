# Cache Sync Service

Cache Sync Service is a project focused on keeping product data in Redis synchronized with changes in MongoDB. At its core are an Express API that reads through Redis and a worker that watches MongoDB change streams to update or remove corresponding cache entries. This helps keep reads fast while preventing the service from continuing to return outdated cached products after the worker has processed a database update or deletion.

The Redis listener and React dashboard are supporting demonstration services. They show cache contents and live cache events; they are not part of the core synchronization path.

## Core system

### Read path

The API uses a cache-aside read flow:

1. Look up `product:<productId>` in Redis.
2. Return the cached product when the key exists.
3. On a cache miss, look up the product in MongoDB.
4. If found, cache the product in Redis with a TTL and return it.

The default cache lifetime is 300 seconds, configurable with `TTL_SECONDS`.

### Database-to-cache synchronization

The worker watches the MongoDB `Product` collection for `update`, `replace`, and `delete` change events:

- **Update or replace:** If the product is currently cached and its TTL is still positive, write the latest document to the same Redis key and preserve the remaining TTL.
- **Delete:** Remove the matching Redis key.
- **Insert:** Inserts are not included in the worker's change-stream filter. A newly created product is added to Redis when it is first requested through the API.

Synchronization is asynchronous: a database change is reflected in Redis after the worker processes its change event. The worker does not recreate a cache key if its TTL has already expired; the next API read then loads the current record from MongoDB. If the worker is not running, existing cache entries can remain until their TTL expires.

The worker stores its resume token in Redis during graceful shutdown and attempts to resume from that token on startup while it is still available.

### Core architecture

```mermaid
flowchart LR
    Client[API client] --> API[Express API]
    API -->|Cache hit or cache fill| Redis[(Redis cache)]
    API -->|Cache miss| Mongo[(MongoDB)]
    Mongo -->|Update, replace, delete events| Worker[Change-stream worker]
    Worker -->|Refresh cached document or remove key| Redis
```

The Compose setup runs MongoDB as a single-member replica set named `rs0`, which enables change streams. Product cache keys use the format `product:<productId>`.

## Product API

The API base URL in the Compose setup is `http://localhost:3000`.

| Method | Route | Behavior |
| --- | --- | --- |
| `GET` | `/api/v1/products/:productId` | Read from Redis, or fetch from MongoDB and populate Redis on a cache miss. Returns `404` if no product exists. |
| `POST` | `/api/v1/products` | Create a product in MongoDB. Returns `201` on success. A later `GET` populates its Redis entry. |
| `PATCH` | `/api/v1/products/:productId` | Update supported product fields in MongoDB. The worker synchronizes an existing cache entry. |
| `DELETE` | `/api/v1/products/:productId` | Delete a product from MongoDB. The worker removes its cache entry after receiving the change event. |

Product requests use JSON. The MongoDB model requires `_id`, `name`, and `price`; `category` and `description` are optional. The model also enables timestamps.

Example create request:

```json
{
  "_id": "product-1001",
  "name": "Desk lamp",
  "price": 34.99,
  "category": "Lighting",
  "description": "Adjustable LED desk lamp"
}
```

Update requests support `name`, `price`, `category`, and `description`, and must contain at least one supported field. The API returns `400` when `_id` or `name` is missing or invalid on create, or when an update contains no supported fields. It returns `404` when a requested product does not exist.

## Demonstration services

These services expose the cache state so the synchronization behavior can be observed while using the API.

### Redis listener

The listener subscribes to Redis keyspace notifications for `product:*` keys. Its SSE endpoint is `GET http://localhost:5000/events`. When a client connects, it sends the current cache state; matching Redis notifications trigger refreshed state events. Notification events also include the Redis event name and channel.

To obtain the current state, the listener requests `GET /api/v1/listener/current-state` from the API. That route scans Redis keys matching `product:*` and returns their decoded values.

### Dashboard

The React dashboard provides pages to create, retrieve, update, and delete products. It also connects to the listener's SSE endpoint and displays the current Redis product cache as events arrive.

### Demonstration data flow

```mermaid
flowchart LR
    Browser[Browser] --> Dashboard[React dashboard]
    Dashboard -->|Product requests| API[Express API]
    Redis[(Redis)] -->|Keyspace notifications| Listener[SSE listener]
    Listener -->|Fetch current cache state| API
    Listener -->|SSE state events| Dashboard
```

## Run the services with Docker Compose

Requirements: Docker Desktop (or Docker Engine) with the Docker Compose plugin.

The Compose file bind-mounts `server/.env` and `listener/.env`. These files are ignored by Git; create them if they are missing. The application defaults to ports `3000` and `5000` for the API and listener, and Compose supplies the MongoDB, Redis, and browser-origin settings.

From the repository root, in Windows PowerShell:

```powershell
New-Item -ItemType File -Force server\.env, listener\.env | Out-Null
docker compose up --build
```

Open the dashboard at <http://localhost:5173>. Compose starts MongoDB and Redis, then waits for their health checks before starting dependent services. The services are published on `127.0.0.1`:

| Service | Address |
| --- | --- |
| Dashboard | <http://localhost:5173> |
| Product API | <http://localhost:3000> |
| Listener SSE stream | <http://localhost:5000/events> |
| MongoDB | `mongodb://localhost:27017` |
| Redis | `redis://localhost:6379` |

MongoDB data is stored in the `mongodb_data` named volume. Stop the services with `Ctrl+C` or run `docker compose down`. To remove the MongoDB volume and its data as well, run `docker compose down --volumes`.

## Configuration

| Variable | Service | Purpose | Compose value or default |
| --- | --- | --- | --- |
| `MONGODB_CONNECTION_URL` | `server`, `worker` | MongoDB connection base URL. The application uses the `product_db` database. | `mongodb://mongodb:27017` |
| `MONGODB_QUERY_PARAMS` | `worker` | MongoDB connection options. | `replicaSet=rs0&directConnection=true` |
| `REDIS_URL` | `server`, `worker`, `listener` | Redis connection URL. | `redis://redis:6379` |
| `TTL_SECONDS` | `server`, `worker` | Product cache TTL and resume-token lifetime. | `300` |
| `SERVER_URL` | `listener` | API base URL used to request the current Redis state. | `http://server:3000/api/v1/listener` |
| `CORS_ORIGIN` | `server`, `listener` | Allowed browser origin. | `http://localhost:5173` |
| `PORT` | `server`, `listener` | HTTP listening port. | `3000` for the API; `5000` for the listener |
| `VITE_SERVER_URL` | `dashboard` | API address embedded into the dashboard at build time. | `http://localhost:3000` |
| `VITE_LISTENER_URL` | `dashboard` | SSE listener address embedded into the dashboard at build time. | `http://localhost:5000` |

The Redis container is configured with keyspace notifications so the listener can observe cache-key events. The dashboard's Vite URLs are build-time values supplied by the dashboard Dockerfile.

## Repository layout

```text
server/      Express product API, MongoDB model, and Redis cache access
worker/      MongoDB change-stream consumer and Redis cache synchronization
listener/    Redis keyspace subscriber and SSE endpoint for the demonstration
dashboard/   React, Redux, and Tailwind demonstration UI
docker-compose.yml
```
