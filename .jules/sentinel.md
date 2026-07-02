## 2024-05-24 - Mass Assignment in Post Update
**Vulnerability:** Mass Assignment vulnerability found in `app/api/posts/[id]/route.ts`. The API endpoint was passing the raw `...data` spread operator to Mongoose's `findByIdAndUpdate` and `findOneAndUpdate`, allowing users to maliciously overwrite sensitive fields like `status` or `featured`.
**Learning:** Never pass unvalidated user input directly to database update functions. The spread operator easily masks the potential for attackers to inject unexpected fields. Always use a whitelist approach.
**Prevention:** Explicitly filter incoming request bodies using a whitelist of allowed fields. Gate sensitive fields behind strict authorization checks (e.g., `if (userRole === 'admin')`).
