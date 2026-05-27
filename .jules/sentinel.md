## 2026-05-27 - Mass Assignment in Post Update
**Vulnerability:** Mass Assignment/IDOR in PUT /api/posts/[id]
**Learning:** The endpoint used ...data directly in findByIdAndUpdate, allowing unauthorized users to modify sensitive fields like status, featured, or author.
**Prevention:** Always filter incoming request bodies using a whitelist of allowed fields before passing them to database update methods.
