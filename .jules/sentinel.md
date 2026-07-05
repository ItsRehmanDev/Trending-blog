## 2024-05-10 - Fix Mass Assignment in Mongoose Updates
**Vulnerability:** The application was vulnerable to Mass Assignment (IDOR) because it used the `...data` spread operator directly in Mongoose update functions (`findByIdAndUpdate` and `findOneAndUpdate`).
**Learning:** Using `...data` allows malicious users to update any field on the model, such as `status` or `featured`, bypassing application logic and authorization.
**Prevention:** Always whitelist allowed fields when updating documents. Gate sensitive fields (like `status`) behind role-based checks (e.g., `userRole === 'admin'`) before including them in the database update query.
