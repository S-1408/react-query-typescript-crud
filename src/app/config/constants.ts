export const constants = {
  REQUEST_TIMEOUT: 10000,
  DEFAULT_PAGE: 1,
  DEFAULT_LANGUAGE: "en",
} as const;


// Not everything belongs in .env.
// Ask yourself 
// Can this value change depending on the environment? 
// If YES
// ↓
// .env
// Examples
// API URL
// Analytics enabled
// Logger enabled
// Mock API enabled

// If NO
// ↓
// constants.ts
// Examples
// Default avatar
// Date format
// Pagination labels
// Timeout (if same everywhere)
// Default animation duration
