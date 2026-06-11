## 2024-06-12 - [Mass Assignment Vulnerability in Post Update]
**Vulnerability:** The `PUT` endpoint in `app/api/posts/[id]/route.ts` used the `...data` spread operator to update `Post` documents without explicit filtering, leading to a Mass Assignment vulnerability.
**Learning:** This approach bypassed authorization logic, enabling any user to potentially update sensitive fields such as `status` or `featured`.
**Prevention:** Always explicitly define a whitelist of safe fields and conditionally append sensitive fields based on user role when constructing database update queries (e.g., using `updateData`).
