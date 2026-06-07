## 2026-06-07 - [Mass Assignment in API Routes]
**Vulnerability:** Found mass assignment vulnerabilities in API routes (e.g., `app/api/posts/[id]/route.ts`) where request bodies were directly spread into Mongoose update queries (`{ ...data }`).
**Learning:** Next.js API routes with direct Mongoose integrations often fail to validate incoming objects, exposing sensitive fields (like `status`, `featured`, `views`) to unauthorized modification.
**Prevention:** Always explicitly whitelist allowed fields based on the schema and enforce role-based access checks for sensitive fields before executing database updates.
