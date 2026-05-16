const CONFIG = {
  email: 'sankruthiudayagiri@gmail.com',
  name: 'sri krishna sankruthi udayagiri',
  rollNo: '22mis7003',
  accessCode: 'SfFuWg',
  clientID: '5d7a8cb7-57df-4ff9-9ae8-95b0702ac1b4',
  clientSecret: 'eDwQcxKyJNmXBARk',
  baseUrl: '/evaluation-service' // Proxied in frontend, use full URL in standalone
};

let cachedToken = null;
let tokenExpiry = 0;

export const getAuthToken = async (customBaseUrl = null) => {
  if (cachedToken && Date.now() < (tokenExpiry - 60000)) {
    return cachedToken;
  }

  const baseUrl = customBaseUrl || CONFIG.baseUrl;

  try {
    const response = await fetch(`${baseUrl}/auth`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: CONFIG.email,
        name: CONFIG.name,
        rollNo: CONFIG.rollNo,
        accessCode: CONFIG.accessCode,
        clientID: CONFIG.clientID,
        clientSecret: CONFIG.clientSecret
      })
    });

    if (!response.ok) throw new Error('Authentication failed');
    
    const data = await response.json();
    cachedToken = data.access_token;
    tokenExpiry = data.expires_in * 1000; 
    
    return cachedToken;
  } catch (error) {
    console.error("Auth Error:", error);
    return null;
  }
};
