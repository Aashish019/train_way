'use client';

import { useState } from 'react';
import { Search, Calendar, MapPin, Ticket } from 'lucide-react';
import { getLiveTrainStatus, searchTrainsBetweenStations, getPNRStatus } from '@/lib/api/trainApi';
import StationAutocomplete from '@/components/StationAutocomplete';

export default function SearchBar({ onSearch }) {
    const [searchMode, setSearchMode] = useState('train'); // 'train', 'station', or 'pnr'
    const [trainNumber, setTrainNumber] = useState('');
    const [fromStation, setFromStation] = useState('');
    const [toStation, setToStation] = useState('');
    const [pnr, setPnr] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleTrainSearch = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const formattedDate = date.replace(/-/g, '');
            const result = await getLiveTrainStatus(trainNumber, formattedDate);

            if (result.success || result.data) {
                onSearch(result.data || result);
            } else {
                setError('Train not found. Please check the train number.');
            }
        } catch (err) {
            setError('Failed to fetch train status. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleStationSearch = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const formattedDate = date.replace(/-/g, '');
            const result = await searchTrainsBetweenStations(fromStation, toStation, formattedDate);

            if (result.success || result.data) {
                onSearch(result.data || result);
            } else {
                setError('No trains found between these stations.');
            }
        } catch (err) {
            setError('Failed to search trains. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handlePnrSearch = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        if (pnr.length !== 10) {
            setError('PNR number must be 10 digits.');
            setLoading(false);
            return;
        }

        try {
            const result = await getPNRStatus(pnr);

            if (result.success) {
                onSearch({ type: 'pnr', data: result.data });
            } else {
                setError(result.error || 'Failed to fetch PNR status. Please check the PNR number.');
            }
        } catch (err) {
            setError('Failed to fetch PNR status. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="card-glass" style={{ maxWidth: '700px', margin: '0 auto' }}>
            {/* Mode Selector */}
            <div style={{
                display: 'flex',
                gap: 'var(--spacing-sm)',
                marginBottom: 'var(--spacing-lg)',
                borderBottom: '1px solid var(--color-border)',
                paddingBottom: 'var(--spacing-sm)',
                overflowX: 'auto',
            }}>
                <button
                    onClick={() => setSearchMode('train')}
                    className={`btn ${searchMode === 'train' ? 'btn-primary' : 'btn-secondary'}`}
                    style={{ flex: 1, whiteSpace: 'nowrap' }}
                >
                    <Search size={18} />
                    Train No.
                </button>
                <button
                    onClick={() => setSearchMode('station')}
                    className={`btn ${searchMode === 'station' ? 'btn-primary' : 'btn-secondary'}`}
                    style={{ flex: 1, whiteSpace: 'nowrap' }}
                >
                    <MapPin size={18} />
                    Stations
                </button>
                <button
                    onClick={() => setSearchMode('pnr')}
                    className={`btn ${searchMode === 'pnr' ? 'btn-primary' : 'btn-secondary'}`}
                    style={{ flex: 1, whiteSpace: 'nowrap' }}
                >
                    <Ticket size={18} />
                    PNR Status
                </button>
            </div>

            {/* Train Number Search */}
            {searchMode === 'train' && (
                <form onSubmit={handleTrainSearch}>
                    <div style={{ marginBottom: 'var(--spacing-md)' }}>
                        <label style={{
                            display: 'block',
                            marginBottom: 'var(--spacing-sm)',
                            fontSize: 'var(--font-size-sm)',
                            fontWeight: 'var(--font-weight-medium)',
                        }}>
                            Train Number
                        </label>
                        <input
                            type="text"
                            value={trainNumber}
                            onChange={(e) => setTrainNumber(e.target.value)}
                            placeholder="e.g., 12951"
                            required
                            style={{
                                width: '100%',
                                padding: 'var(--spacing-sm) var(--spacing-md)',
                                background: 'var(--color-surface)',
                                border: '1px solid var(--color-border)',
                                borderRadius: 'var(--radius-md)',
                                color: 'var(--color-text-primary)',
                                fontSize: 'var(--font-size-base)',
                                fontFamily: 'var(--font-mono)',
                            }}
                        />
                    </div>

                    <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                        <label style={{
                            display: 'block',
                            marginBottom: 'var(--spacing-sm)',
                            fontSize: 'var(--font-size-sm)',
                            fontWeight: 'var(--font-weight-medium)',
                        }}>
                            Journey Date
                        </label>
                        <div style={{ position: 'relative' }}>
                            <Calendar
                                size={18}
                                style={{
                                    position: 'absolute',
                                    left: 'var(--spacing-md)',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    color: 'var(--color-text-muted)',
                                }}
                            />
                            <input
                                type="date"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                required
                                style={{
                                    width: '100%',
                                    padding: 'var(--spacing-sm) var(--spacing-md) var(--spacing-sm) 2.5rem',
                                    background: 'var(--color-surface)',
                                    border: '1px solid var(--color-border)',
                                    borderRadius: 'var(--radius-md)',
                                    color: 'var(--color-text-primary)',
                                    fontSize: 'var(--font-size-base)',
                                }}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={loading}
                        style={{ width: '100%' }}
                    >
                        {loading ? (
                            <>
                                <span className="animate-spin">⏳</span>
                                Searching...
                            </>
                        ) : (
                            <>
                                <Search size={18} />
                                Search Train
                            </>
                        )}
                    </button>
                </form>
            )}

            {/* Station to Station Search */}
            {searchMode === 'station' && (
                <form onSubmit={handleStationSearch}>
                    <div style={{ marginBottom: 'var(--spacing-md)' }}>
                        <StationAutocomplete
                            value={fromStation}
                            onChange={setFromStation}
                            label="From Station"
                            placeholder="Search station name or code..."
                        />
                    </div>

                    <div style={{ marginBottom: 'var(--spacing-md)' }}>
                        <StationAutocomplete
                            value={toStation}
                            onChange={setToStation}
                            label="To Station"
                            placeholder="Search station name or code..."
                        />
                    </div>

                    <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                        <label style={{
                            display: 'block',
                            marginBottom: 'var(--spacing-sm)',
                            fontSize: 'var(--font-size-sm)',
                            fontWeight: 'var(--font-weight-medium)',
                        }}>
                            Journey Date
                        </label>
                        <div style={{ position: 'relative' }}>
                            <Calendar
                                size={18}
                                style={{
                                    position: 'absolute',
                                    left: 'var(--spacing-md)',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    color: 'var(--color-text-muted)',
                                }}
                            />
                            <input
                                type="date"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                required
                                style={{
                                    width: '100%',
                                    padding: 'var(--spacing-sm) var(--spacing-md) var(--spacing-sm) 2.5rem',
                                    background: 'var(--color-surface)',
                                    border: '1px solid var(--color-border)',
                                    borderRadius: 'var(--radius-md)',
                                    color: 'var(--color-text-primary)',
                                    fontSize: 'var(--font-size-base)',
                                }}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={loading}
                        style={{ width: '100%' }}
                    >
                        {loading ? (
                            <>
                                <span className="animate-spin">⏳</span>
                                Searching...
                            </>
                        ) : (
                            <>
                                <Search size={18} />
                                Find Trains
                            </>
                        )}
                    </button>
                </form>
            )}

            {/* PNR Search */}
            {searchMode === 'pnr' && (
                <form onSubmit={handlePnrSearch}>
                    <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                        <label style={{
                            display: 'block',
                            marginBottom: 'var(--spacing-sm)',
                            fontSize: 'var(--font-size-sm)',
                            fontWeight: 'var(--font-weight-medium)',
                        }}>
                            PNR Number
                        </label>
                        <input
                            type="text"
                            value={pnr}
                            onChange={(e) => setPnr(e.target.value.replace(/\D/g, '').slice(0, 10))}
                            placeholder="Enter 10-digit PNR number"
                            required
                            maxLength={10}
                            style={{
                                width: '100%',
                                padding: 'var(--spacing-sm) var(--spacing-md)',
                                background: 'var(--color-surface)',
                                border: '1px solid var(--color-border)',
                                borderRadius: 'var(--radius-md)',
                                color: 'var(--color-text-primary)',
                                fontSize: 'var(--font-size-base)',
                                fontFamily: 'var(--font-mono)',
                                letterSpacing: '1px',
                            }}
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={loading}
                        style={{ width: '100%' }}
                    >
                        {loading ? (
                            <>
                                <span className="animate-spin">⏳</span>
                                Checking...
                            </>
                        ) : (
                            <>
                                <Ticket size={18} />
                                Check Status
                            </>
                        )}
                    </button>
                </form>
            )}

            {/* Error Message */}
            {error && (
                <div className="animate-fade-in" style={{
                    marginTop: 'var(--spacing-md)',
                    padding: 'var(--spacing-sm) var(--spacing-md)',
                    background: 'rgba(220, 38, 38, 0.1)',
                    border: '1px solid var(--color-danger)',
                    borderRadius: 'var(--radius-md)',
                    color: 'var(--color-danger)',
                    fontSize: 'var(--font-size-sm)',
                }}>
                    {error}
                </div>
            )}
        </div>
    );
}
