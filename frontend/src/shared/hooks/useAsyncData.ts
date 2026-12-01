import {useEffect, useState} from "react";

interface AsyncState<T> {
    data: T | null;
    loading: boolean;
    error: string | null;
}

interface SettledResult<T> {
    fetcher: () => Promise<T>;
    refreshKey: number;
    data: T | null;
    error: string | null;
}

export function useAsyncData<T>(
    fetcher: () => Promise<T>,
    errorMessage: string,
    refreshKey = 0
): AsyncState<T> {
    const [settled, setSettled] = useState<SettledResult<T> | null>(null);

    useEffect(() => {
        let cancelled = false;

        fetcher()
            .then((data) => {
                if (!cancelled) setSettled({fetcher, refreshKey, data, error: null});
            })
            .catch((err: unknown) => {
                if (cancelled) return;
                console.error(errorMessage, err);
                setSettled({fetcher, refreshKey, data: null, error: errorMessage});
            });

        return () => {
            cancelled = true;
        };
    }, [fetcher, errorMessage, refreshKey]);

    const current = settled?.fetcher === fetcher && settled.refreshKey === refreshKey ? settled : null;

    return {
        data: current?.data ?? null,
        error: current?.error ?? null,
        loading: current === null,
    };
}