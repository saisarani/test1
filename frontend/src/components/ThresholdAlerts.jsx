import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, TrendingUp, AlertCircle } from 'lucide-react';
import { pollutantInfo } from '../data/mockData';

export const ThresholdAlerts = ({ hourlyData, pollutant }) => {
  // Find hours that exceed WHO limits
  const alerts = useMemo(() => {
    const whoLimit = pollutantInfo[pollutant].whoLimit;
    const exceedances = [];
    
    hourlyData.forEach((hour, index) => {
      if (hour.value > whoLimit) {
        exceedances.push({
          index,
          time: new Date(hour.time).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
          date: hour.date,
          value: hour.value,
          exceedance: hour.value - whoLimit,
          severity: hour.value > whoLimit * 1.5 ? 'high' : 'moderate'
        });
      }
    });
    
    return exceedances;
  }, [hourlyData, pollutant]);
  
  const whoLimit = pollutantInfo[pollutant].whoLimit;
  const totalExceedances = alerts.length;
  const highSeverity = alerts.filter(a => a.severity === 'high').length;
  
  return (
    <motion.div
      className="glass-panel rounded-2xl p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-accent" />
            Threshold Alerts
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            Periods exceeding WHO safe limits ({whoLimit} µg/m³)
          </p>
        </div>
        
        {/* Summary badge */}
        {totalExceedances > 0 && (
          <motion.div
            className="glass-panel-bright px-4 py-2 rounded-full"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
          >
            <span className="text-sm font-semibold text-accent">
              {totalExceedances} Alert{totalExceedances !== 1 ? 's' : ''}
            </span>
          </motion.div>
        )}
      </div>
      
      {/* Stats grid */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="glass-panel-bright p-4 rounded-lg text-center">
          <AlertCircle className="w-5 h-5 text-muted-foreground mx-auto mb-2" />
          <p className="text-2xl font-bold text-foreground">{totalExceedances}</p>
          <p className="text-xs text-muted-foreground mt-1">Total Exceedances</p>
        </div>
        
        <div className="glass-panel-bright p-4 rounded-lg text-center">
          <AlertTriangle className="w-5 h-5 text-accent mx-auto mb-2" />
          <p className="text-2xl font-bold text-accent">{highSeverity}</p>
          <p className="text-xs text-muted-foreground mt-1">High Severity</p>
        </div>
        
        <div className="glass-panel-bright p-4 rounded-lg text-center">
          <TrendingUp className="w-5 h-5 text-destructive mx-auto mb-2" />
          <p className="text-2xl font-bold text-destructive">
            {alerts.length > 0 ? Math.max(...alerts.map(a => a.exceedance)).toFixed(0) : 0}
          </p>
          <p className="text-xs text-muted-foreground mt-1">Max Exceedance</p>
        </div>
      </div>
      
      {/* Timeline with alerts */}
      <div className="relative">
        {totalExceedances > 0 ? (
          <>
            <div className="space-y-3 max-h-64 overflow-y-auto hide-scrollbar">
              <AnimatePresence>
                {alerts.slice(0, 10).map((alert, index) => (
                  <motion.div
                    key={alert.index}
                    className={`glass-panel-bright p-4 rounded-lg border-l-4 ${
                      alert.severity === 'high' 
                        ? 'border-destructive' 
                        : 'border-accent'
                    }`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full animate-pulse-glow ${
                          alert.severity === 'high' 
                            ? 'bg-destructive' 
                            : 'bg-accent'
                        }`} />
                        
                        <div>
                          <p className="text-sm font-medium text-foreground">
                            {alert.date} at {alert.time}
                          </p>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {alert.value.toFixed(1)} µg/m³ 
                            <span className={alert.severity === 'high' ? 'text-destructive' : 'text-accent'}>
                              {' '}(+{alert.exceedance.toFixed(1)} above limit)
                            </span>
                          </p>
                        </div>
                      </div>
                      
                      {alert.severity === 'high' && (
                        <div className="flex items-center gap-1 px-2 py-1 bg-destructive/10 rounded text-xs text-destructive font-medium">
                          <AlertTriangle className="w-3 h-3" />
                          High
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            
            {alerts.length > 10 && (
              <p className="text-xs text-muted-foreground text-center mt-3">
                Showing 10 of {alerts.length} alerts
              </p>
            )}
          </>
        ) : (
          <div className="text-center py-8">
            <CheckCircle className="w-12 h-12 text-primary mx-auto mb-3 opacity-50" />
            <p className="text-sm text-muted-foreground">
              No threshold exceedances detected in the forecast period.
            </p>
            <p className="text-xs text-primary mt-2">
              All values within WHO safe limits
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

const CheckCircle = ({ className }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);