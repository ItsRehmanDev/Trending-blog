## 2025-02-13 - [ReDoS & NoSQL Injection in Mongoose $regex]
**Vulnerability:** Unsanitized user inputs (`search` and `author`) were passed directly to MongoDB `$regex` queries in `app/api/posts/route.ts`.
**Learning:** This exposes the application to Regular Expression Denial of Service (ReDoS) and NoSQL Injection, where an attacker can craft complex regex patterns to degrade database performance or extract unauthorized data.
**Prevention:** Added `escapeRegex` utility function in `lib/utils.ts` to escape regex special characters in user inputs before using them in `$regex` queries.
