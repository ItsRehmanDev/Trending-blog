## 2024-05-18 - [ReDoS/NoSQL Injection in MongoDB Queries]
**Vulnerability:** The `app/api/posts/route.ts` endpoint passed unsanitized `search` and `author` input directly into MongoDB `$regex` queries.
**Learning:** Using untrusted input in regular expressions can cause ReDoS attacks and potential NoSQL Injection in Mongoose/MongoDB.
**Prevention:** Always escape user input using a utility like `escapeRegex` (e.g. `string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")`) before passing it to MongoDB `$regex` operators.
