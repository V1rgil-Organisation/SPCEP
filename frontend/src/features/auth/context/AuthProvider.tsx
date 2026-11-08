import {type ReactNode, useCallback, useEffect, useMemo, useState} from 'react';
import {setTokenProvider, setUnauthorizedHandler} from '../../../shared/api/apiClient';
import {AuthContext, type AuthContextValue} from './AuthContext';
import {login as loginRequest} from '../services/auth.service';
import {AUTH_STORAGE_KEY, authStorage, EMPTY_AUTH, type StoredAuth} from '../services/authStorage.service';
import type {LoginRequest} from '../types/auth.types';
import {getTokenExpiration, isTokenExpired} from '../utils/jwt';

const MAX_TIMEOUT_MS = 2 ** 31 - 1;

function loadInitialAuth(): StoredAuth {
    const stored = authStorage.read();
    if (stored.token && isTokenExpired(stored.token)) {
        authStorage.clear();
        return EMPTY_AUTH;
    }
    return stored;
}

export function AuthProvider({children}: { children: ReactNode }) {
    const [auth, setAuth] = useState<StoredAuth>(loadInitialAuth);

    const login = useCallback(async (credentials: LoginRequest) => {
        const {token, tokenType} = await loginRequest(credentials);
        const user = {id: null, name: credentials.name};
        authStorage.save(token, tokenType, user);
        setAuth({token, tokenType, user});
    }, []);

    const logout = useCallback(() => {
        authStorage.clear();
        setAuth(EMPTY_AUTH);
    }, []);

    useEffect(() => {
        setUnauthorizedHandler(logout);
        setTokenProvider(() => {
            const current = authStorage.read();
            return {token: current.token, tokenType: current.tokenType};
        });
    }, [logout]);

    useEffect(() => {
        if (!auth.token) return;

        const expiration = getTokenExpiration(auth.token);
        if (expiration === null) return;

        const delay = Math.max(expiration - Date.now(), 0);
        if (delay > MAX_TIMEOUT_MS) return;

        const timeoutId = window.setTimeout(logout, delay);
        return () => window.clearTimeout(timeoutId);
    }, [auth.token, logout]);

    useEffect(() => {
        function handleStorage(event: StorageEvent) {
            if (event.key === AUTH_STORAGE_KEY || event.key === null) {
                setAuth(loadInitialAuth());
            }
        }

        window.addEventListener('storage', handleStorage);
        return () => window.removeEventListener('storage', handleStorage);
    }, []);

    const value = useMemo<AuthContextValue>(
        () => ({user: auth.user, isAuthenticated: Boolean(auth.token), login, logout}),
        [auth, login, logout],
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
