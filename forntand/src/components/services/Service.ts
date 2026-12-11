const configuredBaseUrl = import.meta.env.VITE_API_URL?.trim()
const BASE_URL = (
  configuredBaseUrl ||
  (import.meta.env.DEV ? "http://localhost:3000" : window.location.origin)
).replace(/\/+$/, "")

function defaultHeaders(hasJsonBody = true): HeadersInit {
  const token = sessionStorage.getItem("token")
  return {
    ...(hasJsonBody ? { "Content-Type": "application/json" } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  }
}

const REQUEST_TIMEOUT = 15000

function fetchWithTimeout(
  url: string,
  options: RequestInit,
  timeout: number = REQUEST_TIMEOUT
): Promise<Response> {
  const controller = new AbortController()
  const id = setTimeout(() => controller.abort(), timeout)

  return fetch(url, { ...options, signal: controller.signal }).finally(
    () => clearTimeout(id)
  )
}

function apiUrl(path: string): string {
  return `${BASE_URL}/${path.replace(/^\/+/, "")}`
}

function limparSessao() {
  sessionStorage.removeItem("token");
  sessionStorage.removeItem("email");
  sessionStorage.removeItem("codigo");
  sessionStorage.removeItem("tipoConta");
  Object.keys(sessionStorage).forEach((chave) => {
    if (chave.startsWith("veiculos-deletados:")) {
      sessionStorage.removeItem(chave);
    }
  });
}

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const message = await res.text().catch(() => `HTTP ${res.status}`)
    if (res.status === 401) {
      limparSessao();
      window.location.href = "/login";
    }
    throw new Error(message || `HTTP ${res.status}`)
  }
  if (res.status === 204) return undefined as T
  return res.json() as Promise<T>
}

function toQueryString(params?: Record<string, unknown>): string {
  if (!params || Object.keys(params).length === 0) return ""
  const entries = Object.entries(params).map(([k, v]) => [k, String(v)])
  return "?" + new URLSearchParams(entries).toString()
}

export const Service = {
  async GET<TResponse>(
    path: string,
    params?: Record<string, unknown>
  ): Promise<TResponse> {
    const url = `${apiUrl(path)}${toQueryString(params)}`
    const res = await fetchWithTimeout(url, {
      method: "GET",
      headers: defaultHeaders(false),
    })
    return handleResponse<TResponse>(res)
  },

  async POST<TBody, TResponse>(
    path: string,
    body?: TBody
  ): Promise<TResponse> {
    const res = await fetchWithTimeout(apiUrl(path), {
      method: "POST",
      headers: defaultHeaders(),
      body: body ? JSON.stringify(body) : undefined,
    })
    return handleResponse<TResponse>(res)
  },

  async PUT<TBody, TResponse>(
    path: string,
    body?: TBody
  ): Promise<TResponse> {
    const res = await fetchWithTimeout(apiUrl(path), {
      method: "PUT",
      headers: defaultHeaders(),
      body: body ? JSON.stringify(body) : undefined,
    })
    return handleResponse<TResponse>(res)
  },

  async PATCH<TBody extends object, TResponse>(
    path: string,
    body?: Partial<TBody>
  ): Promise<TResponse> {
    const res = await fetchWithTimeout(apiUrl(path), {
      method: "PATCH",
      headers: defaultHeaders(),
      body: body ? JSON.stringify(body) : undefined,	
    })
    return handleResponse<TResponse>(res)
  },

  async DELETE<TResponse = void>(path: string): Promise<TResponse> {
    const res = await fetchWithTimeout(apiUrl(path), {
      method: "DELETE",
      headers: defaultHeaders(false),
    })
    return handleResponse<TResponse>(res)
  },
}