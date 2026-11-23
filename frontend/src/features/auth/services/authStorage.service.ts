import type {AuthUser} from '../types/auth.types';

export const AUTH_STORAGE_KEY = 'auth';

export interface StoredAuth {
    token: string | null;
    tokenType: string;
    user: AuthUser | null;
}

export const EMPTY_AUTH: StoredAuth = {token: null, tokenType: 'Bearer', user: null};

export const authStorage = {
    read(): StoredAuth {
        try {
            const raw = localStorage.getItem(AUTH_STORAGE_KEY);
            if (!raw) return EMPTY_AUTH;

            const parsed = JSON.parse(raw) as Partial<StoredAuth>;
            const auth = typeof parsed.token === 'string' && parsed.token.length > 0 && parsed.user
                ? {
                    token: parsed.token,
                    tokenType: typeof parsed.tokenType === 'string' && parsed.tokenType
                        ? parsed.tokenType
                        : 'Bearer',
                    user: parsed.user,
                }
                : EMPTY_AUTH;
            return auth;
        } catch {
            return EMPTY_AUTH;
        }
    },

    save(token: string, tokenType: string, user: AuthUser): void {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({token, tokenType, user}));
    },

    clear(): void {
        localStorage.removeItem(AUTH_STORAGE_KEY);
    },
};
