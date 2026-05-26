const API_URL = process.env.EXPO_PUBLIC_API_URL || "http://127.0.0.1:4002/api";
let accessToken = "";

type RequestOptions = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
};

export function setAccessToken(token: string) {
  accessToken = token;
}

export async function loginRequest(username: string, password: string) {
  const response = await fetch(`${API_URL}/auth/login/`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, password }),
  });

  if (!response.ok) {
    throw new Error("No fue posible iniciar sesión.");
  }

  return response.json();
}

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = "GET", body } = options;
  const isJsonBody = body !== undefined && !(body instanceof FormData);

  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers: {
      Accept: "application/json",
      ...(isJsonBody ? { "Content-Type": "application/json" } : {}),
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
    },
    ...(body !== undefined
      ? {
          body: isJsonBody ? JSON.stringify(body) : (body as BodyInit),
        }
      : {}),
  });

  if (!response.ok) {
    throw new Error(`Error ${response.status}: no fue posible obtener los datos.`);
  }

  if (response.status === 204) {
    return null as T;
  }

  return response.json() as Promise<T>;
}

export function postRequest<T>(path: string, body: unknown) {
  return apiRequest<T>(path, { method: "POST", body });
}

export function putRequest<T>(path: string, body: unknown) {
  return apiRequest<T>(path, { method: "PUT", body });
}

export function deleteRequest(path: string) {
  return apiRequest<null>(path, { method: "DELETE" });
}

export function fetchProfile() {
  return apiRequest("/auth/me/");
}

export function logoutRequest() {
  return postRequest("/auth/logout/", {});
}
