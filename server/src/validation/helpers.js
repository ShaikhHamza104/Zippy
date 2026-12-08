/**
 * Zod v4 helper preserving Zod v3 `required_error` semantics
 * (applies custom message only when the input field is missing/undefined).
 * @param {string} message
 */
export const reqErr = (message) => ({
  error: (iss) => (iss.input === undefined ? message : undefined),
});
