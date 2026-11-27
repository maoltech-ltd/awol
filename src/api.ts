import axios from 'axios';

// naijup-blog Django API. NEXT_PUBLIC_* is inlined at build time.
const api = axios.create({
  baseURL: (process.env.NEXT_PUBLIC_BASE_URL as string) || 'http://127.0.0.1:8000/api/',
  timeout: 30000,
});

// Called when an authenticated request comes back 401 (expired/invalid JWT).
// Registered by ReduxProvider so this module doesn't import the store (cycle).
let unauthorizedHandler: (() => void) | null = null;
export function onUnauthorized(handler: () => void) {
  unauthorizedHandler = handler;
}

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const sentToken = Boolean(error?.config?.headers?.Authorization);
    if (error?.response?.status === 401 && sentToken && unauthorizedHandler) {
      unauthorizedHandler();
    }
    return Promise.reject(error);
  }
);

export default api;
