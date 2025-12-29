import React from 'react';
import { motion } from 'framer-motion';
import { pollutantInfo } from '../data/mockData';

export const PollutantToggle = ({ selectedPollutant, onPollutantChange }) => {
  return (
    <div className="glass-panel rounded-2xl p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4">Select Pollutant</h3>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {Object.keys(pollutantInfo).map((pollutant) => {
          const info = pollutantInfo[pollutant];
          const isSelected = selectedPollutant === pollutant;
          
          return (
            <motion.button
              key={pollutant}
              onClick={() => onPollutantChange(pollutant)}
              className={`relative p-6 rounded-xl border-2 transition-all ${
                isSelected
                  ? 'border-primary bg-primary/10 neon-glow-blue'
                  : 'border-border/50 bg-card/30 hover:border-primary/50'
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Selection indicator */}
              {isSelected && (
                <motion.div
                  className="absolute top-3 right-3 w-3 h-3 bg-primary rounded-full"
                  layoutId="pollutant-selected"
                  initial={false}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                >
                  <div className="absolute inset-0 bg-primary rounded-full animate-ping" />
                </motion.div>
              )}
              
              {/* Content */}
              <div className="text-left">
                <div className="flex items-baseline gap-2 mb-2">
                  <h4 className={`text-3xl font-bold font-exo ${
                    isSelected ? 'text-primary' : 'text-foreground'
                  }`}>
                    {info.symbol}
                  </h4>
                  <span className={`text-sm ${
                    isSelected ? 'text-primary/80' : 'text-muted-foreground'
                  }`}>
                    {info.unit}
                  </span>
                </div>
                
                <p className={`text-sm font-medium mb-2 ${
                  isSelected ? 'text-foreground' : 'text-muted-foreground'
                }`}>
                  {info.name}
                </p>
                
                <p className="text-xs text-muted-foreground line-clamp-2">
                  {info.description}
                </p>
                
                {/* WHO Limit */}
                <div className="mt-3 pt-3 border-t border-border/30">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">WHO Limit</span>
                    <span className={`text-sm font-semibold ${
                      isSelected ? 'text-primary' : 'text-foreground'
                    }`}>
                      {info.whoLimit} {info.unit}
                    </span>
                  </div>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
      
      {/* Info section */}
      <div className="mt-6 glass-panel-bright p-4 rounded-lg">
        <h4 className="text-sm font-semibold text-foreground mb-2">
          Primary Sources
        </h4>
        <div className="flex flex-wrap gap-2">
          {pollutantInfo[selectedPollutant].sources.map((source, idx) => (
            <span
              key={idx}
              className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full border border-primary/20"
            >
              {source}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};