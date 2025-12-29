import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { calculateAQI, getAQICategory } from '../data/mockData';
import { Activity, AlertTriangle, CheckCircle2, XCircle } from 'lucide-react';

export const AQIPanel = ({ pollutant, value }) => {
  const aqi = useMemo(() => calculateAQI(pollutant, value), [pollutant, value]);
  const category = useMemo(() => getAQICategory(aqi), [aqi]);
  
  // Get icon based on category
  const getIcon = () => {
    if (aqi <= 50) return <CheckCircle2 className="w-8 h-8" />;
    if (aqi <= 100) return <Activity className="w-8 h-8" />;
    if (aqi <= 150) return <AlertTriangle className="w-8 h-8" />;
    return <XCircle className="w-8 h-8" />;
  };
  
  // Calculate percentage for progress ring
  const percentage = Math.min((aqi / 300) * 100, 100);
  const circumference = 2 * Math.PI * 70;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;
  
  return (
    <motion.div
      className="glass-panel rounded-2xl p-6"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <h3 className="text-lg font-semibold text-foreground mb-6">Air Quality Index (AQI)</h3>
      
      <div className="flex flex-col lg:flex-row items-center gap-8">
        {/* 3D AQI Orb */}
        <div className="relative flex items-center justify-center">
          {/* Outer glow rings */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div 
              className="absolute w-48 h-48 rounded-full animate-pulse-glow"
              style={{ 
                backgroundColor: category.color,
                opacity: 0.1,
                filter: 'blur(30px)'
              }}
            />
            <div 
              className="absolute w-40 h-40 rounded-full animate-pulse-glow"
              style={{ 
                backgroundColor: category.color,
                opacity: 0.15,
                filter: 'blur(20px)',
                animationDelay: '0.5s'
              }}
            />
          </div>
          
          {/* Progress ring */}
          <svg className="w-48 h-48 transform -rotate-90" viewBox="0 0 160 160">
            {/* Background ring */}
            <circle
              cx="80"
              cy="80"
              r="70"
              stroke="hsl(240, 10%, 15%)"
              strokeWidth="8"
              fill="none"
            />
            
            {/* Progress ring */}
            <motion.circle
              cx="80"
              cy="80"
              r="70"
              stroke={category.color}
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
              style={{ 
                filter: `drop-shadow(0 0 8px ${category.color})` 
              }}
            />
          </svg>
          
          {/* Center content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.div
              className="text-foreground mb-2"
              style={{ color: category.color }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              {getIcon()}
            </motion.div>
            
            <motion.div
              className="text-5xl font-bold font-exo"
              style={{ color: category.color }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              {aqi}
            </motion.div>
            
            <p className="text-sm text-muted-foreground mt-1">AQI</p>
          </div>
        </div>
        
        {/* Category info */}
        <div className="flex-1 space-y-4">
          <div>
            <h4 
              className="text-2xl font-bold font-exo mb-2"
              style={{ color: category.color }}
            >
              {category.category}
            </h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {category.description}
            </p>
          </div>
          
          {/* Health advice */}
          <div className="glass-panel-bright p-4 rounded-lg">
            <h5 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
              <Activity className="w-4 h-4 text-primary" />
              Health Advisory
            </h5>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {category.healthAdvice}
            </p>
          </div>
          
          {/* AQI Scale reference */}
          <div className="space-y-2">
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">AQI Scale</p>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-2 rounded-full overflow-hidden flex">
                <div className="flex-1" style={{ backgroundColor: 'hsl(195, 100%, 52%)' }} />
                <div className="flex-1" style={{ backgroundColor: 'hsl(174, 100%, 45%)' }} />
                <div className="flex-1" style={{ backgroundColor: 'hsl(26, 100%, 56%)' }} />
                <div className="flex-1" style={{ backgroundColor: 'hsl(4, 100%, 59%)' }} />
                <div className="flex-1" style={{ backgroundColor: 'hsl(351, 100%, 24%)' }} />
              </div>
            </div>
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>0</span>
              <span>50</span>
              <span>100</span>
              <span>150</span>
              <span>200</span>
              <span>300+</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};