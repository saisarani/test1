import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';
import { TrendingUp, Info } from 'lucide-react';

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload || !payload.length) return null;
  
  return (
    <div className="glass-panel-bright p-3 rounded-lg">
      <p className="text-xs text-muted-foreground mb-2">Forecast</p>
      <p className="text-sm font-medium text-foreground">
        {payload[0].value.toFixed(1)} µg/m³
      </p>
      {payload[1] && (
        <>
          <p className="text-xs text-muted-foreground mt-2">Uncertainty Range</p>
          <p className="text-sm font-medium text-secondary">
            ±{(payload[1].value - payload[0].value).toFixed(1)} µg/m³
          </p>
        </>
      )}
    </div>
  );
};

export const ModelConfidence = ({ hourlyData, pollutant }) => {
  // Prepare data with uncertainty bounds
  const chartData = hourlyData.slice(0, 24).map((hour, idx) => {
    const uncertainty = hour.value * (1 - hour.confidence);
    
    return {
      hour: new Date(hour.time).getHours(),
      forecast: hour.value,
      upperBound: hour.value + uncertainty,
      lowerBound: Math.max(0, hour.value - uncertainty),
      confidence: hour.confidence * 100,
    };
  });
  
  // Calculate average confidence
  const avgConfidence = chartData.reduce((sum, d) => sum + d.confidence, 0) / chartData.length;
  
  return (
    <motion.div
      className="glass-panel rounded-2xl p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Model Confidence & Uncertainty
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            AI prediction reliability with uncertainty envelope
          </p>
        </div>
        
        {/* Average confidence badge */}
        <div className="glass-panel-bright px-4 py-2 rounded-full">
          <p className="text-xs text-muted-foreground uppercase tracking-wider">Avg Confidence</p>
          <p className="text-xl font-bold text-primary text-center">
            {avgConfidence.toFixed(0)}%
          </p>
        </div>
      </div>
      
      {/* Chart */}
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="uncertaintyGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(195, 100%, 52%)" stopOpacity={0.2} />
                <stop offset="100%" stopColor="hsl(195, 100%, 52%)" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 10%, 18%)" vertical={false} />
            
            <XAxis
              dataKey="hour"
              stroke="hsl(210, 10%, 60%)"
              tick={{ fill: 'hsl(210, 10%, 60%)', fontSize: 12 }}
              tickLine={false}
              tickFormatter={(hour) => `${hour}:00`}
            />
            
            <YAxis
              stroke="hsl(210, 10%, 60%)"
              tick={{ fill: 'hsl(210, 10%, 60%)', fontSize: 12 }}
              tickLine={false}
              label={{ 
                value: `${pollutant} (µg/m³)`, 
                angle: -90, 
                position: 'insideLeft', 
                fill: 'hsl(210, 10%, 60%)' 
              }}
            />
            
            <Tooltip content={<CustomTooltip />} />
            
            {/* Uncertainty envelope */}
            <Area
              type="monotone"
              dataKey="upperBound"
              stroke="none"
              fill="url(#uncertaintyGradient)"
              fillOpacity={0.3}
            />
            
            <Area
              type="monotone"
              dataKey="lowerBound"
              stroke="none"
              fill="hsl(240, 8%, 3%)"
              fillOpacity={1}
            />
            
            {/* Forecast line */}
            <Area
              type="monotone"
              dataKey="forecast"
              stroke="hsl(195, 100%, 52%)"
              strokeWidth={3}
              fill="url(#uncertaintyGradient)"
              dot={{ fill: 'hsl(195, 100%, 52%)', r: 3 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      
      {/* Explanation cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
        <div className="glass-panel-bright p-4 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <Info className="w-4 h-4 text-primary" />
            <h4 className="text-sm font-semibold text-foreground">Confidence Score</h4>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Higher confidence indicates more reliable predictions based on historical patterns, 
            satellite data quality, and weather model agreement.
          </p>
        </div>
        
        <div className="glass-panel-bright p-4 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <svg className="w-4 h-4 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            <h4 className="text-sm font-semibold text-foreground">Uncertainty Band</h4>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            The shaded area represents the prediction uncertainty. Narrower bands indicate 
            higher certainty, while wider bands suggest more variability in possible outcomes.
          </p>
        </div>
      </div>
      
      {/* Confidence levels breakdown */}
      <div className="mt-6 space-y-3">
        <h4 className="text-sm font-semibold text-foreground">24-Hour Confidence Breakdown</h4>
        
        <div className="space-y-2">
          {[
            { label: 'High Confidence (>90%)', min: 90, color: 'bg-primary' },
            { label: 'Good Confidence (80-90%)', min: 80, max: 90, color: 'bg-secondary' },
            { label: 'Moderate Confidence (70-80%)', min: 70, max: 80, color: 'bg-accent' },
            { label: 'Lower Confidence (<70%)', max: 70, color: 'bg-muted-foreground' },
          ].map((range, idx) => {
            const count = chartData.filter(d => {
              if (range.min && range.max) return d.confidence >= range.min && d.confidence < range.max;
              if (range.min) return d.confidence >= range.min;
              return d.confidence < range.max;
            }).length;
            
            const percentage = (count / chartData.length) * 100;
            
            return (
              <div key={idx} className="flex items-center gap-3">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-muted-foreground">{range.label}</span>
                    <span className="text-xs font-medium text-foreground">{count}h</span>
                  </div>
                  <div className="h-2 bg-muted/30 rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full ${range.color}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${percentage}%` }}
                      transition={{ duration: 1, delay: idx * 0.1 }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};