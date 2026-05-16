import { getAuthToken, API_BASE_URL } from './auth';

/**
 * Reusable logging helper
 */
export const Log = async (stackType, logLevel, pkgName, msg, hostUrl = '/evaluation-service') => {
  const token = await getAuthToken(hostUrl);
  
  // Console logging for dev
  if (logLevel === 'error' || logLevel === 'fatal') {
    console.error(`[${pkgName.toUpperCase()}] ${msg}`);
  } else {
    console.log(`[${pkgName.toUpperCase()}] ${msg}`);
  }

  if (!token) return;

  try {
    const response = await fetch(`${hostUrl}/logs`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        stack: stackType.toLowerCase(),
        level: logLevel.toLowerCase(),
        package: pkgName.toLowerCase(),
        message: msg
      })
    });

    if (response.ok) {
      // Logged successfully to server
    }
  } catch (err) {
    console.error("Log upload failed:", err);
  }
};
