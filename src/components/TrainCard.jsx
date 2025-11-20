'use client';

import { Clock, MapPin, AlertCircle, CheckCircle, TrendingUp } from 'lucide-react';
import { useEffect, useRef } from 'react';

export default function TrainCard({ train }) {
    const currentStationRef = useRef(null);

    // Auto-scroll to current station when component mounts or train changes
    useEffect(() => {
        if (currentStationRef.current) {
            currentStationRef.current.scrollIntoView({
                behavior: 'smooth',
                block: 'center',
            });
        }
    }, [train?.current_station]);

    if (!train) return null;

    // Handle different data structures from API
    const trainNumber = train.train_number || train.trainNumber || 'N/A';
    const trainName = train.train_name || train.trainName || 'Unknown Train';
    const currentStation = train.current_station_name || train.currentStation || 'Unknown';
    const nextStation = train.next_station_name || train.nextStation || 'Unknown';
    const delay = train.delay || 0;
    const status = train.status || 'Unknown';
    const currentStationCode = train.current_station || train.currentStation;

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

            {/* Route Timeline - Always Visible */}
            {train.route && train.route.length > 0 && (
                <div style={{
                    marginTop: 'var(--spacing-lg)',
                    paddingTop: 'var(--spacing-lg)',
                    borderTop: '1px solid var(--color-border)',
                }}>
                    <h4 style={{
                        fontSize: 'var(--font-size-sm)',
                        fontWeight: 'var(--font-weight-semibold)',
                        color: 'var(--color-text-muted)',
                        marginBottom: 'var(--spacing-md)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                    }}>
                        Route Timeline
                    </h4>
                    <div style={{
                        maxHeight: '400px',
                        overflowY: 'auto',
                        overflowX: 'hidden',
                        padding: 'var(--spacing-sm)',
                        background: 'var(--color-surface)',
                        borderRadius: 'var(--radius-md)',
                    }}>
                        {train.route.map((station, index) => {
                            const isCurrentStation = station.station_code === currentStationCode;
                            const isPassed = train.route.findIndex(s => s.station_code === currentStationCode) > index;
                            const isLast = index === train.route.length - 1;

                            return (
                                <div
                                    key={station.station_code || index}
                                    ref={isCurrentStation ? currentStationRef : null}
                                    style={{
                                        display: 'flex',
                                        gap: 'var(--spacing-sm)',
                                        position: 'relative',
                                        paddingBottom: isLast ? 0 : 'var(--spacing-md)',
                                    }}
                                >
                                    {/* Timeline Line */}
                                    <div style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        position: 'relative',
                                        minWidth: '24px',
                                    }}>
                                        {/* Station Dot or Train */}
                                        {isCurrentStation ? (
                                            <div style={{
                                                fontSize: '20px',
                                                lineHeight: 1,
                                                zIndex: 2,
                                                animation: 'pulse 2s ease-in-out infinite',
                                                filter: 'drop-shadow(0 0 8px rgba(59, 130, 246, 0.6))',
                                            }}>
                                                🚂
                                            </div>
                                        ) : (
                                            <div style={{
                                                width: '10px',
                                                height: '10px',
                                                borderRadius: '50%',
                                                background: isPassed
                                                    ? 'var(--color-success)'
                                                    : 'var(--color-border)',
                                                border: isPassed ? 'none' : '2px solid var(--color-border)',
                                                zIndex: 2,
                                                transition: 'all var(--transition-base)',
                                            }} />
                                        )}

                                        {/* Connecting Line */}
                                        {!isLast && (
                                            <div style={{
                                                width: '2px',
                                                flex: 1,
                                                background: isPassed
                                                    ? 'var(--gradient-primary)'
                                                    : 'var(--color-border)',
                                                position: 'absolute',
                                                top: isCurrentStation ? '20px' : '10px',
                                                bottom: 0,
                                                left: '50%',
                                                transform: 'translateX(-50%)',
                                            }} />
                                        )}
                                    </div>

                                    {/* Station Info */}
                                    <div style={{
                                        flex: 1,
                                        paddingBottom: isLast ? 0 : 'var(--spacing-xs)',
                                    }}>
                                        <div style={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'flex-start',
                                            gap: 'var(--spacing-sm)',
                                        }}>
                                            <div style={{ flex: 1 }}>
                                                <div style={{
                                                    fontWeight: isCurrentStation ? 'var(--font-weight-bold)' : 'var(--font-weight-medium)',
                                                    fontSize: 'var(--font-size-sm)',
                                                    color: isCurrentStation ? 'var(--color-primary-light)' : 'var(--color-text-primary)',
                                                    marginBottom: '2px',
                                                }}>
                                                    {station.station_name}
                                                    {isCurrentStation && (
                                                        <span style={{
                                                            marginLeft: 'var(--spacing-xs)',
                                                            fontSize: 'var(--font-size-xs)',
                                                            color: 'var(--color-primary)',
                                                            background: 'rgba(59, 130, 246, 0.15)',
                                                            padding: '2px 6px',
                                                            borderRadius: 'var(--radius-sm)',
                                                        }}>
                                                            Current
                                                        </span>
                                                    )}
                                                </div>
                                                <div style={{
                                                    fontSize: 'var(--font-size-xs)',
                                                    color: 'var(--color-text-muted)',
                                                    fontFamily: 'var(--font-mono)',
                                                }}>
                                                    {station.station_code}
                                                </div>
                                            </div>

                                            <div style={{
                                                textAlign: 'right',
                                                minWidth: '80px',
                                            }}>
                                                {station.arrival && (
                                                    <div style={{
                                                        fontSize: 'var(--font-size-xs)',
                                                        color: 'var(--color-text-muted)',
                                                    }}>
                                                        Arr: {station.arrival}
                                                    </div>
                                                )}
                                                {station.departure && (
                                                    <div style={{
                                                        fontSize: 'var(--font-size-xs)',
                                                        color: 'var(--color-text-muted)',
                                                    }}>
                                                        Dep: {station.departure}
                                                    </div>
                                                )}
                                                {station.platform && (
                                                    <div style={{
                                                        fontSize: 'var(--font-size-xs)',
                                                        color: 'var(--color-info)',
                                                        marginTop: '2px',
                                                    }}>
                                                        Plat {station.platform}
                                                    </div>
                                                )}
                                                {station.delay > 0 && (
                                                    <div style={{
                                                        fontSize: 'var(--font-size-xs)',
                                                        color: 'var(--color-warning)',
                                                        marginTop: '2px',
                                                    }}>
                                                        +{station.delay}m
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}
