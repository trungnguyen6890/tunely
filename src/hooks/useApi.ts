import { useState, useEffect, useCallback } from 'react';
import { apiFetch } from '@/lib/api';

export function useApi<T>(path: string) {
    const [data, setData] = useState<T | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    const fetchData = useCallback(async () => {
        setLoading(true);
        setError(null);

        const res = await apiFetch<T>(path);

        if ('data' in res && res.data) {
            setData(res.data);
        } else if ('error' in res) {
            setError(res.error ?? 'Unknown error');
        }

        setLoading(false);
    }, [path]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    return { data, error, loading, refetch: fetchData };
}
