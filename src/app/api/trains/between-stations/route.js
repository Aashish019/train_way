import { NextResponse } from 'next/server';

const BASE_URL = 'https://whereismytrain.org.in/api';

export async function GET(request) {
    const { searchParams } = new URL(request.url);
    const from = searchParams.get('from');
    const to = searchParams.get('to');

    if (!from || !to) {
        return NextResponse.json(
            { success: false, error: 'Both from and to station codes are required' },
            { status: 400 }
        );
    }

    try {
        const url = `${BASE_URL}/trains/between-stations?from=${from}&to=${to}`;
        const response = await fetch(url, {
            headers: {
                'Accept': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }

        const data = await response.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error('Between stations API error:', error);
        return NextResponse.json(
            { success: false, error: error.message },
            { status: 500 }
        );
    }
}
