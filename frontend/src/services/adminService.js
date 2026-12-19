import {
  api,
  clearTokens,
  getAccessToken,
  getRefreshToken,
  setTokens,
} from "./api.js";

export async function adminLogin(credentials) {
  const data = await api.post("/auth/login", credentials);
  setTokens({
    accessToken: data.accessToken,
    refreshToken: data.refreshToken,
  });
  return data.admin;
}

export async function adminLogout() {
  const refreshToken = getRefreshToken();
  try {
    // Server side refresh token revoke (best effort).
    await api.authPost("/auth/logout", { refreshToken });
  } catch {
    // Ignore network/auth errors — local tokens hamesha clear karo.
  } finally {
    clearTokens();
  }
}

export async function fetchMe() {
  if (!getAccessToken() && !getRefreshToken()) return null;
  try {
    const data = await api.authGet("/auth/me");
    return data.admin;
  } catch {
    clearTokens();
    return null;
  }
}

export async function fetchProducts() {
  return api.get("/products");
}

export async function createProduct(product) {
  return api.authPost("/products", product);
}

export async function updateProduct(id, product) {
  return api.authPut(`/products/${id}`, product);
}

export async function deleteProduct(id) {
  return api.authDelete(`/products/${id}`);
}

export async function fetchSiteContent() {
  const data = await api.get("/content/site");
  return data.data;
}

export async function saveSiteContent(content) {
  const data = await api.authPut("/content/site", { data: content });
  return data.data;
}
