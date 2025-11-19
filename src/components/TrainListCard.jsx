'use client';

import { Clock, MapPin, TrendingUp } from 'lucide-react';

export default function TrainListCard({ trains, fromStation, toStation, onTrainClick }) {
    if (!trains || trains.length === 0) {
        return (
            <div className="card" style={{ textAlign: 'center', padding: 'var(--spacing-xl)' }}>
                <p style={{ color: 'var(--color-text-muted)' }}>
                    No trains found between these stations.
                </p>
            </div>
        );
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
            {trains.map((train) => (
                <div
                    key={train.train_number}
                    className="card animate-fade-in"
                    onClick={() => onTrainClick && onTrainClick(train.train_number)}
                    style={{
                        cursor: onTrainClick ? 'pointer' : 'default',
                        transition: 'transform 0.2s, box-shadow 0.2s',
                    }}
                    onMouseEnter={(e) => {
                        if (onTrainClick) {
                            e.currentTarget.style.transform = 'translateY(-2px)';
                            e.currentTarget.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.1)';
                        }
                    }}
                    onMouseLeave={(e) => {
                        if (onTrainClick) {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '';
                        }
                    }}
                >
                    {/* Header */}
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        marginBottom: 'var(--spacing-md)',
                        paddingBottom: 'var(--spacing-sm)',
                        borderBottom: '1px solid var(--color-border)',
                    }}>
                        <div style={{ flex: 1 }}>
                            <div style={{
                                fontFamily: 'var(--font-mono)',
                                fontSize: 'var(--font-size-xl)',
                                fontWeight: 'var(--font-weight-bold)',
                                color: 'var(--color-primary-light)',
                                marginBottom: 'var(--spacing-xs)',
                            }}>
                                {train.train_number}
                            </div>
                            <h3 style={{
                                fontSize: 'var(--font-size-lg)',
                                margin: 0,
                                marginBottom: 'var(--spacing-xs)',
                            }}>
                                {train.train_name}
                            </h3>
                            <div style={{
                                fontSize: 'var(--font-size-sm)',
                                color: 'var(--color-text-muted)',
                            }}>
                                {train.source_station_name} → {train.destination_station_name}
                            </div>
                        </div>
                        <div style={{
                            background: 'var(--color-surface-hover)',
                            padding: 'var(--spacing-xs) var(--spacing-sm)',
                            borderRadius: 'var(--radius-sm)',
                            fontSize: 'var(--font-size-sm)',
                            fontWeight: 'var(--font-weight-medium)',
                        }}>
                            {train.train_type_desc || train.train_type}
                        </div>
                    </div>

                    {/* Journey Details */}
                    <div className="grid grid-cols-3" style={{
                        gap: 'var(--spacing-md)',
                        marginBottom: 'var(--spacing-md)',
                    }}>
                        <div>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 'var(--spacing-xs)',
                                marginBottom: 'var(--spacing-xs)',
                                color: 'var(--color-text-muted)',
                                fontSize: 'var(--font-size-sm)',
                            }}>
                                <MapPin size={14} />
                                Departure
                            </div>
                            <div style={{
                                fontSize: 'var(--font-size-xl)',
                                fontWeight: 'var(--font-weight-bold)',
                                fontFamily: 'var(--font-mono)',
                            }}>
                                {train.departure_time}
                            </div>
                            <div style={{
                                fontSize: 'var(--font-size-sm)',
                                color: 'var(--color-text-muted)',
                            }}>
                                {train.from_station_name}
                            </div>
                        </div>

                        <div style={{ textAlign: 'center' }}>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: 'var(--spacing-xs)',
                                marginBottom: 'var(--spacing-xs)',
                                color: 'var(--color-text-muted)',
                                fontSize: 'var(--font-size-sm)',
                            }}>
                                <Clock size={14} />
                                Duration
                            </div>
                            <div style={{
                                fontSize: 'var(--font-size-lg)',
                                fontWeight: 'var(--font-weight-semibold)',
                                color: 'var(--color-primary-light)',
                            }}>
                                {train.travel_time}
                            </div>
                            <div style={{
                                fontSize: 'var(--font-size-sm)',
                                color: 'var(--color-text-muted)',
                            }}>
                                {train.day_of_run}
                            </div>
                        </div>

                        <div style={{ textAlign: 'right' }}>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'flex-end',
                                gap: 'var(--spacing-xs)',
                                marginBottom: 'var(--spacing-xs)',
                                color: 'var(--color-text-muted)',
                                fontSize: 'var(--font-size-sm)',
                            }}>
                                <TrendingUp size={14} />
                                Arrival
                            </div>
                            <div style={{
                                fontSize: 'var(--font-size-xl)',
                                fontWeight: 'var(--font-weight-bold)',
                                fontFamily: 'var(--font-mono)',
                            }}>
                                {train.arrival_time}
                            </div>
                            <div style={{
                                fontSize: 'var(--font-size-sm)',
                                color: 'var(--color-text-muted)',
                            }}>
                                {train.to_station_name}
                            </div>
                        </div>
                    </div>

                    {/* Classes Available */}
                    {train.class_of_travel && train.class_of_travel.length > 0 && (
                        <div style={{
                            paddingTop: 'var(--spacing-sm)',
                            borderTop: '1px solid var(--color-border)',
                        }}>
                            <div style={{
                                fontSize: 'var(--font-size-sm)',
                                color: 'var(--color-text-muted)',
                                marginBottom: 'var(--spacing-xs)',
                            }}>
                                Classes Available:
                            </div>
                            <div style={{
                                display: 'flex',
                                gap: 'var(--spacing-xs)',
                                flexWrap: 'wrap',
                            }}>
                                {train.class_of_travel.map((cls) => (
                                    <span
                                        key={cls}
                                        style={{
                                            background: 'var(--color-surface-hover)',
                                            padding: '4px 8px',
                                            borderRadius: 'var(--radius-sm)',
                                            fontSize: 'var(--font-size-sm)',
                                            fontFamily: 'var(--font-mono)',
                                        }}
                                    >
                                        {cls}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}
