import React from 'react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { motion } from 'framer-motion';
import { pollutantInfo } from '../data/mockData';

// Custom tooltip
const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload || !payload.length) return null;
  
  return (
    <div className="glass-panel-bright p-3 rounded-lg">
      <p className="text-xs text-muted-foreground mb-2">{label}</p>
      {payload.map((entry, index) => (
        <div key={index} className="flex items-center gap-2">
          <div
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: entry.color }}
          />
          <span className="text-sm font-medium text-foreground">
            {entry.name}: {entry.value.toFixed(1)} µg/m³
          </span>
        </div>
      ))}
    </div>
  );
};

export const ForecastChart = ({ historicalData, forecastData, pollutant }) => {
  // Combine historical and forecast data
  const combinedData = [
    ...historicalData.map(d => ({
      date: d.dateLabel,
      historical: d.value,
      forecast: null,
      type: 'historical'
    })),
    ...forecastData.slice(0, 7).map((d, i) => ({
      date: new Date(Date.now() + i * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      historical: null,
      forecast: d.value,
      type: 'forecast'
    }))
  ];
  
  const whoLimit = pollutantInfo[pollutant].whoLimit;
  
  return (
    <motion.div
      className="glass-panel rounded-2xl p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Historical vs Forecast</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Past 7 days and next 7 days comparison
          </p>
        </div>
        
        {/* Legend */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-0.5 bg-secondary" />
            <span className="text-xs text-muted-foreground">Historical</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-0.5 bg-primary border-t-2 border-dashed border-primary" />
            <span className="text-xs text-muted-foreground">Forecast</span>
          </div>
        </div>
      </div>
      
      {/* Chart */}
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={combinedData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="historicalGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(174, 100%, 45%)" stopOpacity={0.3} />
                <stop offset="100%" stopColor="hsl(174, 100%, 45%)" stopOpacity={0.05} />
              </linearGradient>
              <linearGradient id="forecastGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(195, 100%, 52%)" stopOpacity={0.3} />
                <stop offset="100%" stopColor="hsl(195, 100%, 52%)" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 10%, 18%)" vertical={false} />
            
            <XAxis
              dataKey="date"
              stroke="hsl(210, 10%, 60%)"
              tick={{ fill: 'hsl(210, 10%, 60%)', fontSize: 12 }}
              tickLine={false}
            />
            
            <YAxis
              stroke="hsl(210, 10%, 60%)"
              tick={{ fill: 'hsl(210, 10%, 60%)', fontSize: 12 }}
              tickLine={false}
              label={{ value: `${pollutant} (µg/m³)`, angle: -90, position: 'insideLeft', fill: 'hsl(210, 10%, 60%)' }}
            />
            
            <Tooltip content={<CustomTooltip />} />
            
            {/* WHO Safe Limit */}
            <ReferenceLine
              y={whoLimit}
              stroke="hsl(26, 100%, 56%)"
              strokeDasharray="5 5"
              label={{ value: 'WHO Limit', fill: 'hsl(26, 100%, 56%)', fontSize: 11 }}
            />
            
            {/* Historical data */}
            <Area
              type="monotone"
              dataKey="historical"
              stroke="hsl(174, 100%, 45%)"
              strokeWidth={2}
              fill="url(#historicalGradient)"
              name="Historical"
              connectNulls={false}
            />
            
            {/* Forecast data */}
            <Line
              type="monotone"
              dataKey="forecast"
              stroke="hsl(195, 100%, 52%)"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={{ fill: 'hsl(195, 100%, 52%)', r: 4 }}
              name="Forecast"
              connectNulls={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mt-6">
        <div className="glass-panel-bright p-4 rounded-lg text-center">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Avg Historical</p>
          <p className="text-2xl font-bold text-secondary">
            {(historicalData.reduce((sum, d) => sum + d.value, 0) / historicalData.length).toFixed(1)}
          </p>
        </div>
        
        <div className="glass-panel-bright p-4 rounded-lg text-center">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Avg Forecast</p>
          <p className="text-2xl font-bold text-primary">
            {(forecastData.slice(0, 7).reduce((sum, d) => sum + d.value, 0) / 7).toFixed(1)}
          </p>
        </div>
        
        <div className="glass-panel-bright p-4 rounded-lg text-center">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">WHO Safe Limit</p>
          <p className="text-2xl font-bold text-accent">
            {whoLimit}
          </p>
        </div>
      </div>
    </motion.div>
  );
};