
## 2026-06-21 - [ReDoS and NoSQL Injection via MongoDB $regex]
**Vulnerability:** Unescaped user input used in MongoDB `$regex` queries in `app/api/posts/route.ts`.
**Learning:** The application was directly passing the `author` and `search` query parameters into MongoDB's `$regex` operator without escaping them. This allows an attacker to inject regex metacharacters, potentially causing a Regular Expression Denial of Service (ReDoS) or performing NoSQL injection to extract sensitive data or alter query logic.
**Prevention:** Always escape user input using a utility function (like `escapeRegex` added to `lib/utils.ts`) that neutralizes regex metacharacters before passing it to the `$regex` operator.
