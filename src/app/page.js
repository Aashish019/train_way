'use client';

import { useState, useRef, useEffect } from 'react';
import SearchBar from '@/components/SearchBar';
import TrainCard from '@/components/TrainCard';
import TrainListCard from '@/components/TrainListCard';
import { getLiveTrainStatus } from '@/lib/api/trainApi';

export default function HomePage() {
  const [searchResults, setSearchResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const resultsRef = useRef(null);

  // Scroll to results when they load
  useEffect(() => {
    if (searchResults && !loading && resultsRef.current) {
      resultsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [searchResults, loading]);

  const handleSearch = async (results) => {
    setLoading(true);
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    setSearchResults(results);
    setLoading(false);
  };

  const handleTrainClick = async (trainNumber) => {
    setLoading(true);
    try {
      const result = await getLiveTrainStatus(trainNumber);
      if (result.success || result.data) {
        setSearchResults(result.data || result);
      }
    } catch (error) {
      console.error('Failed to fetch live status:', error);
    } finally {
      setLoading(false);
    }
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
          <h2 style={{ marginBottom: 'var(--spacing-lg)' }}>Search Results</h2>
          <div className="grid grid-cols-1">
            {/* Check if results is an array (train list) or single train object */}
            {Array.isArray(searchResults) ? (
              <TrainListCard trains={searchResults} onTrainClick={handleTrainClick} />
            ) : (
              <TrainCard train={searchResults} />
            )}
          </div>
        </section>
      )}

      {/* Features */}
      <section className="container" style={{ marginBottom: 'var(--spacing-2xl)' }}>
        <h2 style={{ textAlign: 'center', marginBottom: 'var(--spacing-xl)' }}>
          Features
        </h2>
        <div className="grid grid-cols-3" style={{
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        }}>
          <div className="card-glass" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: 'var(--spacing-md)' }}>🚄</div>
            <h3 style={{ marginBottom: 'var(--spacing-sm)' }}>Live Tracking</h3>
            <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-size-sm)' }}>
              Real-time train location updates from official sources
            </p>
          </div>

          <div className="card-glass" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: 'var(--spacing-md)' }}>⏱️</div>
            <h3 style={{ marginBottom: 'var(--spacing-sm)' }}>Delay Tracking</h3>
            <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-size-sm)' }}>
              Get accurate delay information and estimated arrival times for all stations
            </p>
          </div>

          <div className="card-glass" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: 'var(--spacing-md)' }}>🔍</div>
            <h3 style={{ marginBottom: 'var(--spacing-sm)' }}>Smart Search</h3>
            <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-size-sm)' }}>
              Search trains by number or name with instant results and autocomplete
            </p>
          </div>

          <div className="card-glass" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: 'var(--spacing-md)' }}>🔔</div>
            <h3 style={{ marginBottom: 'var(--spacing-sm)' }}>Smart Alerts</h3>
            <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-size-sm)' }}>
              Get notified about delays, platform changes, and cancellations
            </p>
          </div>

          <div className="card-glass" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: 'var(--spacing-md)' }}>🗺️</div>
            <h3 style={{ marginBottom: 'var(--spacing-sm)' }}>Interactive Maps</h3>
            <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-size-sm)' }}>
              Visualize train routes and track progress on an interactive map
            </p>
          </div>

          <div className="card-glass" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: 'var(--spacing-md)' }}>📱</div>
            <h3 style={{ marginBottom: 'var(--spacing-sm)' }}>Mobile Ready</h3>
            <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-size-sm)' }}>
              Fully responsive design works perfectly on all devices
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
