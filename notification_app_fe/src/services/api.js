import { getAuthToken, API_BASE_URL } from './auth';
import { Log } from './logger';

// Fetch the list of notifications from the server
export const fetchNotifications = async (options = {}) => {
  const { limit, page = 1, notification_type } = options;
  
  const token = await getAuthToken();
  if (!token) {
    Log("frontend", "error", "auth", "Auth token missing during fetch");
    return [];
  }

  try {
    // Build the request URL with proper query params
    const endpoint = new URL(`${API_BASE_URL}/notifications`, window.location.origin);
    if (limit) endpoint.searchParams.append('limit', limit);
    if (page) endpoint.searchParams.append('page', page);
    if (notification_type && notification_type !== 'All') {
       endpoint.searchParams.append('notification_type', notification_type);
    }

    const response = await fetch(endpoint.toString(), {
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    });
    
    if (response.ok) {
      const data = await response.json();
      const items = data.notifications || [];
      
      // Log successful fetch
      Log("frontend", "info", "api", `Fetched ${items.length} notifications`);
      return items;
    } else {
      Log("frontend", "warn", "api", `Server returned status: ${response.status}`);
    }
  } catch (err) {
    Log("frontend", "error", "api", `Network error: ${err.message}`);
  }

  return [];
};
