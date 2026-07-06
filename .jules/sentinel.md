
## 2024-05-18 - Prevent ReDoS and NoSQL Injection via Unescaped Regex
**Vulnerability:** User input was being passed directly to MongoDB `$regex` operators without escaping regular expression characters.
**Learning:** This exposes the application to Regular Expression Denial of Service (ReDoS) by allowing an attacker to craft expensive regex payloads, tying up database resources. It also creates a vector for NoSQL Injection.
**Prevention:** Always escape user input before using it in a database `$regex` query. A reusable `escapeRegex` utility function was added to `lib/utils.ts` and should be used to wrap any string before it's passed as a search parameter.
