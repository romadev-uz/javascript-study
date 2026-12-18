export async function request(path, method = 'GET', data) {
  try {
    const options = { method, credentials: 'same-origin' };
    if (method !== 'GET') {
      options.headers = { 'Content-Type': 'application/json' };
      options.body = JSON.stringify(data ?? {});
    }
    const response = await fetch('/api' + path, options);
    return await response.json();
  } catch {
    return { success: false, error: "Serverga ulanib bo'lmadi. Qayta urinib ko'ring." };
  }
}

export const login = data => request('/auth/login', 'POST', data);
export const register = data => request('/auth/register', 'POST', data);
export const logout = () => request('/auth/logout', 'POST');
export const getCurrentUser = () => request('/auth/me');
export const updateProfile = data => request('/auth/me', 'PATCH', data);
