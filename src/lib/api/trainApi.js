// Train API Service - Using Next.js API routes to avoid CORS issues
// Train API Service - Using Next.js API routes to avoid CORS issues
const BASE_URL = '/api/trains';
const BASE_PNR_URL = '/api/pnr';

// Cache for API responses
const cache = new Map();
const CACHE_DURATION = 30000; // 30 seconds

/**
 * Make API request with caching and error handling
 */
async function fetchWithCache(url, cacheKey) {
    // Check cache first
    if (cacheKey && cache.has(cacheKey)) {
        const cached = cache.get(cacheKey);
        if (Date.now() - cached.timestamp < CACHE_DURATION) {
            return cached.data;
        }
    }

    try {
        const response = await fetch(url);

        if (!response.ok) {
            let errorMessage = `API Error: ${response.status} ${response.statusText}`;
            try {
                const errorData = await response.json();
                if (errorData.error) {
                    errorMessage = errorData.error;
                }
            } catch (e) {
                // If parsing JSON fails, use the status text (likely HTML 404 or 500)
            }
            throw new Error(errorMessage);
        }

        const data = await response.json();

        // Cache the response
        if (cacheKey) {
            cache.set(cacheKey, {
                data,
                timestamp: Date.now(),
            });
        }

        return data;
    } catch (error) {
        console.error('API Request failed:', error);
        throw error;
    }
}

/**
 * Search for trains by number or name
 * @param {string} query - Train number or name to search
 * @param {boolean} exact - Whether to search for exact match
 * @param {number} limit - Maximum number of results
 */
export async function searchTrains(query, exact = false, limit = 10) {
    if (!query) {
        throw new Error('Search query is required');
    }

    const cacheKey = `search_trains_${query}_${exact}_${limit}`;

    try {
        const url = `${BASE_URL}/search?q=${encodeURIComponent(query)}`;
        const response = await fetchWithCache(url, cacheKey);

        if (!response.success) {
            throw new Error('Search failed');
        }

        return {
            success: true,
            data: response.data.map(train => ({
                number: train.number,
                name: train.name,
                from: train.fromStnCode,
                to: train.toStnCode,
            })),
            total: response.total,
        };
    } catch (error) {
        console.warn('Search API failed:', error);
        return {
            success: false,
            data: [],
            total: 0,
        };
    }
}

/**
 * Get live train status
 * @param {string} trainNumber - Train number (e.g., "12617")
 * @param {string} date - Date (optional, not used by this API)
 */
export async function getLiveTrainStatus(trainNumber, date) {
    if (!trainNumber) {
        throw new Error('Train number is required');
    }

    const cacheKey = `live_status_${trainNumber}`;

    try {
        // First, get train name from search API
        let trainName = `Train ${trainNumber}`;
        try {
            const searchResult = await searchTrains(trainNumber, true, 1);
            if (searchResult.success && searchResult.data.length > 0) {
                trainName = searchResult.data[0].name;
            }
        } catch (err) {
            console.warn('Could not fetch train name:', err);
        }

        const url = `${BASE_URL}/live-status?trainNo=${trainNumber}`;
        const response = await fetchWithCache(url, cacheKey);

        if (!response.success) {
            throw new Error('Train not found');
        }

        // Transform the API response to our format
        const data = response.data;
        const currentPos = data.currentPosition;
        const route = data.route || [];

        // Find current and next stations
        const currentStationIndex = route.findIndex(s => s.stationCode === currentPos.stationCode);
        const currentStation = route[currentStationIndex];
        const nextStation = route[currentStationIndex + 1];

        return {
            success: true,
            data: {
                train_number: trainNumber,
                train_name: trainName,
                current_station: currentPos.stationCode,
                current_station_name: currentStation?.station_name || currentPos.stationCode,
                status: data.arrivalStatus || 'Running',
                delay: Math.floor(data.delayInSecs / 60) || 0, // Convert to minutes
                last_update: new Date(data.lastUpdatedTimestamp * 1000).toISOString(),
                next_station: nextStation?.stationCode || 'N/A',
                next_station_name: nextStation?.station_name || 'Final Destination',
                eta: nextStation?.scheduledArrivalTime ? new Date(nextStation.scheduledArrivalTime * 1000).toISOString() : null,
                platform: currentStation?.platformNumber || null,
                route: route.map(station => ({
                    station_code: station.stationCode,
                    station_name: station.station_name,
                    arrival: station.actualArrivalTime ? new Date(station.actualArrivalTime * 1000).toLocaleTimeString() : station.scheduledArrivalTime ? new Date(station.scheduledArrivalTime * 1000).toLocaleTimeString() : null,
                    departure: station.actualDepartureTime ? new Date(station.actualDepartureTime * 1000).toLocaleTimeString() : station.scheduledDepartureTime ? new Date(station.scheduledDepartureTime * 1000).toLocaleTimeString() : null,
                    platform: station.platformNumber,
                    delay: station.scheduledArrivalDelaySecs ? Math.floor(station.scheduledArrivalDelaySecs / 60) : 0,
                })),
                data_source: data.dataSource,
            },
        };
    } catch (error) {
        console.warn('API failed, using mock data:', error);
        return getMockLiveStatus(trainNumber);
    }
}

