## 2026-06-10 - [Mass Assignment Vulnerability in Post Updates]
**Vulnerability:** Mass assignment in the post update endpoint (`app/api/posts/[id]/route.ts`) allowed users to arbitrarily update sensitive fields.
**Learning:** The vulnerability existed because the payload (`data`) was spread directly (`{ ...data }`) into the Mongoose `findByIdAndUpdate` method without validation or filtering.
**Prevention:** Always implement a strict whitelist of editable fields before passing data to Mongoose's update methods. Gate sensitive fields (like `status`, `featured`) with explicit role checks (`userRole === 'admin'`).
