import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Hero3D } from './components/Hero3D';
import { PollutionMap3D } from './components/PollutionMap3D';
import { TimelineSlider } from './components/TimelineSlider';
import { PollutantToggle } from './components/PollutantToggle';
import { ForecastChart } from './components/ForecastChart';
import { PatternAnalyzer } from './components/PatternAnalyzer';
import { AQIPanel } from './components/AQIPanel';
import { ThresholdAlerts } from './components/ThresholdAlerts';
import { WeatherInfluence } from './components/WeatherInfluence';
import { ModelConfidence } from './components/ModelConfidence';
import { CityComparison } from './components/CityComparison';
import { HowAIWorks } from './components/HowAIWorks';
import { 
  cities, 
  generateHourlyForecast, 
  generateHistoricalData,
  generateDailyPattern,
  generateWeeklyPattern,
  generateWeatherInfluence,
  generateHeatmapGrid
} from './data/mockData';
import { MapPin, Menu, X } from 'lucide-react';

function App() {
  const [currentCity, setCurrentCity] = useState(cities[0]); // Default: Delhi
  const [selectedPollutant, setSelectedPollutant] = useState('NO2');
  const [selectedTimeIndex, setSelectedTimeIndex] = useState(0);
  const [showDashboard, setShowDashboard] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  
  // Generate data based on selections
  const hourlyData = generateHourlyForecast(selectedPollutant, currentCity.id);
  const historicalData = generateHistoricalData(selectedPollutant, currentCity.id);
  const dailyPattern = generateDailyPattern(selectedPollutant);
  const weeklyPattern = generateWeeklyPattern(selectedPollutant);
  const weatherData = generateWeatherInfluence();
  const heatmapData = generateHeatmapGrid(selectedPollutant, currentCity.id, selectedTimeIndex);
  
  const currentHourData = hourlyData[selectedTimeIndex];
  
  // Smooth scroll to dashboard
  const handleExplore = () => {
    setShowDashboard(true);
    setTimeout(() => {
      document.getElementById('dashboard')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };
  
  return (
    <div className="min-h-screen bg-background text-foreground smooth-scroll">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 glass-panel border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-pollution-clean flex items-center justify-center">
                <svg className="w-6 h-6 text-background" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                </svg>
              </div>
              <div>
                <h1 className="text-lg font-bold font-exo text-foreground">AirSense AI</h1>
                <p className="text-xs text-muted-foreground hidden sm:block">Satellite-Powered Forecasting</p>
              </div>
            </div>
            
            {/* City selector - Desktop */}
            <div className="hidden md:flex items-center gap-4">
              <div className="glass-panel-bright px-4 py-2 rounded-lg flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                <select
                  value={currentCity.id}
                  onChange={(e) => setCurrentCity(cities.find(c => c.id === e.target.value) || cities[0])}
                  className="bg-transparent text-sm font-medium text-foreground border-none outline-none cursor-pointer"
                >
                  {cities.map(city => (
                    <option key={city.id} value={city.id}>{city.name}</option>
                  ))}
                </select>
              </div>
              
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse-glow" />
                <span className="text-sm text-muted-foreground">Live Forecast</span>
              </div>
            </div>
            
            {/* Mobile menu button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden glass-panel-bright p-2 rounded-lg"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
        
        {/* Mobile menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              className="md:hidden glass-panel-bright border-t border-border/50"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
            >
              <div className="px-4 py-4 space-y-3">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  <select
                    value={currentCity.id}
                    onChange={(e) => {
                      setCurrentCity(cities.find(c => c.id === e.target.value) || cities[0]);
                      setMenuOpen(false);
                    }}
                    className="flex-1 bg-muted/30 px-3 py-2 rounded-lg text-sm font-medium text-foreground border-none outline-none"
                  >
                    {cities.map(city => (
                      <option key={city.id} value={city.id}>{city.name}</option>
                    ))}
                  </select>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
      
      {/* Hero Section */}
      <Hero3D onExplore={handleExplore} />
      
      {/* Main Dashboard */}
      <AnimatePresence>
        {showDashboard && (
          <motion.div
            id="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            {/* Dashboard container */}
            <section className="py-12 px-4 sm:px-6 lg:px-8">
              <div className="max-w-7xl mx-auto space-y-8">
                {/* Pollutant toggle */}
                <PollutantToggle
                  selectedPollutant={selectedPollutant}
                  onPollutantChange={setSelectedPollutant}
                />
                
                {/* 3D Map + Timeline */}
                <div className="grid grid-cols-1 gap-8">
                  <PollutionMap3D
                    gridData={heatmapData}
                    pollutant={selectedPollutant}
                    selectedTime={selectedTimeIndex}
                  />
                  
                  <TimelineSlider
                    hourlyData={hourlyData}
                    selectedIndex={selectedTimeIndex}
                    onTimeChange={setSelectedTimeIndex}
                    pollutant={selectedPollutant}
                  />
                </div>
                
                {/* AQI Panel */}
                <AQIPanel
                  pollutant={selectedPollutant}
                  value={currentHourData.value}
                />
                
                {/* Charts Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <ForecastChart
                    historicalData={historicalData}
                    forecastData={hourlyData}
                    pollutant={selectedPollutant}
                  />
                  
                  <PatternAnalyzer
                    dailyPattern={dailyPattern}
                    weeklyPattern={weeklyPattern}
                    pollutant={selectedPollutant}
                  />
                </div>
                
                {/* Alerts + Weather */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <ThresholdAlerts
                    hourlyData={hourlyData}
                    pollutant={selectedPollutant}
                  />
                  
                  <WeatherInfluence weatherData={weatherData} />
                </div>
                
                {/* Model Confidence */}
                <ModelConfidence
                  hourlyData={hourlyData}
                  pollutant={selectedPollutant}
                />
                
                {/* City Comparison */}
                <CityComparison
                  currentCity={currentCity}
                  pollutant={selectedPollutant}
                />
              </div>
            </section>
            
            {/* How AI Works Section */}
            <HowAIWorks />
            
            {/* Footer */}
            <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-border/50">
              <div className="max-w-7xl mx-auto">
                <div className="glass-panel rounded-2xl p-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* About */}
                    <div>
                      <h3 className="text-lg font-bold font-exo text-foreground mb-3">
                        About This Platform
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                        AirSense AI demonstrates AI-based air quality forecasting using satellite 
                        and meteorological intelligence for research, awareness, and decision support.
                      </p>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-primary rounded-full animate-pulse-glow" />
                        <span className="text-xs text-primary">Currently using mock data for demonstration</span>
                      </div>
                    </div>
                    
                    {/* Disclaimer */}
                    <div>
                      <h3 className="text-lg font-bold font-exo text-foreground mb-3">
                        Important Notice
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        This platform demonstrates AI-powered air quality forecasting capabilities. 
                        Data shown is generated for visualization purposes. For official air quality 
                        information, please refer to authorized government monitoring agencies.
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        <span className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full border border-primary/20">
                          Satellite Data
                        </span>
                        <span className="px-3 py-1 bg-secondary/10 text-secondary text-xs rounded-full border border-secondary/20">
                          Weather Intelligence
                        </span>
                        <span className="px-3 py-1 bg-accent/10 text-accent text-xs rounded-full border border-accent/20">
                          AI Forecasting
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Copyright */}
                  <div className="mt-8 pt-8 border-t border-border/50 text-center">
                    <p className="text-xs text-muted-foreground">
                      © {new Date().getFullYear()} AirSense AI. Built for Smart India Hackathon 2024.
                    </p>
                  </div>
                </div>
              </div>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;