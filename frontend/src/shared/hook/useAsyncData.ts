import {useEffect, useState} from "react";

interface AsyncState<T> {
    data: T | null;
    loading: boolean;
    error: string | null;
}

interface SettledResult<T> {
    fetcher: () => Promise<T>;
    data: T | null;
    error: string | null;
}

export function useAsyncData<T>(
    fetcher: () => Promise<T>,
    errorMessage: string
): AsyncState<T> {
    const [settled, setSettled] = useState<SettledResult<T> | null>(null);

    useEffect(() => {
        let cancelled = false;

        fetcher()
            .then((data) => {
                if (!cancelled) setSettled({fetcher, data, error: null});
            })
            .catch((err: unknown) => {
                if (cancelled) return;
                console.error(errorMessage, err);
                setSettled({fetcher, data: null, error: errorMessage});
            });

        return () => {
            cancelled = true;
        };
    }, [fetcher, errorMessage]);

    const current = settled?.fetcher === fetcher ? settled : null;

    return {
        data: current?.data ?? null,
        error: current?.error ?? null,
        loading: current === null,
    };
}