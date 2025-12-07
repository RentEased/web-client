import { API_BASE_URL } from "@/config";
import { t } from "@/i18n";
import { getAccessToken, removeAccessToken, storeAccessToken } from "@/utils/tokenStorage";

const errorMessages = {
    unexpected: () => t("errors.unexpected", "Something went wrong. Please try again."),
};

interface HttpClientRequestInit extends RequestInit {
    token?: string; // optional manual override
    retry?: boolean; // internal flag to avoid infinite loops
}

const isJsonLike = (headers: Headers) => headers.get("content-type")?.includes("application/json");

const serializeBody = (body: unknown): BodyInit | undefined => {
    if (!body) return undefined;
    if (typeof FormData !== "undefined" && body instanceof FormData) return body;
    if (typeof body === "string" || body instanceof Blob || body instanceof ArrayBuffer) return body as BodyInit;
    return JSON.stringify(body);
};

const buildHeaders = (customHeaders: HeadersInit | undefined, token: string | undefined, body: unknown) => {
    const base: Record<string, string> = {
        Accept: "application/json",
    };
    if (token) base["Authorization"] = `Bearer ${token}`;
    // Only set Content-Type when sending a non-FormData body
    if (body && !(typeof FormData !== "undefined" && body instanceof FormData)) {
        base["Content-Type"] = "application/json";
    }
    return { ...base, ...(customHeaders as object) } as HeadersInit;
};

const parseResponse = async (response: Response) => {
    const payload = isJsonLike(response.headers) ? await response.json() : await response.text();
    if (!response.ok) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const message = (payload as any)?.message || payload || errorMessages.unexpected();
        throw new Error(String(message));
    }
    return payload;
};

const refreshAccessToken = async (): Promise<string | undefined> => {
    // Use cookies for refresh; backend should validate the refresh token from httpOnly cookie
    const resp = await fetch(`${API_BASE_URL}/auth/refresh`, {
        method: "POST",
        credentials: "include",
        headers: { Accept: "application/json" },
    });
    if (!resp.ok) return undefined;
    const data = isJsonLike(resp.headers) ? await resp.json() : await resp.text();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const token = (data as any)?.accessToken ?? (data as any)?.access;
    if (token) {
        storeAccessToken(token)
    } else {
        removeAccessToken()
    }
    return token;
};

const request = async (path: string, body: unknown, options: HttpClientRequestInit = {}) => {
    const serializedBody = serializeBody(body);
    if (serializedBody) {
        options.body = serializedBody;
    }
    const tokenToUse = options.token ?? getAccessToken()?.accessToken ?? undefined;
    options.headers = buildHeaders(options.headers, tokenToUse, body);
    options.credentials = "include";

    try {
        const response = await fetch(`${API_BASE_URL}${path}`, options);
        // If unauthorized, check if cookie exists, then attempt refresh once
        if (response.status === 401 && !options.retry) {
            removeAccessToken();
            if (document.cookie.includes("refreshToken=")) {
                const newToken = await refreshAccessToken();
                if (newToken) {
                    return request(path, { ...options, token: newToken, retry: true });
                }
            }
        }
        return await parseResponse(response);
    } catch (err) {
        throw err;
    }
};

const get = (path: string, options: Omit<HttpClientRequestInit, "method"> = {}) => request(path, { ...options, method: "GET" });
const del = (path: string, options: Omit<HttpClientRequestInit, "method"> = {}) => request(path, { ...options, method: "DELETE" });
const post = (path: string, body?: unknown, options: Omit<HttpClientRequestInit, "method"> = {}) => request(path, body, { ...options, method: "POST" });
const put = (path: string, body?: unknown, options: Omit<HttpClientRequestInit, "method"> = {}) => request(path, body, { ...options, method: "PUT" });

// Export a simple API surface
export const httpClient = {
    request,
    get,
    delete: del,
    post,
    put,
};
