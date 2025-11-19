# 🚂 Train Tracker - Live Indian Railways Tracking

A modern web application for tracking Indian Railways trains in real-time using the free whereismytrain.org.in API. Get live GPS coordinates, delays, and comprehensive route information - no API key required!

![Train Tracker Homepage](/.gemini/antigravity/brain/3874ab90-3ea2-41ee-881a-652340d8b468/homepage_loaded_1763539775751.png)

## ✨ Features

### 🌐 Real-Time Tracking
- **Live GPS Coordinates**: Actual train location with latitude/longitude
- **Current Station**: See where the train is right now
- **Next Station**: Know what's coming up with ETA
- **Delay Information**: Accurate delay tracking in minutes

### 🔍 Smart Search
- Search by train number (e.g., 12617)
- Get train name automatically (e.g., "Mangala Lakshadweep SF Express")
- View complete route with all stations
- Platform numbers and arrival/departure times

### 📊 Comprehensive Data
- Real-time updates from official sources
- Complete route timeline
- Delay at each station
- Data source indicator (OFFICIAL)

### 📱 Modern Design
- Premium glassmorphism UI
- Dark mode optimized
- Fully responsive (mobile, tablet, desktop)
- Smooth animations and micro-interactions

### 🆓 No API Key Required!
- Uses free whereismytrain.org.in API
- No registration needed
- No rate limits for basic usage
- Works out of the box

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Navigate to the project directory**
   ```bash
   cd /home/ash/ash/train
   ```

2. **Install dependencies**
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

That's it! No API key needed - the app works immediately! 🎉

## 📖 Usage

### Searching for Trains

**By Train Number:**
1. Enter the train number (e.g., `12951`)
2. Select the journey date
3. Click "Search Train"
4. View live status, delays, and current location

**Between Stations:**
1. Switch to "Between Stations" mode
2. Enter source station code (e.g., `NDLS`)
3. Enter destination station code (e.g., `BCT`)
4. Select journey date
5. View all available trains

### Using the Dashboard

1. Navigate to the Dashboard page
2. Select your tracking mode:
   - **Online**: For real-time official data
   - **GPS**: To share your location while traveling
   - **Offline**: To use cached data without internet
3. View tracked trains and statistics

### Offline Mode

The app automatically caches train schedules and station data. When offline:
- Previously searched trains remain accessible
- Schedules and timetables work without internet
- Data syncs automatically when connection is restored

## 🏗️ Project Structure

```
train/
├── src/
│   ├── app/                    # Next.js app directory
│   │   ├── layout.js          # Root layout with navigation
│   │   ├── page.js            # Homepage
│   │   ├── dashboard/         # Dashboard page
│   │   └── globals.css        # Global styles & design system
│   ├── components/            # React components
│   │   ├── SearchBar.jsx      # Search interface
│   │   └── TrainCard.jsx      # Train status display
│   ├── lib/
│   │   ├── api/              # API integration
│   │   │   ├── trainApi.js   # Indian Railways API
│   │   │   └── crowdsourceApi.js  # GPS crowdsourcing
│   │   └── offline/          # Offline functionality
│   │       └── cacheManager.js    # IndexedDB caching
│   └── hooks/                # Custom React hooks (planned)
├── public/                   # Static assets
├── .env.example             # Environment variables template
└── package.json             # Dependencies
```

## 🎨 Design System

The app features a comprehensive design system with:
- **Railway-themed color palette** (blues, greens, oranges)
- **Glassmorphism effects** for modern UI
- **Responsive grid system** for all screen sizes
- **Smooth animations** and transitions
- **Dark mode optimized** for comfortable viewing

## 🔧 Technologies Used

- **Framework**: Next.js 16 with App Router
- **Language**: JavaScript (ES6+)
- **Styling**: Vanilla CSS with CSS Variables
- **Icons**: Lucide React
- **Maps**: Leaflet.js (for future map features)
- **Date Handling**: date-fns
- **Offline Storage**: IndexedDB
- **API**: RapidAPI Indian Railways

## 📝 API Integration

The app integrates with the RapidAPI Indian Railways API for:
- Live train status and location
- Train schedules and timetables
- Station information
- Route details

**Note**: Without an API key, the app uses mock data for demonstration purposes.

## 🚧 Planned Features

- [ ] Interactive map with train markers
- [ ] Real-time GPS location sharing
- [ ] Push notifications for delays
- [ ] PNR status checking
- [ ] Train fare information
- [ ] Seat availability
- [ ] User accounts and saved trains
- [ ] Share train status

## 🤝 Contributing

This is a demonstration project. Feel free to fork and customize for your needs!

## 📄 License

This project is for educational and demonstration purposes.

## 🙏 Acknowledgments

- Inspired by the "Where is My Train" app by Sigmoid Labs (acquired by Google)
- Data sourced from Indian Railways via RapidAPI
- Built with Next.js and modern web technologies

## 📞 Support

For issues or questions:
1. Check that your API key is correctly configured
2. Ensure you're using Node.js 18 or higher
3. Try clearing browser cache and IndexedDB
4. Check the browser console for errors

---

**Made with ❤️ for Indian Railways travelers**
