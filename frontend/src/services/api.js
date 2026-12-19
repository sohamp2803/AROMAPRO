const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

const ACCESS_TOKEN_KEY = "aromapro_admin_access_token";
const REFRESH_TOKEN_KEY = "aromapro_admin_refresh_token";

export function getAccessToken() {
  return localStorage.getItem(ACCESS_TOKEN_KEY);
}

export function getRefreshToken() {
  return localStorage.getItem(REFRESH_TOKEN_KEY);
}

export function setTokens({ accessToken, refreshToken } = {}) {
  if (accessToken) localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
  else localStorage.removeItem(ACCESS_TOKEN_KEY);

  if (refreshToken) localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
  else localStorage.removeItem(REFRESH_TOKEN_KEY);
}

export function clearTokens() {
  setTokens({ accessToken: null, refreshToken: null });
}

async function parseResponse(response) {
  try {
    return await response.json();
  } catch {
    return null;
  }
}

// Single-flight refresh: agar ek saath multiple requests 401 aayein to
// sirf ek hi refresh call jaye aur baaki usi ka result use karein.
let refreshPromise = null;

async function refreshAccessToken() {
  const refreshToken = getRefreshToken();
  if (!refreshToken) return null;

  if (!refreshPromise) {
    refreshPromise = (async () => {
      try {
        const response = await fetch(`${API_BASE}/auth/refresh`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ refreshToken }),
        });

        if (!response.ok) {
          clearTokens();
          return null;
        }

        const data = await parseResponse(response);
        if (!data?.accessToken) {
          clearTokens();
          return null;
        }

        setTokens({ accessToken: data.accessToken, refreshToken: data.refreshToken });
        return data;
      } catch {
        return null;
      } finally {
        refreshPromise = null;
      }
    })();
  }

  return refreshPromise;
}

async function request(path, { method = "GET", body, auth = false, retry = true } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (auth) {
    const token = getAccessToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  let data = await parseResponse(response);

  // Access token expire ho gaya? refresh karke ek baar retry karo.
  if (response.status === 401 && auth && retry) {
    const refreshed = await refreshAccessToken();
    if (refreshed) {
      return request(path, { method, body, auth, retry: false });
    }
    const error = new Error(data?.message || "Session expired. Please log in again.");
    error.status = 401;
    error.code = "SESSION_EXPIRED";
    throw error;
  }

  if (!response.ok) {
    const error = new Error(data?.message || `Request failed (${response.status})`);
    error.status = response.status;
    error.code = data?.code;
    throw error;
  }

  return data;
}

export const api = {
  get: (path) => request(path),
  post: (path, body) => request(path, { method: "POST", body }),
  authGet: (path) => request(path, { auth: true }),
  authPost: (path, body) => request(path, { method: "POST", body, auth: true }),
  authPut: (path, body) => request(path, { method: "PUT", body, auth: true }),
  authDelete: (path) => request(path, { method: "DELETE", auth: true }),
};
