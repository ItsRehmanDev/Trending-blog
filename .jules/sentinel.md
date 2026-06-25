## 2024-05-18 - Prevent NoSQL Injection and ReDoS via Unescaped Regex Input

**Vulnerability:**
The `app/api/posts/route.ts` API endpoint used the `search` and `author` parameters from the request to construct a MongoDB query using the `$regex` operator. By failing to escape regular expression control characters (like `.*+?^${}()|[]\`) from the user input, it allowed a malicious user to inject arbitrary regex patterns. This could lead to NoSQL Injection (allowing the attacker to bypass intended logic or retrieve unauthorized data) and Regular Expression Denial of Service (ReDoS) by providing a complex pattern that exhausts server resources during evaluation.

**Learning:**
Passing unescaped, unsanitized user input directly into a database query's `$regex` operator is a significant security risk. Even if input is sanitized for HTML/XSS (as was the case with `sanitizeInput`), regex-specific control characters still pose a threat when interpreted as a pattern rather than literal text.

**Prevention:**
Always treat user input intended for regex matching as a literal string. Implement and utilize a utility function like `escapeRegex` to escape all regex control characters (`/[.*+?^${}()|[\]\\]/g`) before injecting the input into any `$regex` operator or `RegExp` constructor.
