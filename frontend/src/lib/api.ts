// frontend/src/lib/api.ts

export class ApiError<T = unknown> extends Error {
  status?: number;
  payload?: T;

  constructor(message: string, status?: number, payload?: T) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.payload = payload;
  }
}

/**
 * Normalize API base URL.
 * - When opened via IP/LAN (e.g. 192.168.1.11:8080), always use same-origin "/api" so the request hits this host (Vite proxy or Nginx).
 * - On localhost with no env set, points to http://localhost:8000/api so the dev frontend can reach the backend.
 * - Otherwise uses VITE_API_BASE_URL or "/api" (same-origin for production).
 */
function getApiBaseUrl(): string {
  const hostname = typeof window !== "undefined" ? window.location.hostname : "";
  const isLocalhost = hostname === "localhost" || hostname === "127.0.0.1";

  const raw = import.meta.env.VITE_API_BASE_URL as string | undefined;
  const base = !raw ? "/api" : (raw.endsWith("/") ? raw.slice(0, -1) : raw);

  // In dev, always use same-origin /api so Vite's proxy handles the request (avoids CORS
  // when the page is opened as 127.0.0.1 vs localhost, or on a LAN IP).
  if (import.meta.env.DEV && typeof window !== "undefined") {
    return "/api";
  }
  // Production: same-origin when not on localhost (Nginx proxies /api to the backend).
  if (typeof window !== "undefined" && !isLocalhost) {
    return "/api";
  }
  return base;
}

/**
 * Build a full API URL from a relative endpoint
 * Example:
 *   buildUrl("/request-demo/") -> http://localhost:8000/api/request-demo/ (on localhost) or /api/request-demo/ (production)
 */
const buildUrl = (endpoint: string) => {
  const apiBase = getApiBaseUrl();
  const normalizedEndpoint = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  return `${apiBase}${normalizedEndpoint}`;
};

function getErrorMessage(body: unknown, fallback: string): string {
  if (body && typeof body === "object") {
    if ("message" in body && typeof (body as { message: string }).message === "string") {
      return (body as { message: string }).message;
    }
    if ("error" in body && typeof (body as { error: string }).error === "string") {
      return (body as { error: string }).error;
    }
  }
  return fallback;
}

/**
 * POST JSON helper
 */
export async function postJson<TResponse, TPayload>(
  endpoint: string,
  payload: TPayload,
  init?: RequestInit
): Promise<TResponse> {
  const response = await fetch(buildUrl(endpoint), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
    body: JSON.stringify(payload),
    ...init,
  });

  const isJson =
    response.headers.get("content-type")?.includes("application/json");

  const body = isJson ? await response.json() : null;

  if (!response.ok) {
    const message = getErrorMessage(body, response.statusText || "Request failed");
    throw new ApiError(message, response.status, body ?? undefined);
  }

  return (body ?? {}) as TResponse;
}

/**
 * GET JSON helper
 */
export async function getJson<TResponse>(
  endpoint: string,
  init?: RequestInit
): Promise<TResponse> {
  const response = await fetch(buildUrl(endpoint), {
    method: "GET",
    headers: {
      ...(init?.headers ?? {}),
    },
    ...init,
  });

  const isJson =
    response.headers.get("content-type")?.includes("application/json");

  const body = isJson ? await response.json() : null;

  if (!response.ok) {
    const message = getErrorMessage(body, response.statusText || "Request failed");
    throw new ApiError(message, response.status, body ?? undefined);
  }

  return (body ?? {}) as TResponse;
}
