import { getAuthToken } from './auth';

/**
 * Reusable Log function for the campus notification service
 * @param {string} stack - "frontend" | "backend"
 * @param {string} level - "debug" | "info" | "warn" | "error" | "fatal"
 * @param {string} pkg - "api" | "component" | "hook" | "page" | "state" | "style" | "auth" | "config" | "middleware" | "utils"
 * @param {string} message - Descriptive message
 * @param {string} baseUrl - Base URL for the log service
 */
export const Log = async (stack, level, pkg, message, baseUrl = '/evaluation-service') => {
  const token = await getAuthToken(baseUrl);
  
  // Local visibility
  const consoleMethod = ['error', 'fatal'].includes(level) ? 'error' : level === 'warn' ? 'warn' : 'log';
  console[consoleMethod](`[${stack.toUpperCase()}] [${pkg.toUpperCase()}] ${message}`);

  if (!token) return;

  try {
    const response = await fetch(`${baseUrl}/logs`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        stack: stack.toLowerCase(),
        level: level.toLowerCase(),
        package: pkg.toLowerCase(),
        message
      })
    });

    if (response.ok) {
      // Log successfully sent to evaluation server
    }
  } catch (error) {
    console.error("Failed to send remote log:", error);
  }
};
