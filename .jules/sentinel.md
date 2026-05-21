## 2024-05-21 - [XSS Fix in Next.js Components]
**Vulnerability:** A Cross-Site Scripting (XSS) vulnerability was found in `components/ReadMore.tsx` where user content was rendered directly using `dangerouslySetInnerHTML` without proper sanitization.
**Learning:** In a Next.js (SSR) application, relying strictly on `dangerouslySetInnerHTML` for arbitrary content exposes the app to significant XSS risks.
**Prevention:** Always use `isomorphic-dompurify` to sanitize potentially unsafe content before injecting it into the DOM, ensuring compatibility with both server-side and client-side rendering environments.
