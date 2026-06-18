## 2024-05-24 - Fix NoSQL Injection/ReDoS in Search
**Vulnerability:** Unescaped user input was passed directly to MongoDB `$regex` queries in `app/api/posts/route.ts` for searching posts and authors.
**Learning:** Even sanitized input (e.g., removing HTML tags) can still contain special regex characters that cause catastrophic backtracking (ReDoS) or unintended pattern matching in MongoDB.
**Prevention:** Always use a utility function like `escapeRegex` to escape user input before passing it to MongoDB `$regex` operators.