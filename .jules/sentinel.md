## 2024-05-08 - [Authorization Bypass in Posts API]
**Vulnerability:** Unauthenticated users could view all unpublished and draft posts via `GET /api/posts?status=draft`. The API lacked an authorization check for `status !== "published"`.
**Learning:** The API assumed that filtering on published posts would naturally protect unpublished posts, but `searchParams.get("status")` allowed overriding this without checking `getServerSession`.
**Prevention:** Always enforce `getServerSession` checks when accessing non-public resources or dynamically filtering by properties intended for authorized users only.
