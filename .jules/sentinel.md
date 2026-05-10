## 2024-05-24 - [SSR Compatible XSS Sanitization]
**Vulnerability:** Used `dangerouslySetInnerHTML` directly with unsanitized `fullContent` in `components/ReadMore.tsx`, leading to a Cross-Site Scripting (XSS) vulnerability.
**Learning:** In a Next.js environment with Server-Side Rendering (SSR), `dompurify` can cause crashes because it relies on the `window` object which doesn't exist on the server. `isomorphic-dompurify` must be used instead as it handles both SSR and client-side correctly.
**Prevention:** Always use `isomorphic-dompurify` instead of standard `dompurify` when sanitizing HTML in Next.js projects to prevent SSR errors while ensuring XSS protection.
