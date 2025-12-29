import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause } from 'lucide-react';

export const TimelineSlider = ({ hourlyData, selectedIndex, onTimeChange, pollutant }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  
  // Auto-play functionality
  React.useEffect(() => {
    if (!isPlaying) return;
    
    const interval = setInterval(() => {
      onTimeChange((prev) => (prev + 1) % hourlyData.length);
    }, 500);
    
    return () => clearInterval(interval);
  }, [isPlaying, onTimeChange, hourlyData.length]);
  
  const selectedData = hourlyData[selectedIndex];
  
  return (
    <div className="glass-panel rounded-2xl p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Hourly Timeline</h3>
          <p className="text-sm text-muted-foreground mt-1">
            48-hour forecast with time travel
          </p>
        </div>
        
        {/* Play/Pause */}
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="glass-panel-bright p-3 rounded-lg interactive-button"
        >
          {isPlaying ? (
            <Pause className="w-5 h-5 text-primary" />
          ) : (
            <Play className="w-5 h-5 text-primary" />
          )}
        </button>
      </div>
      
      {/* Current selection display */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        <div className="glass-panel-bright p-4 rounded-lg">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Time</p>
          <p className="text-lg font-semibold text-foreground">
            {new Date(selectedData.time).toLocaleTimeString('en-US', { 
              hour: '2-digit', 
              minute: '2-digit' 
            })}
          </p>
        </div>
        
        <div className="glass-panel-bright p-4 rounded-lg">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Date</p>
          <p className="text-lg font-semibold text-foreground">{selectedData.date}</p>
        </div>
        
        <div className="glass-panel-bright p-4 rounded-lg">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
            {pollutant} Level
          </p>
          <p className="text-lg font-semibold text-primary">
            {selectedData.value} µg/m³
          </p>
        </div>
        
        <div className="glass-panel-bright p-4 rounded-lg">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Confidence</p>
          <p className="text-lg font-semibold text-secondary">
            {(selectedData.confidence * 100).toFixed(0)}%
          </p>
        </div>
      </div>
      
      {/* Timeline slider */}
      <div className="relative">
        {/* Time markers */}
        <div className="flex justify-between mb-2 px-1">
          <span className="text-xs text-muted-foreground">Now</span>
          <span className="text-xs text-muted-foreground">+24h</span>
          <span className="text-xs text-muted-foreground">+48h</span>
        </div>
        
        {/* Slider track */}
        <div className="relative h-3 bg-muted/30 rounded-full overflow-hidden">
          {/* Progress fill with gradient */}
          <motion.div
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary via-secondary to-accent"
            initial={{ width: 0 }}
            animate={{ width: `${(selectedIndex / (hourlyData.length - 1)) * 100}%` }}
            transition={{ duration: 0.2 }}
          />
          
          {/* Glow trail */}
          <motion.div
            className="absolute top-0 h-full w-20 bg-primary/30 blur-xl"
            animate={{ left: `${(selectedIndex / (hourlyData.length - 1)) * 100}%` }}
            transition={{ duration: 0.2 }}
          />
        </div>
        
        {/* Slider input */}
        <input
          type="range"
          min={0}
          max={hourlyData.length - 1}
          value={selectedIndex}
          onChange={(e) => onTimeChange(parseInt(e.target.value))}
          className="absolute top-0 w-full h-3 opacity-0 cursor-pointer"
        />
        
        {/* Hour markers */}
        <div className="flex justify-between mt-3 px-1">
          {[0, 6, 12, 18, 24, 30, 36, 42, 47].map((hour) => (
            <div key={hour} className="flex flex-col items-center">
              <div className="w-px h-2 bg-muted-foreground/30" />
              <span className="text-xs text-muted-foreground mt-1">{hour}h</span>
            </div>
          ))}
        </div>
      </div>
      
      {/* Mini chart preview */}
      <div className="mt-6 h-20 relative">
        <svg className="w-full h-full" viewBox="0 0 400 80" preserveAspectRatio="none">
          {/* Background gradient */}
          <defs>
            <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="hsl(195, 100%, 52%)" stopOpacity="0.3" />
              <stop offset="100%" stopColor="hsl(195, 100%, 52%)" stopOpacity="0.05" />
            </linearGradient>
          </defs>
          
          {/* Area */}
          <path
            d={`M 0 80 ${hourlyData.map((d, i) => {
              const x = (i / (hourlyData.length - 1)) * 400;
              const y = 80 - (d.value / 150) * 60;
              return `L ${x} ${y}`;
            }).join(' ')} L 400 80 Z`}
            fill="url(#chartGradient)"
          />
          
          {/* Line */}
          <path
            d={`M ${hourlyData.map((d, i) => {
              const x = (i / (hourlyData.length - 1)) * 400;
              const y = 80 - (d.value / 150) * 60;
              return `${x} ${y}`;
            }).join(' L ')}`}
            fill="none"
            stroke="hsl(195, 100%, 52%)"
            strokeWidth="2"
          />
          
          {/* Current position indicator */}
          <circle
            cx={(selectedIndex / (hourlyData.length - 1)) * 400}
            cy={80 - (selectedData.value / 150) * 60}
            r="4"
            fill="hsl(195, 100%, 52%)"
            className="animate-pulse-glow"
          />
        </svg>
      </div>
    </div>
  );
};