
## 2025-02-27 - [Fix NoSQL Regex Injection]
**Vulnerability:** Found NoSQL Regex Injection in `/app/api/posts/route.ts` where user inputs (`search` and `author`) were passed directly to `$regex` without escaping regex meta characters.
**Learning:** `sanitizeInput` function only removes HTML characters `<` and `>` to prevent XSS but doesn't handle regex meta characters. Since MongoDB uses JS regular expressions, an attacker could potentially launch a Regular Expression Denial of Service (ReDoS) or perform NoSQL Injection by injecting characters like `.*+?^${}()|[]\`.
**Prevention:** Always escape user input before using it in MongoDB `$regex` operators. Created a reusable `escapeRegex` utility in `lib/utils.ts` that escapes all regular expression meta-characters (`/[.*+?^${}()|[\]\\]/g`).
