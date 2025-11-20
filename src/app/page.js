'use client';

import { useState, useRef, useEffect } from 'react';
import SearchBar from '@/components/SearchBar';
import TrainCard from '@/components/TrainCard';
import TrainListCard from '@/components/TrainListCard';
import PNRStatus from '@/components/PNRStatus';
import { getLiveTrainStatus } from '@/lib/api/trainApi';

export default function HomePage() {
  const [searchResults, setSearchResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [currentTrainNumber, setCurrentTrainNumber] = useState(null);
  const resultsRef = useRef(null);
  const refreshIntervalRef = useRef(null);

  // Scroll to results when they load
  useEffect(() => {
    if (searchResults && !loading && resultsRef.current) {
      resultsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [searchResults, loading]);

  // Auto-refresh functionality
  useEffect(() => {
    const refreshData = async () => {
      if (!currentTrainNumber || !autoRefresh) return;

      try {
        const result = await getLiveTrainStatus(currentTrainNumber);
        if (result.success || result.data) {
          setSearchResults(result.data || result);
          setLastUpdated(new Date());
        }
      } catch (error) {
        console.error('Auto-refresh failed:', error);
      }
    };

    // Clear existing interval
    if (refreshIntervalRef.current) {
      clearInterval(refreshIntervalRef.current);
    }

    // Set up new interval if auto-refresh is enabled and we have a train number
    if (autoRefresh && currentTrainNumber) {
      refreshIntervalRef.current = setInterval(refreshData, 15000); // 15 seconds
    }

    // Cleanup on unmount or when dependencies change
    return () => {
      if (refreshIntervalRef.current) {
        clearInterval(refreshIntervalRef.current);
      }
    };
  }, [autoRefresh, currentTrainNumber]);

  const handleSearch = async (results) => {
    setLoading(true);
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    setSearchResults(results);
    setLastUpdated(new Date());

    // Extract train number from results if it's a live status result
    // PNR results have type: 'pnr'
    if (results && !Array.isArray(results) && results.type !== 'pnr') {
      setCurrentTrainNumber(results.train_number || results.trainNumber);
    } else {
      setCurrentTrainNumber(null);
    }

    setLoading(false);
  };

  const handleTrainClick = async (trainNumber) => {
    setLoading(true);
    setCurrentTrainNumber(trainNumber);
    try {
      const result = await getLiveTrainStatus(trainNumber);
      if (result.success || result.data) {
        setSearchResults(result.data || result);
        setLastUpdated(new Date());
      }
    } catch (error) {
      console.error('Failed to fetch live status:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleAutoRefresh = () => {
    setAutoRefresh(!autoRefresh);
  };


  return (
    <div>
      {/* Hero Section */}
      <section style={{
        background: 'var(--gradient-hero)',
        padding: 'var(--spacing-2xl) 0',
        marginBottom: 'var(--spacing-2xl)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)',
          pointerEvents: 'none',
        }} />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
            <h1 style={{
              fontSize: 'var(--font-size-4xl)',
              fontWeight: 'var(--font-weight-bold)',
              marginBottom: 'var(--spacing-md)',
              lineHeight: 1.2,
            }}>
              Track Your Train in <span className="gradient-text">Real-Time</span>
            </h1>

            <p style={{
              fontSize: 'var(--font-size-lg)',
              color: 'var(--color-text-secondary)',
              marginBottom: 'var(--spacing-xl)',
            }}>
              Get live train status, schedules, and delay notifications for Indian Railways.
            </p>

            <SearchBar onSearch={handleSearch} />
          </div>
        </div>
      </section>

      {/* Search Results */}
      {loading && (
        <div className="container">
          <div className="card skeleton" style={{ height: '200px' }} />
        </div>
      )}

      {searchResults && !loading && (
        <section ref={resultsRef} className="container" style={{ marginBottom: 'var(--spacing-2xl)', scrollMarginTop: '2rem' }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 'var(--spacing-lg)',
            flexWrap: 'wrap',
            gap: 'var(--spacing-md)',
          }}>
            <h2 style={{ margin: 0 }}>
              {searchResults.type === 'pnr' ? 'PNR Status' : 'Search Results'}
            </h2>

            {currentTrainNumber && (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--spacing-md)',
              }}>
                {lastUpdated && (
                  <div style={{
                    fontSize: 'var(--font-size-sm)',
                    color: 'var(--color-text-muted)',
                  }}>
                    Last updated: {lastUpdated.toLocaleTimeString()}
                  </div>
                )}
                <button
                  onClick={toggleAutoRefresh}
                  className={`btn ${autoRefresh ? 'btn-primary' : 'btn-secondary'}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--spacing-xs)',
                  }}
                >
                  {autoRefresh ? '⏸️ Pause' : '▶️ Resume'} Auto-Refresh
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1">
            {/* Check result type */}
            {searchResults.type === 'pnr' ? (
              <PNRStatus data={searchResults.data} />
            ) : Array.isArray(searchResults) ? (
              <TrainListCard trains={searchResults} onTrainClick={handleTrainClick} />
            ) : (
              <TrainCard train={searchResults} />
            )}
          </div>
        </section>
      )}
    </div>
  );
}
