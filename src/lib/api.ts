// API fetch wrapper with fingerprint header

import { getFingerprint } from './fingerprint';
import { API_BASE } from './constants';
import type { ApiResult } from '@/types';

interface FetchOptions {
    method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
    body?: unknown;
}

export async function apiFetch<T>(
    path: string,
    options: FetchOptions = {}
): Promise<ApiResult<T>> {
    const { method = 'GET', body } = options;

    try {
        const headers: Record<string, string> = {
            'X-Fingerprint': getFingerprint(),
        };

        if (body) {
            headers['Content-Type'] = 'application/json';
        }

        const res = await fetch(`${API_BASE}${path}`, {
            method,
            headers,
            body: body ? JSON.stringify(body) : undefined,
        });

        const json = await res.json() as ApiResult<T>;

        if (!res.ok) {
            return { error: json.error ?? `Request failed (${res.status})` };
        }

        return json;
    } catch (err) {
        return { error: err instanceof Error ? err.message : 'Network error' };
    }
}
