import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { motion } from 'framer-motion';
import { Sun, Moon, Calendar } from 'lucide-react';

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload || !payload.length) return null;
  
  return (
    <div className="glass-panel-bright p-3 rounded-lg">
      <p className="text-sm font-medium text-foreground">
        {payload[0].value.toFixed(1)} µg/m³
      </p>
    </div>
  );
};

export const PatternAnalyzer = ({ dailyPattern, weeklyPattern, pollutant }) => {
  const [viewMode, setViewMode] = useState('daily'); // 'daily' or 'weekly'
  
  const data = viewMode === 'daily' ? dailyPattern : weeklyPattern;
  
  // Get color based on value
  const getBarColor = (value) => {
    if (value < 40) return 'hsl(195, 100%, 52%)';
    if (value < 60) return 'hsl(174, 100%, 45%)';
    if (value < 80) return 'hsl(26, 100%, 56%)';
    return 'hsl(4, 100%, 59%)';
  };
  
  return (
    <motion.div
      className="glass-panel rounded-2xl p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >
      {/* Header with toggle */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Pattern Analysis</h3>
          <p className="text-sm text-muted-foreground mt-1">
            {viewMode === 'daily' ? '24-hour average pattern' : 'Weekly pollution trends'}
          </p>
        </div>
        
        {/* View mode toggle */}
        <div className="flex items-center gap-2 glass-panel-bright p-1 rounded-lg">
          <button
            onClick={() => setViewMode('daily')}
            className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all ${
              viewMode === 'daily'
                ? 'bg-primary/20 text-primary'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Sun className="w-4 h-4" />
            <span className="text-sm font-medium">Daily</span>
          </button>
          
          <button
            onClick={() => setViewMode('weekly')}
            className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all ${
              viewMode === 'weekly'
                ? 'bg-primary/20 text-primary'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span className="text-sm font-medium">Weekly</span>
          </button>
        </div>
      </div>
      
      {/* Chart */}
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 10%, 18%)" vertical={false} />
            
            <XAxis
              dataKey={viewMode === 'daily' ? 'hourLabel' : 'day'}
              stroke="hsl(210, 10%, 60%)"
              tick={{ fill: 'hsl(210, 10%, 60%)', fontSize: 11 }}
              tickLine={false}
              interval={viewMode === 'daily' ? 2 : 0}
            />
            
            <YAxis
              stroke="hsl(210, 10%, 60%)"
              tick={{ fill: 'hsl(210, 10%, 60%)', fontSize: 12 }}
              tickLine={false}
              label={{ value: `${pollutant} (µg/m³)`, angle: -90, position: 'insideLeft', fill: 'hsl(210, 10%, 60%)' }}
            />
            
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'hsl(240, 10%, 12%, 0.3)' }} />
            
            <Bar
              dataKey="value"
              radius={[6, 6, 0, 0]}
              animationDuration={800}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getBarColor(entry.value)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      
      {/* Insights */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {viewMode === 'daily' ? (
          <>
            <div className="glass-panel-bright p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Sun className="w-4 h-4 text-accent" />
                <h4 className="text-sm font-semibold text-foreground">Peak Hours</h4>
              </div>
              <p className="text-xs text-muted-foreground">
                Pollution peaks during morning (7-10 AM) and evening (6-9 PM) rush hours due to increased traffic.
              </p>
            </div>
            
            <div className="glass-panel-bright p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Moon className="w-4 h-4 text-primary" />
                <h4 className="text-sm font-semibold text-foreground">Night Cleanse</h4>
              </div>
              <p className="text-xs text-muted-foreground">
                Air quality improves during night hours (12-5 AM) with reduced vehicle emissions and industrial activity.
              </p>
            </div>
          </>
        ) : (
          <>
            <div className="glass-panel-bright p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-4 h-4 text-accent" />
                <h4 className="text-sm font-semibold text-foreground">Weekday Pattern</h4>
              </div>
              <p className="text-xs text-muted-foreground">
                Higher pollution during weekdays due to increased commercial activity, traffic, and industrial operations.
              </p>
            </div>
            
            <div className="glass-panel-bright p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Sun className="w-4 h-4 text-primary" />
                <h4 className="text-sm font-semibold text-foreground">Weekend Relief</h4>
              </div>
              <p className="text-xs text-muted-foreground">
                Weekends show 15-20% lower pollution levels as commercial traffic reduces and industries operate minimally.
              </p>
            </div>
          </>
        )}
      </div>
    </motion.div>
  );
};