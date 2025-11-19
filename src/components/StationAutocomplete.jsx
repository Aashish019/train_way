'use client';

import { useState, useRef, useEffect } from 'react';
import { searchStations } from '@/lib/data/stations';
import { Search, X } from 'lucide-react';

export default function StationAutocomplete({ value, onChange, placeholder, label }) {
    const [inputValue, setInputValue] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(-1);
    const wrapperRef = useRef(null);

    // Close suggestions when clicking outside
    useEffect(() => {
        function handleClickOutside(event) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
                setShowSuggestions(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleInputChange = (e) => {
        const query = e.target.value;
        setInputValue(query);

        if (query.length >= 1) {
            const results = searchStations(query);
            setSuggestions(results);
            setShowSuggestions(true);
            setSelectedIndex(-1);
        } else {
            setSuggestions([]);
            setShowSuggestions(false);
        }
    };

    const handleSelect = (station) => {
        setInputValue(`${station.name} (${station.code})`);
        onChange(station.code);
        setShowSuggestions(false);
        setSuggestions([]);
    };

    const handleClear = () => {
        setInputValue('');
        onChange('');
        setSuggestions([]);
        setShowSuggestions(false);
    };

    const handleKeyDown = (e) => {
        if (!showSuggestions || suggestions.length === 0) return;

        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setSelectedIndex(prev =>
                prev < suggestions.length - 1 ? prev + 1 : prev
            );
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setSelectedIndex(prev => prev > 0 ? prev - 1 : -1);
        } else if (e.key === 'Enter' && selectedIndex >= 0) {
            e.preventDefault();
            handleSelect(suggestions[selectedIndex]);
        } else if (e.key === 'Escape') {
            setShowSuggestions(false);
        }
    };

    return (
        <div ref={wrapperRef} style={{ position: 'relative', width: '100%' }}>
            {label && (
                <label style={{
                    display: 'block',
                    marginBottom: 'var(--spacing-sm)',
                    fontSize: 'var(--font-size-sm)',
                    fontWeight: 'var(--font-weight-medium)',
                }}>
                    {label}
                </label>
            )}

            <div style={{ position: 'relative' }}>
                <Search
                    size={18}
                    style={{
                        position: 'absolute',
                        left: 'var(--spacing-md)',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        color: 'var(--color-text-muted)',
                        pointerEvents: 'none',
                    }}
                />

                <input
                    type="text"
                    value={inputValue}
                    onChange={handleInputChange}
                    onKeyDown={handleKeyDown}
                    onFocus={() => inputValue.length >= 1 && setShowSuggestions(true)}
                    placeholder={placeholder || 'Search station...'}
                    style={{
                        width: '100%',
                        padding: 'var(--spacing-sm) 2.5rem var(--spacing-sm) 2.5rem',
                        background: 'var(--color-surface)',
                        border: '1px solid var(--color-border)',
                        borderRadius: 'var(--radius-md)',
                        color: 'var(--color-text-primary)',
                        fontSize: 'var(--font-size-base)',
                    }}
                />

                {inputValue && (
                    <button
                        onClick={handleClear}
                        style={{
                            position: 'absolute',
                            right: 'var(--spacing-md)',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            color: 'var(--color-text-muted)',
                            padding: '4px',
                            display: 'flex',
                            alignItems: 'center',
                        }}
                    >
                        <X size={16} />
                    </button>
                )}
            </div>

            {showSuggestions && suggestions.length > 0 && (
                <div style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    right: 0,
                    marginTop: 'var(--spacing-xs)',
                    background: 'var(--color-surface)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-md)',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                    maxHeight: '300px',
                    overflowY: 'auto',
                    zIndex: 1000,
                }}>
                    {suggestions.map((station, index) => (
                        <div
                            key={station.code}
                            onClick={() => handleSelect(station)}
                            onMouseEnter={() => setSelectedIndex(index)}
                            style={{
                                padding: 'var(--spacing-sm) var(--spacing-md)',
                                cursor: 'pointer',
                                background: selectedIndex === index ? 'var(--color-surface-hover)' : 'transparent',
                                borderBottom: index < suggestions.length - 1 ? '1px solid var(--color-border)' : 'none',
                            }}
                        >
                            <div style={{
                                fontWeight: 'var(--font-weight-medium)',
                                marginBottom: '2px',
                            }}>
                                {station.name}
                            </div>
                            <div style={{
                                fontSize: 'var(--font-size-sm)',
                                color: 'var(--color-text-muted)',
                                display: 'flex',
                                gap: 'var(--spacing-sm)',
                            }}>
                                <span style={{
                                    fontFamily: 'var(--font-mono)',
                                    color: 'var(--color-primary-light)',
                                }}>
                                    {station.code}
                                </span>
                                <span>•</span>
                                <span>{station.city}</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
