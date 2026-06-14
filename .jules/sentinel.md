## 2024-05-16 - ReDoS and NoSQL Injection via unescaped $regex

**Vulnerability:** User input from search queries (`search` and `author`) was being directly passed to MongoDB `$regex` operators in `app/api/posts/route.ts` without escaping special characters.
**Learning:** This codebase uses standard Mongoose `$regex` queries for search functionality. Without escaping, this creates a vector for Regular Expression Denial of Service (ReDoS) by providing a malicious regex string that takes excessive time to evaluate. It also opens up NoSQL Injection possibilities.
**Prevention:** Always use a utility function like `escapeRegex` (added to `lib/utils.ts`) to sanitize user input by escaping regex metacharacters (`/[.*+?^${}()|[\]\\]/g`) before using it in any `$regex` condition.
