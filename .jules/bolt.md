## 2024-05-15 - Mongoose Query Optimization with .lean()
**Learning:** For `GET` routes returning arrays of documents that will only be serialized as JSON, default Mongoose queries return full Document instances which are heavy and slow.
**Action:** Always append `.lean()` to Mongoose `find()` queries for read-only operations to return POJOs (Plain Old JavaScript Objects). This significantly reduces memory usage and improves response time. Check for potential issues with virtual fields (like `id` vs `_id`) when applying `.lean()`, although not an issue here.
