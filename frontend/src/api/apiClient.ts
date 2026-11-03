import { authStorage } from '../features/auth/services/authStorage';

export class ApiError extends Error {
    readonly status: number;

    constructor(status: number, message: string) {
        super(message);
        this.name = 'ApiError';
        this.status = status;
    }
}

let unauthorizedHandler: () => void = () => {};

export function setUnauthorizedHandler(handler: () => void): void {
    unauthorizedHandler = handler;
}

interface ApiFetchOptions extends Omit<RequestInit, 'body' | 'headers'> {
    body?: unknown;
    headers?: Record<string, string>;
    authenticated?: boolean;
}

export async function apiFetch<T>(
    url: string,
    { body, headers, authenticated = true, ...init }: ApiFetchOptions = {},
): Promise<T> {
    const { token, tokenType } = authStorage.read();
    const requestHeaders: Record<string, string> = {};

    if (body !== undefined) {
        requestHeaders['Content-Type'] = 'application/json';
    }
    if (authenticated && token) {
        requestHeaders.Authorization = `${tokenType} ${token}`;
    }
    Object.assign(requestHeaders, headers);

    const response = await fetch(url, {
        ...init,
        headers: requestHeaders,
        body: body !== undefined ? JSON.stringify(body) : undefined,
    });

    if (response.status === 401 && authenticated && token) {
        unauthorizedHandler();
    }

    if (!response.ok) {
        const problem = (await response.json().catch(() => null)) as { message?: string } | null;
        throw new ApiError(response.status, problem?.message ?? `Erreur HTTP ${response.status}`);
    }

    if (response.status === 204) {
        return undefined as T;
    }

    return response.json() as Promise<T>;
}
