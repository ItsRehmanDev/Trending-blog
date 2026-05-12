## 2025-02-14 - [XSS vulnerability in ReadMore component]
**Vulnerability:** XSS vulnerability where raw HTML was being injected via dangerouslySetInnerHTML in components/ReadMore.tsx.
**Learning:** This component is rendered both on the client and the server so we must use 'isomorphic-dompurify'. This prevents errors where 'window is not defined' during SSR/SSG.
**Prevention:** Always sanitize data passed to dangerouslySetInnerHTML. Make sure to use isomorphic-dompurify for Next.js applications.
