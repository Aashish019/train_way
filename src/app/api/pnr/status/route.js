import { NextResponse } from 'next/server';
import { checkPNRStatus } from 'irctc-connect';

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
        // Fetch PNR status using irctc-connect
        const pnrStatus = await checkPNRStatus(pnr);

        if (!pnrStatus || !pnrStatus.success) {
            return NextResponse.json(
                { success: false, error: pnrStatus?.error || 'Failed to fetch PNR status' },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            data: pnrStatus.data
        });

    } catch (error) {
        console.error('PNR Status API Error:', error);
        return NextResponse.json(
            { success: false, error: 'Failed to fetch PNR status. Please try again later.' },
            { status: 500 }
        );
    }
}
