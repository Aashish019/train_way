import { NextResponse } from 'next/server';

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://whereismytrain.org.in/api';

export async function GET(request) {
    const { searchParams } = new URL(request.url);
    const trainNo = searchParams.get('trainNo');

    if (!trainNo) {
        return NextResponse.json(
            { success: false, error: 'Train number is required' },
            { status: 400 }
        );
    }

    try {
        const url = `${BASE_URL}/trains/live-status?trainNo=${trainNo}`;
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
        console.error('Live status API error:', error);
        return NextResponse.json(
            { success: false, error: error.message },
            { status: 500 }
        );
    }
}
