## 2024-05-24 - Mass Assignment Vulnerability in Mongoose Updates
**Vulnerability:** The PUT endpoint in `app/api/posts/[id]/route.ts` used `...data` in Mongoose update operations (`findByIdAndUpdate`), allowing any user to overwrite restricted fields like `status`, `views`, `likes`, or `featured`.
**Learning:** Using raw request payloads in database updates can lead to Mass Assignment and IDOR vulnerabilities, as it bypasses authorization rules for specific fields.
**Prevention:** Always explicitly filter incoming request bodies using a whitelist of allowed fields. Strictly gate sensitive model fields by checking user role authorization before inclusion in the database update query.
