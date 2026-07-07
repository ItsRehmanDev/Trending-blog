## 2024-05-24 - Mass Assignment Vulnerability in Post Updates
**Vulnerability:** The PUT route for updating posts in `app/api/posts/[id]/route.ts` used the `...data` spread operator directly in the MongoDB update query, allowing malicious users to modify sensitive fields like `status` or `featured`.
**Learning:** Directly passing client-provided data into database update methods is dangerous as it bypasses authorization logic for specific fields.
**Prevention:** Always use explicit field whitelisting to construct update objects, and gate sensitive fields behind role-based authorization checks.
