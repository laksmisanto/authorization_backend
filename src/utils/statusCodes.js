// utils/statusCodes.js

export const STATUS = {
  // ✅ Success
  OK: 200, // Request successful
  CREATED: 201, // New resource created
  ACCEPTED: 202, // Request accepted for processing
  NO_CONTENT: 204, // Request success but no content

  // ❌ Client Errors
  BAD_REQUEST: 400, // Invalid request data
  UNAUTHORIZED: 401, // Authentication failed
  FORBIDDEN: 403, // Authenticated but no permission
  NOT_FOUND: 404, // Resource not found
  METHOD_NOT_ALLOWED: 405, // HTTP method not allowed
  CONFLICT: 409, // Resource conflict (e.g., duplicate email)
  UNPROCESSABLE_ENTITY: 422, // Validation errors
  TOO_MANY_REQUESTS: 429, // Rate limiting

  // 🚨 Server Errors
  INTERNAL_SERVER_ERROR: 500, // General server error
  NOT_IMPLEMENTED: 501, // Endpoint not implemented
  BAD_GATEWAY: 502, // Invalid response from another server
  SERVICE_UNAVAILABLE: 503, // Server overloaded or down
  GATEWAY_TIMEOUT: 504, // Timeout waiting for response
};
