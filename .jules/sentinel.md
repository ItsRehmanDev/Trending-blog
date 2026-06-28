## 2024-05-24 - Mass Assignment in Post Updates
**Vulnerability:** The PUT route for updating posts (`app/api/posts/[id]/route.ts`) was using the raw `...data` spread operator to pass incoming request body directly into `findByIdAndUpdate` and `findOneAndUpdate`.
**Learning:** This approach enables Mass Assignment and Insecure Direct Object Reference (IDOR) attacks, as any user could arbitrarily update sensitive fields like `status` (e.g., self-approving a post) or `featured` without proper authorization checks.
**Prevention:** Always explicitly whitelist allowed fields when updating Mongoose models. For sensitive fields (like `status`, `featured`), implement explicit role-based authorization gating (e.g., `userRole === 'admin'`) before including them in the database update query.
