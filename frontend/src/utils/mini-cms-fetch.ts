import axios, { AxiosHeaders, type AxiosRequestHeaders } from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URI as string,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      // Ensure headers object exists
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

type Method = "get" | "post" | "put" | "patch" | "delete";

const request = async <T>(
  method: Method,
  endpoint: string,
  data?: Record<string, unknown> | FormData,
  params?: Record<string, unknown>,
  headers?: AxiosHeaders
): Promise<T> => {
  try {
    const response = await api.request<T>({
      url: endpoint,
      method,
      data,
      params,
      ...(headers ? { headers } : {}),
    });
    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      throw error.response?.data || error.message;
    }
    throw error instanceof Error ? error.message : String(error);
  }
};

const miniCMSFetch = {
  get: <T>(endpoint: string, params?: Record<string, unknown>) =>
    request<T>("get", endpoint, undefined, params),

  post: <T>(
    endpoint: string,
    data?: Record<string, unknown> | FormData,
    options?: { headers?: AxiosRequestHeaders }
  ) =>
    request<T>(
      "post",
      endpoint,
      data,
      undefined,
      options?.headers || undefined
    ),
  put: <T>(
    endpoint: string,
    data?: Record<string, unknown> | FormData,
    options?: { headers?: AxiosRequestHeaders }
  ) =>
    request<T>("put", endpoint, data, undefined, options?.headers || undefined),
  patch: <T>(
    endpoint: string,
    data?: Record<string, unknown> | FormData,
    options?: { headers?: AxiosRequestHeaders }
  ) =>
    request<T>(
      "patch",
      endpoint,
      data,
      undefined,
      options?.headers || undefined
    ),
  delete: <T>(endpoint: string) => request<T>("delete", endpoint),
};

export default miniCMSFetch;
