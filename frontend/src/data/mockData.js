// Mock data for AI Air Quality Forecasting Platform

// City coordinates for Indian cities
export const cities = [
  { id: 'delhi', name: 'Delhi', lat: 28.6139, lon: 77.2090 },
  { id: 'mumbai', name: 'Mumbai', lat: 19.0760, lon: 72.8777 },
  { id: 'bangalore', name: 'Bangalore', lat: 12.9716, lon: 77.5946 },
  { id: 'kolkata', name: 'Kolkata', lat: 22.5726, lon: 88.3639 },
  { id: 'chennai', name: 'Chennai', lat: 13.0827, lon: 80.2707 },
  { id: 'hyderabad', name: 'Hyderabad', lat: 17.3850, lon: 78.4867 },
];

// Generate realistic hourly forecast data (48 hours)
export const generateHourlyForecast = (pollutant = 'NO2', cityId = 'delhi') => {
  const hours = [];
  const currentTime = new Date();
  
  // Base pollution levels vary by city
  const cityBaseLevels = {
    delhi: { NO2: 65, O3: 45 },
    mumbai: { NO2: 50, O3: 55 },
    bangalore: { NO2: 35, O3: 40 },
    kolkata: { NO2: 55, O3: 48 },
    chennai: { NO2: 40, O3: 52 },
    hyderabad: { NO2: 42, O3: 46 },
  };
  
  const baseLevel = cityBaseLevels[cityId][pollutant];
  
  for (let i = 0; i < 48; i++) {
    const time = new Date(currentTime.getTime() + i * 60 * 60 * 1000);
    const hour = time.getHours();
    
    // Pollution patterns: higher during rush hours (7-10am, 6-9pm), lower at night
    let variation = 0;
    if (hour >= 7 && hour <= 10) variation = 15; // Morning rush
    else if (hour >= 18 && hour <= 21) variation = 12; // Evening rush
    else if (hour >= 0 && hour <= 5) variation = -10; // Night
    
    // Add some randomness and day/night cycle
    const random = (Math.random() - 0.5) * 10;
    const value = Math.max(10, baseLevel + variation + random);
    
    hours.push({
      time: time.toISOString(),
      hour: time.getHours(),
      date: time.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      value: Math.round(value),
      confidence: 0.85 + Math.random() * 0.12,
      temperature: 25 + Math.sin(hour / 24 * Math.PI * 2) * 8 + (Math.random() - 0.5) * 3,
      humidity: 55 + Math.sin(hour / 24 * Math.PI * 2) * 20 + (Math.random() - 0.5) * 10,
      windSpeed: 5 + Math.random() * 10,
      windDirection: Math.floor(Math.random() * 360),
    });
  }
  
  return hours;
};

// Historical data (past 7 days)
export const generateHistoricalData = (pollutant = 'NO2', cityId = 'delhi') => {
  const days = [];
  const currentTime = new Date();
  
  const cityBaseLevels = {
    delhi: { NO2: 65, O3: 45 },
    mumbai: { NO2: 50, O3: 55 },
    bangalore: { NO2: 35, O3: 40 },
    kolkata: { NO2: 55, O3: 48 },
    chennai: { NO2: 40, O3: 52 },
    hyderabad: { NO2: 42, O3: 46 },
  };
  
  const baseLevel = cityBaseLevels[cityId][pollutant];
  
  for (let i = 7; i >= 0; i--) {
    const date = new Date(currentTime.getTime() - i * 24 * 60 * 60 * 1000);
    const dayOfWeek = date.getDay();
    
    // Weekend typically has lower pollution
    const weekendFactor = (dayOfWeek === 0 || dayOfWeek === 6) ? -8 : 0;
    const random = (Math.random() - 0.5) * 12;
    
    days.push({
      date: date.toISOString().split('T')[0],
      dateLabel: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      value: Math.max(15, Math.round(baseLevel + weekendFactor + random)),
      isWeekend: dayOfWeek === 0 || dayOfWeek === 6,
    });
  }
  
  return days;
};

// Daily pattern (24 hours average)
export const generateDailyPattern = (pollutant = 'NO2') => {
  const pattern = [];
  const baseLevel = pollutant === 'NO2' ? 60 : 45;
  
  for (let hour = 0; hour < 24; hour++) {
    let value = baseLevel;
    
    // Morning rush (7-10am)
    if (hour >= 7 && hour <= 10) value += 15;
    // Evening rush (6-9pm)
    else if (hour >= 18 && hour <= 21) value += 12;
    // Night (0-5am)
    else if (hour >= 0 && hour <= 5) value -= 10;
    // Midday
    else if (hour >= 11 && hour <= 17) value += 5;
    
    pattern.push({
      hour,
      hourLabel: `${hour.toString().padStart(2, '0')}:00`,
      value: Math.round(value),
    });
  }
  
  return pattern;
};

// Weekly pattern
export const generateWeeklyPattern = (pollutant = 'NO2') => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const baseLevel = pollutant === 'NO2' ? 60 : 45;
  
  return days.map((day, index) => {
    const isWeekend = index >= 5;
    const value = isWeekend ? baseLevel - 12 : baseLevel + (Math.random() - 0.5) * 8;
    
    return {
      day,
      value: Math.round(value),
      isWeekend,
    };
  });
};

