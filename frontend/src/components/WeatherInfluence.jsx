import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { motion } from 'framer-motion';
import { Wind, Droplets, Thermometer, Gauge } from 'lucide-react';
import * as THREE from 'three';

// 3D Wind arrow visualization
function WindArrow({ direction, speed, position }) {
  const arrowRef = useRef();
  
  useFrame((state) => {
    if (arrowRef.current) {
      const time = state.clock.getElapsedTime();
      // Animate movement
      arrowRef.current.position.y = position[1] + Math.sin(time * speed * 0.5) * 0.1;
    }
  });
  
  const rotation = [(Math.PI / 2), 0, (direction * Math.PI) / 180];
  
  return (
    <group ref={arrowRef} position={position} rotation={rotation}>
      {/* Arrow cone */}
      <mesh>
        <coneGeometry args={[0.1, 0.3, 8]} />
        <meshStandardMaterial
          color="#00E5C8"
          emissive="#00E5C8"
          emissiveIntensity={0.5}
          transparent
          opacity={0.7}
        />
      </mesh>
      
      {/* Arrow shaft */}
      <mesh position={[0, -0.2, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.3, 8]} />
        <meshStandardMaterial
          color="#00E5C8"
          emissive="#00E5C8"
          emissiveIntensity={0.3}
          transparent
          opacity={0.6}
        />
      </mesh>
    </group>
  );
}

// Multiple wind arrows
function WindField({ windData }) {
  const arrows = [];
  const gridSize = 5;
  
  for (let i = 0; i < gridSize; i++) {
    for (let j = 0; j < gridSize; j++) {
      arrows.push({
        position: [(i - gridSize / 2) * 1.5, 0, (j - gridSize / 2) * 1.5],
        direction: windData.windDirection + (Math.random() - 0.5) * 30,
        speed: windData.windSpeed * (0.8 + Math.random() * 0.4),
      });
    }
  }
  
  return (
    <group>
      {arrows.map((arrow, idx) => (
        <WindArrow
          key={idx}
          position={arrow.position}
          direction={arrow.direction}
          speed={arrow.speed}
        />
      ))}
    </group>
  );
}

export const WeatherInfluence = ({ weatherData }) => {
  const getWindDirection = (degrees) => {
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    const index = Math.round(degrees / 45) % 8;
    return directions[index];
  };
  
  const influences = [
    {
      icon: Thermometer,
      label: 'Temperature',
      value: `${weatherData.temperature.toFixed(1)}°C`,
      impact: 'Higher temperatures can increase ozone formation through photochemical reactions.',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
    },
    {
      icon: Droplets,
      label: 'Humidity',
      value: `${weatherData.humidity.toFixed(0)}%`,
      impact: 'Humidity affects pollutant dispersion and can trap particles near ground level.',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      icon: Wind,
      label: 'Wind Speed',
      value: `${weatherData.windSpeed.toFixed(1)} km/h`,
      impact: 'Wind disperses pollutants. Higher speeds generally improve air quality.',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
    },
    {
      icon: Gauge,
      label: 'Pressure',
      value: `${weatherData.pressure.toFixed(0)} hPa`,
      impact: 'Low pressure systems can trap pollutants, while high pressure aids dispersion.',
      color: 'text-muted-foreground',
      bgColor: 'bg-muted',
    },
  ];
  
  return (
    <motion.div
      className="glass-panel rounded-2xl p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <h3 className="text-lg font-semibold text-foreground mb-2">Weather Influence</h3>
      <p className="text-sm text-muted-foreground mb-6">
        How meteorological conditions affect air quality
      </p>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 3D Wind visualization */}
        <div className="relative h-80 glass-panel-bright rounded-xl overflow-hidden">
          <div className="absolute top-4 left-4 z-10">
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
              Wind Direction & Flow
            </p>
            <p className="text-2xl font-bold text-secondary">
              {getWindDirection(weatherData.windDirection)}
            </p>
            <p className="text-sm text-muted-foreground">
              {weatherData.windDirection.toFixed(0)}°
            </p>
          </div>
          
          <Canvas camera={{ position: [0, 5, 8], fov: 50 }}>
            <ambientLight intensity={0.5} />
            <pointLight position={[5, 5, 5]} intensity={0.8} />
            <WindField windData={weatherData} />
            <gridHelper args={[10, 10, '#00E5C8', '#1a1a2e']} />
          </Canvas>
        </div>
        
        {/* Weather parameters */}
        <div className="space-y-3">
          {influences.map((influence, idx) => {
            const Icon = influence.icon;
            
            return (
              <motion.div
                key={idx}
                className="glass-panel-bright p-4 rounded-lg"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="flex items-start gap-4">
                  <div className={`p-2 rounded-lg ${influence.bgColor}`}>
                    <Icon className={`w-5 h-5 ${influence.color}`} />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-medium text-foreground">
                        {influence.label}
                      </p>
                      <p className={`text-lg font-bold ${influence.color}`}>
                        {influence.value}
                      </p>
                    </div>
                    
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {influence.impact}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
      
      {/* Key insight */}
      <div className="mt-6 glass-panel-bright p-4 rounded-lg border-l-4 border-primary">
        <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
          <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          AI Insight
        </h4>
        <p className="text-xs text-muted-foreground leading-relaxed">
          Current weather conditions indicate {weatherData.windSpeed > 10 ? 'good' : 'moderate'} dispersion potential. 
          {weatherData.temperature > 30 
            ? ' High temperatures may increase ozone formation during daylight hours.'
            : ' Temperature levels are within normal range for pollutant formation.'}
          {weatherData.humidity > 70 
            ? ' High humidity may trap particles near ground level.'
            : ' Humidity levels support normal dispersion patterns.'}
        </p>
      </div>
    </motion.div>
  );
};