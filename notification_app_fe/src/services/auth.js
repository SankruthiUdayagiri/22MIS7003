// Core auth credentials (obtained via registration)
const userCredentials = {
  email: 'sankruthiudayagiri@gmail.com',
  name: 'sri krishna sankruthi udayagiri',
  rollNo: '22mis7003',
  accessCode: 'SfFuWg',
  clientID: '5d7a8cb7-57df-4ff9-9ae8-95b0702ac1b4',
  clientSecret: 'eDwQcxKyJNmXBARk',
  baseUrl: '/evaluation-service'
};

let _token = null;
let _expiry = 0;

export const getAuthToken = async (overrideBaseUrl = null) => {
  // Return cached token if valid
  if (_token && Date.now() < (_expiry - 60000)) {
    return _token;
  }

  const host = overrideBaseUrl || userCredentials.baseUrl;

  try {
    const res = await fetch(`${host}/auth`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: userCredentials.email,
        name: userCredentials.name,
        rollNo: userCredentials.rollNo,
        accessCode: userCredentials.accessCode,
        clientID: userCredentials.clientID,
        clientSecret: userCredentials.clientSecret
      })
    });

    if (!res.ok) return null;
    
    const json = await res.json();
    _token = json.access_token;
    _expiry = json.expires_in * 1000; 
    
    return _token;
  } catch (e) {
    console.error("Auth helper error:", e);
    return null;
  }
};

export const API_BASE_URL = userCredentials.baseUrl;
