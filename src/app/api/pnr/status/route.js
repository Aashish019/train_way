import { NextResponse } from 'next/server';
import { checkPNRStatus } from 'irctc-connect';

// Vercel serverless function timeout configuration
export const maxDuration = 10; // seconds

// Timeout wrapper for the PNR check
function withTimeout(promise, timeoutMs = 8000) {
    return Promise.race([
        promise,
        new Promise((_, reject) =>
            setTimeout(() => reject(new Error('PNR check is taking longer than expected. Please try again.')), timeoutMs)
        )
    ]);
}

export async function GET(request) {
    const { searchParams } = new URL(request.url);
    const pnr = searchParams.get('pnr');

    if (!pnr) {
        return NextResponse.json(
            { success: false, error: 'PNR number is required' },
            { status: 400 }
        );
    }

    try {
        // Fetch PNR status with timeout (8 seconds to leave buffer for Vercel's 10s limit)
        const pnrStatus = await withTimeout(checkPNRStatus(pnr), 8000);

        if (!pnrStatus || !pnrStatus.success) {
            return NextResponse.json(
                { success: false, error: pnrStatus?.error || 'No PNR data found or invalid PNR number' },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            data: pnrStatus.data
        });

    } catch (error) {
        console.error('PNR Status API Error:', error);

        // Check if it's a timeout error
        if (error.message.includes('taking longer than expected')) {
            return NextResponse.json(
                { success: false, error: error.message },
                { status: 504 } // Gateway Timeout
            );
        }

        return NextResponse.json(
            { success: false, error: 'Failed to fetch PNR status. Please try again later.' },
            { status: 500 }
        );
    }
}
