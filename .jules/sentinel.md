## 2024-05-16 - Fixed Mass Assignment in Post Update
**Vulnerability:** The PUT route for updating posts (`app/api/posts/[id]/route.ts`) was using a raw `{ ...data }` object payload in `findByIdAndUpdate` and `findOneAndUpdate`, allowing users to overwrite sensitive fields such as `status`, `featured`, and `seo` without authorization.
**Learning:** Using the raw payload spread operator creates Mass Assignment and IDOR vulnerabilities.
**Prevention:** Always explicitly filter incoming request bodies using a whitelist of allowed fields. Strictly gate sensitive model fields by checking the user’s role authorization (e.g., `userRole === "admin"`) before including them in the database update query.
