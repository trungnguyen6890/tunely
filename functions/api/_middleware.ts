// API Middleware — CORS + Request Logging

import type { Env } from '../types';

export const onRequest: PagesFunction<Env> = async (context) => {
    // CORS headers
    const corsHeaders = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, X-Fingerprint',
    };

    // Handle CORS preflight
    if (context.request.method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: corsHeaders });
    }

    // Log request
    const start = Date.now();
    const url = new URL(context.request.url);

    try {
        const response = await context.next();

        // Clone response to add CORS headers
        const newResponse = new Response(response.body, response);
        Object.entries(corsHeaders).forEach(([key, value]) => {
            newResponse.headers.set(key, value);
        });

        // Log timing
        const duration = Date.now() - start;
        console.log(`${context.request.method} ${url.pathname} → ${response.status} (${duration}ms)`);

        return newResponse;
    } catch (err) {
        console.error(`${context.request.method} ${url.pathname} → ERROR:`, err);
        return new Response(
            JSON.stringify({ error: 'Internal server error' }),
            {
                status: 500,
                headers: { 'Content-Type': 'application/json', ...corsHeaders },
            }
        );
    }
};
