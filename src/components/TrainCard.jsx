'use client';

import { Clock, MapPin, AlertCircle, CheckCircle, TrendingUp } from 'lucide-react';

export default function TrainCard({ train }) {
    if (!train) return null;

    // Handle different data structures from API
    const trainNumber = train.train_number || train.trainNumber || 'N/A';
    const trainName = train.train_name || train.trainName || 'Unknown Train';
    const currentStation = train.current_station_name || train.currentStation || 'Unknown';
    const nextStation = train.next_station_name || train.nextStation || 'Unknown';
    const delay = train.delay || 0;
    const status = train.status || 'Unknown';

    // Determine status badge
    const getStatusBadge = () => {
        if (delay === 0) {
            return <span className="badge badge-success"><CheckCircle size={14} /> On Time</span>;
        } else if (delay < 15) {
            return <span className="badge badge-warning"><Clock size={14} /> {delay} min delay</span>;
        } else {
            return <span className="badge badge-danger"><AlertCircle size={14} /> {delay} min delay</span>;
        }
    };

    return (
        <div className="card animate-fade-in">
            {/* Header */}
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: 'var(--spacing-lg)',
                paddingBottom: 'var(--spacing-md)',
                borderBottom: '1px solid var(--color-border)',
            }}>
                <div>
                    <div style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 'var(--font-size-2xl)',
                        fontWeight: 'var(--font-weight-bold)',
                        color: 'var(--color-primary-light)',
                        marginBottom: 'var(--spacing-xs)',
                    }}>
                        {trainNumber}
                    </div>
                    <h3 style={{
                        fontSize: 'var(--font-size-xl)',
                        margin: 0,
                    }}>
                        {trainName}
                    </h3>
                </div>
                <div>
                    {getStatusBadge()}
                </div>
            </div>

            {/* Current Status */}
            <div className="grid grid-cols-2" style={{
                gap: 'var(--spacing-lg)',
                marginBottom: 'var(--spacing-lg)',
            }}>
                <div>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--spacing-sm)',
                        marginBottom: 'var(--spacing-xs)',
                        color: 'var(--color-text-muted)',
                        fontSize: 'var(--font-size-sm)',
                    }}>
                        <MapPin size={16} />
                        Current Station
                    </div>
                    <div style={{
                        fontSize: 'var(--font-size-lg)',
                        fontWeight: 'var(--font-weight-semibold)',
                    }}>
                        {currentStation}
                    </div>
                </div>

                <div>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--spacing-sm)',
                        marginBottom: 'var(--spacing-xs)',
                        color: 'var(--color-text-muted)',
                        fontSize: 'var(--font-size-sm)',
                    }}>
                        <TrendingUp size={16} />
                        Next Station
                    </div>
                    <div style={{
                        fontSize: 'var(--font-size-lg)',
                        fontWeight: 'var(--font-weight-semibold)',
                    }}>
                        {nextStation}
                    </div>
                </div>
            </div>

            {/* Progress Bar */}
            {train.route && train.route.length > 0 && (
                <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        marginBottom: 'var(--spacing-sm)',
                        fontSize: 'var(--font-size-sm)',
                        color: 'var(--color-text-muted)',
                    }}>
                        <span>Journey Progress</span>
                        <span>{(() => {
                            // Calculate progress based on current station position
                            const currentStationCode = train.current_station || train.currentStation;
                            const route = train.route || [];
                            const currentStationIndex = route.findIndex(
                                station => station.station_code === currentStationCode
                            );

                            if (currentStationIndex === -1 || route.length === 0) return '0%';

                            const progress = Math.round((currentStationIndex / (route.length - 1)) * 100);
                            return `${progress}%`;
                        })()}</span>
                    </div>
                    <div style={{
                        width: '100%',
                        height: '8px',
                        background: 'var(--color-surface-hover)',
                        borderRadius: 'var(--radius-full)',
                        overflow: 'hidden',
                    }}>
                        <div style={{
                            width: (() => {
                                // Calculate progress based on current station position
                                const currentStationCode = train.current_station || train.currentStation;
                                const route = train.route || [];
                                const currentStationIndex = route.findIndex(
                                    station => station.station_code === currentStationCode
                                );

                                if (currentStationIndex === -1 || route.length === 0) return '0%';

                                const progress = Math.round((currentStationIndex / (route.length - 1)) * 100);
                                return `${progress}%`;
                            })(),
                            height: '100%',
                            background: 'var(--gradient-primary)',
                            borderRadius: 'var(--radius-full)',
                            transition: 'width var(--transition-slow)',
                        }} />
                    </div>
                </div>
            )}

            {/* Additional Info */}
            <div style={{
                display: 'flex',
                gap: 'var(--spacing-md)',
                flexWrap: 'wrap',
            }}>
                {train.last_update && (
                    <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)' }}>
                        <Clock size={14} style={{ display: 'inline', marginRight: '4px' }} />
                        Updated: {new Date(train.last_update).toLocaleTimeString()}
                    </div>
                )}
                {train.platform && (
                    <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)' }}>
                        Platform: {train.platform}
                    </div>
                )}
            </div>

            {/* Action Buttons */}
            <div style={{
                display: 'flex',
                gap: 'var(--spacing-sm)',
                marginTop: 'var(--spacing-lg)',
                paddingTop: 'var(--spacing-md)',
                borderTop: '1px solid var(--color-border)',
            }}>
                <button className="btn btn-primary" style={{ flex: 1 }}>
                    View on Map
                </button>
                <button className="btn btn-secondary" style={{ flex: 1 }}>
                    Full Schedule
                </button>
            </div>
        </div>
    );
}
