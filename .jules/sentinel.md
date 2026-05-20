## 2023-11-20 - [XSS Vulnerability in ReadMore Component]
**Vulnerability:** Found a Cross-Site Scripting (XSS) vulnerability in `components/ReadMore.tsx` where user-provided `fullContent` was rendered directly via `dangerouslySetInnerHTML` without proper sanitization.
**Learning:** `dangerouslySetInnerHTML` was used to render raw HTML but it missed standard sanitization. In a server-side rendered application like Next.js, standard `dompurify` could crash due to a missing `window` object.
**Prevention:** Always sanitize dynamically generated HTML content using `isomorphic-dompurify` prior to inserting it via `dangerouslySetInnerHTML`.
