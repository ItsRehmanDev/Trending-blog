## 2024-05-15 - [Mass Assignment Vulnerability in Mongoose Updates]
**Vulnerability:** A mass assignment vulnerability was found in the Mongoose `findByIdAndUpdate` and `findOneAndUpdate` operations where raw request payloads (`...data`) were directly spread into the query without filtering.
**Learning:** This exposes sensitive fields (like `views`, `likes`, `author`, `status`, `featured`) to unauthenticated modification by malicious users by passing unexpected properties in the PUT request body.
**Prevention:** Always whitelist incoming request fields into an explicit `updateData` object before performing database updates, and gate sensitive model fields using strict role-based authorization checks.