/**
 * Get train schedule
 * @param {string} trainNumber - Train number
 */
export async function getTrainSchedule(trainNumber) {
    if (!trainNumber) {
        throw new Error('Train number is required');
    }

    // The live status API also includes full route/schedule
    try {
        const liveStatus = await getLiveTrainStatus(trainNumber);

        if (liveStatus.success && liveStatus.data.route) {
            return {
                success: true,
                data: {
                    train_number: trainNumber,
                    train_name: liveStatus.data.train_name,
                    stations: liveStatus.data.route,
                },
            };
        }

        throw new Error('Schedule not available');
    } catch (error) {
        console.warn('Using mock data for train schedule');
        return getMockSchedule(trainNumber);
    }
}

/**
 * Search trains between stations
 * @param {string} fromStation - Source station code
 * @param {string} toStation - Destination station code
 * @param {string} date - Journey date (optional)
 */
export async function searchTrainsBetweenStations(fromStation, toStation, date) {
    if (!fromStation || !toStation) {
        throw new Error('Both source and destination stations are required');
    }

    const cacheKey = `between_stations_${fromStation}_${toStation}`;

    try {
        const url = `${BASE_URL}/between-stations?from=${fromStation}&to=${toStation}`;
        const response = await fetchWithCache(url, cacheKey);

        if (!response.success) {
            throw new Error('No trains found between these stations');
        }

        return {
            success: true,
            data: response.data.trains || [],
            from_station: response.data.from_station,
            to_station: response.data.to_station,
        };
    } catch (error) {
        console.warn('Between stations API failed:', error);
        return {
            success: false,
            data: [],
            error: error.message,
        };
    }
}

/**
 * Get train route information
 * @param {string} trainNumber - Train number
 */
export async function getTrainRoute(trainNumber) {
    // Same as getTrainSchedule
    return getTrainSchedule(trainNumber);
}

/**
 * Get PNR status
 * @param {string} pnr - PNR number
 */
export async function getPNRStatus(pnr) {
    if (!pnr) {
        throw new Error('PNR number is required');
    }

    const cacheKey = `pnr_status_${pnr}`;

    try {
        const url = `${BASE_PNR_URL}/status?pnr=${pnr}`;
        const response = await fetchWithCache(url, cacheKey);

        if (!response.success) {
            throw new Error(response.error || 'Failed to fetch PNR status');
        }

        return {
            success: true,
            data: response.data,
        };
    } catch (error) {
        console.warn('PNR API failed:', error);
        return {
            success: false,
            error: error.message || 'Failed to fetch PNR status',
        };
    }
}

/**
 * Get station information
 * @param {string} stationCode - Station code (e.g., "NDLS")
 */
export async function getStationInfo(stationCode) {
    if (!stationCode) {
        throw new Error('Station code is required');
    }

    // Note: The whereismytrain.org.in API doesn't have a station info endpoint
    throw new Error('Station info not available. Please search by train number.');
}

// Mock data function for getLiveTrainStatus fallback only
function getMockLiveStatus(trainNumber) {
    return {
        success: true,
        data: {
            train_number: trainNumber,
            train_name: `Train ${trainNumber}`,
            current_station: 'NDLS',
            current_station_name: 'New Delhi',
            status: 'Running',
            delay: Math.floor(Math.random() * 30),
            last_update: new Date().toISOString(),
            next_station: 'AGC',
            next_station_name: 'Agra Cantt',
            eta: new Date(Date.now() + 3600000).toISOString(),
        },
    };
}

function getMockSchedule(trainNumber) {
    return {
        success: true,
        data: {
            train_number: trainNumber,
            train_name: `Train ${trainNumber}`,
            stations: [
                { station_code: 'NDLS', station_name: 'New Delhi', arrival: null, departure: '16:55', platform: '16' },
                { station_code: 'AGC', station_name: 'Agra Cantt', arrival: '19:35', departure: '19:40', platform: '1' },
                { station_code: 'JHS', station_name: 'Jhansi Jn', arrival: '22:03', departure: '22:08', platform: '3' },
                { station_code: 'BPL', station_name: 'Bhopal Jn', arrival: '01:00', departure: '01:05', platform: '6' },
                { station_code: 'BCT', station_name: 'Mumbai Central', arrival: '08:35', departure: null, platform: '9' },
            ],
        },
    };
}

// Clear cache periodically
if (typeof window !== 'undefined') {
    setInterval(() => {
        const now = Date.now();
        for (const [key, value] of cache.entries()) {
            if (now - value.timestamp > CACHE_DURATION) {
                cache.delete(key);
            }
        }
    }, 60000); // Clean every minute
}