// AQI calculation from pollutant concentration
export const calculateAQI = (pollutant, value) => {
  // Simplified AQI calculation for NO2 and O3
  let aqi;
  
  if (pollutant === 'NO2') {
    // NO2 breakpoints (simplified)
    if (value <= 40) aqi = value * 1.25;
    else if (value <= 80) aqi = 50 + (value - 40) * 1.25;
    else if (value <= 180) aqi = 100 + (value - 80) * 0.5;
    else if (value <= 280) aqi = 150 + (value - 180) * 0.5;
    else aqi = 200 + (value - 280) * 0.5;
  } else {
    // O3 breakpoints (simplified)
    if (value <= 50) aqi = value * 1.0;
    else if (value <= 100) aqi = 50 + (value - 50) * 1.0;
    else if (value <= 168) aqi = 100 + (value - 100) * 0.74;
    else if (value <= 208) aqi = 150 + (value - 168) * 1.25;
    else aqi = 200 + (value - 208) * 1.0;
  }
  
  return Math.round(Math.min(500, aqi));
};

// AQI category and color
export const getAQICategory = (aqi) => {
  if (aqi <= 50) return { 
    category: 'Good', 
    color: 'hsl(195, 100%, 52%)', // Neon Blue
    description: 'Air quality is satisfactory, and air pollution poses little or no risk.',
    healthAdvice: 'Enjoy outdoor activities. Air quality is excellent.'
  };
  if (aqi <= 100) return { 
    category: 'Moderate', 
    color: 'hsl(174, 100%, 45%)', // Cyan
    description: 'Air quality is acceptable. However, there may be a risk for some people.',
    healthAdvice: 'Usually safe for outdoor activities. Sensitive individuals should watch for symptoms.'
  };
  if (aqi <= 150) return { 
    category: 'Unhealthy for Sensitive Groups', 
    color: 'hsl(26, 100%, 56%)', // Orange
    description: 'Members of sensitive groups may experience health effects.',
    healthAdvice: 'Sensitive groups should reduce prolonged outdoor exertion. Consider wearing a mask.'
  };
  if (aqi <= 200) return { 
    category: 'Unhealthy', 
    color: 'hsl(4, 100%, 59%)', // Red
    description: 'Some members of the general public may experience health effects.',
    healthAdvice: 'Everyone should reduce prolonged outdoor activities. Sensitive groups should avoid outdoor exertion.'
  };
  if (aqi <= 300) return { 
    category: 'Very Unhealthy', 
    color: 'hsl(351, 100%, 24%)', // Maroon
    description: 'Health alert: The risk of health effects is increased for everyone.',
    healthAdvice: 'Everyone should avoid outdoor activities. Stay indoors with air purifiers if possible.'
  };
  return { 
    category: 'Hazardous', 
    color: 'hsl(351, 100%, 24%)', // Deep Maroon
    description: 'Health warning of emergency conditions: everyone is more likely to be affected.',
    healthAdvice: 'STAY INDOORS. Health emergency. Everyone should avoid any outdoor activity.'
  };
};

// Weather influence data
export const generateWeatherInfluence = () => {
  return {
    temperature: 28 + Math.random() * 10,
    humidity: 55 + Math.random() * 25,
    windSpeed: 5 + Math.random() * 15,
    windDirection: Math.floor(Math.random() * 360),
    pressure: 1010 + Math.random() * 20,
    cloudCover: Math.random() * 100,
  };
};

// Pollutant information
export const pollutantInfo = {
  NO2: {
    name: 'Nitrogen Dioxide',
    symbol: 'NO₂',
    unit: 'µg/m³',
    description: 'NO₂ is a reddish-brown gas primarily emitted from vehicle exhaust and industrial processes.',
    sources: ['Vehicle emissions', 'Power plants', 'Industrial facilities'],
    healthEffects: ['Respiratory issues', 'Lung inflammation', 'Reduced lung function'],
    whoLimit: 40,
  },
  O3: {
    name: 'Ozone',
    symbol: 'O₃',
    unit: 'µg/m³',
    description: 'Ground-level ozone is formed when pollutants react in sunlight, not directly emitted.',
    sources: ['Secondary pollutant', 'Sunlight + NOx + VOCs', 'Photochemical reactions'],
    healthEffects: ['Respiratory irritation', 'Asthma aggravation', 'Reduced lung capacity'],
    whoLimit: 100,
  },
};

// 3D heatmap grid data
export const generateHeatmapGrid = (pollutant = 'NO2', cityId = 'delhi', timeIndex = 0) => {
  const gridSize = 20; // 20x20 grid
  const grid = [];
  
  const cityBaseLevels = {
    delhi: { NO2: 65, O3: 45 },
    mumbai: { NO2: 50, O3: 55 },
    bangalore: { NO2: 35, O3: 40 },
    kolkata: { NO2: 55, O3: 48 },
    chennai: { NO2: 40, O3: 52 },
    hyderabad: { NO2: 42, O3: 46 },
  };
  
  const baseLevel = cityBaseLevels[cityId][pollutant];
  
  for (let x = 0; x < gridSize; x++) {
    for (let z = 0; z < gridSize; z++) {
      // Create pollution hotspots
      const distanceFromCenter = Math.sqrt(
        Math.pow(x - gridSize / 2, 2) + Math.pow(z - gridSize / 2, 2)
      );
      
      // Higher pollution in center (urban core)
      const centerEffect = Math.max(0, 1 - distanceFromCenter / (gridSize / 2));
      const hotspot1 = Math.exp(-Math.pow(x - 6, 2) / 20 - Math.pow(z - 8, 2) / 20);
      const hotspot2 = Math.exp(-Math.pow(x - 14, 2) / 25 - Math.pow(z - 12, 2) / 25);
      
      const value = baseLevel * (0.5 + centerEffect * 0.5 + hotspot1 * 0.3 + hotspot2 * 0.2) + 
                    (Math.random() - 0.5) * 10;
      
      grid.push({
        x,
        z,
        value: Math.max(10, Math.round(value)),
        lat: 28.5 + (x / gridSize) * 0.3,
        lon: 77.1 + (z / gridSize) * 0.3,
      });
    }
  }
  
  return grid;
};