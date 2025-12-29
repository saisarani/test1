import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeftRight, X } from 'lucide-react';
import { cities, generateHourlyForecast, calculateAQI, getAQICategory } from '../data/mockData';

export const CityComparison = ({ currentCity, pollutant }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState(null);
  
  // Get data for both cities
  const currentCityData = generateHourlyForecast(pollutant, currentCity.id)[0];
  const comparisonCityData = selectedCity 
    ? generateHourlyForecast(pollutant, selectedCity.id)[0]
    : null;
  
  const currentAQI = calculateAQI(pollutant, currentCityData.value);
  const currentCategory = getAQICategory(currentAQI);
  
  const comparisonAQI = comparisonCityData 
    ? calculateAQI(pollutant, comparisonCityData.value)
    : null;
  const comparisonCategory = comparisonAQI 
    ? getAQICategory(comparisonAQI)
    : null;
  
  return (
    <>
      {/* Trigger button */}
      <motion.button
        onClick={() => setIsOpen(true)}
        className="glass-panel-bright p-4 rounded-xl interactive-button w-full"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <ArrowLeftRight className="w-5 h-5 text-primary" />
            </div>
            <div className="text-left">
              <h3 className="text-sm font-semibold text-foreground">City Comparison</h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Compare with other Indian cities
              </p>
            </div>
          </div>
          <svg className="w-5 h-5 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </motion.button>
      
      {/* Full-screen comparison modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/95 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="w-full max-w-6xl max-h-[90vh] overflow-y-auto glass-panel rounded-2xl p-8"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-2xl font-bold font-exo text-foreground">City Comparison</h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    Compare air quality across major Indian cities
                  </p>
                </div>
                
                <button
                  onClick={() => setIsOpen(false)}
                  className="glass-panel-bright p-2 rounded-lg interactive-button"
                >
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>
              
              {/* City selector */}
              <div className="mb-8">
                <p className="text-sm font-medium text-foreground mb-3">Select a city to compare:</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                  {cities.filter(city => city.id !== currentCity.id).map((city) => (
                    <button
                      key={city.id}
                      onClick={() => setSelectedCity(city)}
                      className={`p-3 rounded-lg transition-all ${
                        selectedCity?.id === city.id
                          ? 'bg-primary/20 border-2 border-primary text-primary'
                          : 'glass-panel-bright hover:border-primary/50 border-2 border-transparent text-foreground'
                      }`}
                    >
                      <p className="text-sm font-medium">{city.name}</p>
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Comparison view */}
              {selectedCity ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Current city */}
                  <div className="glass-panel-bright p-6 rounded-xl">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-foreground">{currentCity.name}</h3>
                      <span className="text-xs px-3 py-1 bg-primary/10 text-primary rounded-full">Current</span>
                    </div>
                    
                    {/* AQI Circle */}
                    <div className="flex items-center justify-center py-8">
                      <div className="relative">
                        <div
                          className="w-40 h-40 rounded-full flex items-center justify-center"
                          style={{ 
                            backgroundColor: currentCategory.color + '20',
                            boxShadow: `0 0 40px ${currentCategory.color}40`
                          }}
                        >
                          <div className="text-center">
                            <p className="text-4xl font-bold font-exo" style={{ color: currentCategory.color }}>
                              {currentAQI}
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">AQI</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-3 mt-6">
                      <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                        <span className="text-sm text-muted-foreground">Category</span>
                        <span className="text-sm font-semibold" style={{ color: currentCategory.color }}>
                          {currentCategory.category}
                        </span>
                      </div>
                      
                      <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                        <span className="text-sm text-muted-foreground">{pollutant} Level</span>
                        <span className="text-sm font-semibold text-foreground">
                          {currentCityData.value.toFixed(1)} µg/m³
                        </span>
                      </div>
                      
                      <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                        <span className="text-sm text-muted-foreground">Temperature</span>
                        <span className="text-sm font-semibold text-foreground">
                          {currentCityData.temperature.toFixed(1)}°C
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Comparison city */}
                  <div className="glass-panel-bright p-6 rounded-xl">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-foreground">{selectedCity.name}</h3>
                      <span className="text-xs px-3 py-1 bg-secondary/10 text-secondary rounded-full">Compare</span>
                    </div>
                    
                    {/* AQI Circle */}
                    <div className="flex items-center justify-center py-8">
                      <div className="relative">
                        <div
                          className="w-40 h-40 rounded-full flex items-center justify-center"
                          style={{ 
                            backgroundColor: comparisonCategory.color + '20',
                            boxShadow: `0 0 40px ${comparisonCategory.color}40`
                          }}
                        >
                          <div className="text-center">
                            <p className="text-4xl font-bold font-exo" style={{ color: comparisonCategory.color }}>
                              {comparisonAQI}
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">AQI</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-3 mt-6">
                      <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                        <span className="text-sm text-muted-foreground">Category</span>
                        <span className="text-sm font-semibold" style={{ color: comparisonCategory.color }}>
                          {comparisonCategory.category}
                        </span>
                      </div>
                      
                      <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                        <span className="text-sm text-muted-foreground">{pollutant} Level</span>
                        <span className="text-sm font-semibold text-foreground">
                          {comparisonCityData.value.toFixed(1)} µg/m³
                        </span>
                      </div>
                      
                      <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                        <span className="text-sm text-muted-foreground">Temperature</span>
                        <span className="text-sm font-semibold text-foreground">
                          {comparisonCityData.temperature.toFixed(1)}°C
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <ArrowLeftRight className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <p className="text-sm text-muted-foreground">
                    Select a city from above to start comparison
                  </p>
                </div>
              )}
              
              {/* Comparison summary */}
              {selectedCity && (
                <div className="mt-8 glass-panel-bright p-6 rounded-xl border-l-4 border-primary">
                  <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                    <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Comparison Insight
                  </h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {currentAQI > comparisonAQI ? (
                      `${selectedCity.name} has ${((1 - comparisonAQI / currentAQI) * 100).toFixed(0)}% better air quality than ${currentCity.name}. `
                    ) : currentAQI < comparisonAQI ? (
                      `${currentCity.name} has ${((1 - currentAQI / comparisonAQI) * 100).toFixed(0)}% better air quality than ${selectedCity.name}. `
                    ) : (
                      `Both cities have similar air quality levels. `
                    )}
                    Consider local weather patterns and industrial activity for detailed analysis.
                  </p>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};