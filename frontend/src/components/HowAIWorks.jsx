import React from 'react';
import { motion } from 'framer-motion';
import { Satellite, Database, Brain, TrendingUp } from 'lucide-react';

const steps = [
  {
    icon: Satellite,
    title: 'Satellite Data Ingestion',
    description: 'Real-time satellite observations capture NO₂ and O₃ concentrations across the atmosphere using advanced spectroscopy.',
    details: [
      'Multi-spectral imaging from LEO satellites',
      'Column density measurements',
      'Cloud-corrected retrievals',
      'Spatial resolution: 1-5 km'
    ],
    color: 'text-primary',
    bgColor: 'bg-primary/10',
    glowColor: 'shadow-neon-blue'
  },
  {
    icon: Database,
    title: 'Weather Data Fusion',
    description: 'Meteorological parameters (temperature, humidity, wind, pressure) are integrated to understand dispersion dynamics.',
    details: [
      'Numerical weather predictions',
      'Boundary layer height analysis',
      'Wind field modeling',
      'Temporal resolution: 1 hour'
    ],
    color: 'text-secondary',
    bgColor: 'bg-secondary/10',
    glowColor: 'shadow-elegant'
  },
  {
    icon: Brain,
    title: 'AI Pattern Learning',
    description: 'Deep learning models identify complex spatiotemporal patterns, correlations, and pollution formation mechanisms.',
    details: [
      'LSTM networks for temporal modeling',
      'Attention mechanisms for feature selection',
      'Transfer learning from global datasets',
      'Continuous model refinement'
    ],
    color: 'text-accent',
    bgColor: 'bg-accent/10',
    glowColor: 'shadow-neon-orange'
  },
  {
    icon: TrendingUp,
    title: 'Future Pollution Forecasting',
    description: 'The trained AI generates 48-hour forecasts with confidence intervals, enabling proactive air quality management.',
    details: [
      'Hourly predictions up to 48 hours',
      'Uncertainty quantification',
      'Threshold exceedance alerts',
      'Validation against ground stations'
    ],
    color: 'text-destructive',
    bgColor: 'bg-destructive/10',
    glowColor: 'shadow-neon-red'
  }
];

export const HowAIWorks = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-secondary/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 glass-panel-bright px-4 py-2 rounded-full mb-6">
            <Brain className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">AI Explainability</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-exo text-foreground mb-4">
            How the AI Understands
            <span className="block text-gradient-blue mt-2">Air Pollution</span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Our forecasting system combines satellite observations, weather intelligence, 
            and deep learning to predict pollution levels with scientific precision.
          </p>
        </motion.div>
        
        {/* Process steps */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            
            return (
              <motion.div
                key={index}
                className={`glass-panel rounded-2xl p-8 interactive-card ${step.glowColor}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                {/* Step number */}
                <div className="flex items-start gap-6">
                  <div className="relative">
                    <div className={`w-16 h-16 rounded-xl ${step.bgColor} flex items-center justify-center`}>
                      <Icon className={`w-8 h-8 ${step.color}`} />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-card border-2 border-primary rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold text-primary">{index + 1}</span>
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <h3 className={`text-xl font-bold font-exo ${step.color} mb-3`}>
                      {step.title}
                    </h3>
                    
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                      {step.description}
                    </p>
                    
                    {/* Technical details */}
                    <div className="space-y-2">
                      {step.details.map((detail, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <svg 
                            className={`w-4 h-4 ${step.color} mt-0.5 flex-shrink-0`} 
                            fill="none" 
                            viewBox="0 0 24 24" 
                            stroke="currentColor"
                          >
                            <path 
                              strokeLinecap="round" 
                              strokeLinejoin="round" 
                              strokeWidth={2} 
                              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" 
                            />
                          </svg>
                          <span className="text-xs text-muted-foreground">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                
                {/* Connecting line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute -right-4 top-1/2 transform -translate-y-1/2">
                    <svg width="32" height="2" viewBox="0 0 32 2" fill="none">
                      <line 
                        x1="0" 
                        y1="1" 
                        x2="32" 
                        y2="1" 
                        stroke="hsl(240, 10%, 18%)" 
                        strokeWidth="2" 
                        strokeDasharray="4 4"
                      />
                    </svg>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
        
        {/* Scientific credibility note */}
        <motion.div
          className="mt-12 glass-panel-bright p-6 rounded-xl border-l-4 border-primary max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="flex items-start gap-4">
            <div className="p-2 bg-primary/10 rounded-lg flex-shrink-0">
              <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0121 12c0 5.523-4.477 10-10 10S1 17.523 1 12 5.477 2 11 2c1.821 0 3.527.484 5 1.327" />
              </svg>
            </div>
            
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-2">
                Scientific Validation & Accuracy
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Our AI models are trained on years of satellite observations and validated against 
                ground monitoring stations. The system achieves 85-95% forecast accuracy for 24-hour 
                predictions and maintains WHO-standard measurement protocols. Continuous learning 
                ensures the model adapts to changing atmospheric conditions and pollution patterns.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};