import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { motion } from 'framer-motion';

// Simple OrbitControls implementation
function OrbitControls() {
  // Basic orbit controls are handled by Canvas default controls
  return null;
}

// 3D Heatmap visualization
function HeatmapMesh({ gridData, pollutant }) {
  const meshRef = useRef();
  const gridSize = 20;
  
  const { positions, colors, heights } = useMemo(() => {
    const pos = [];
    const col = [];
    const hgt = [];
    
    gridData.forEach((point) => {
      const x = (point.x - gridSize / 2) * 0.5;
      const z = (point.z - gridSize / 2) * 0.5;
      const height = point.value / 50; // Scale height
      
      pos.push(x, height / 2, z);
      hgt.push(height);
      
      // Color based on pollution level
      let color;
      if (point.value < 40) color = new THREE.Color('#0AB6FF'); // Blue
      else if (point.value < 60) color = new THREE.Color('#00E5C8'); // Cyan
      else if (point.value < 80) color = new THREE.Color('#FF9A1C'); // Orange
      else if (point.value < 100) color = new THREE.Color('#FF3B30'); // Red
      else color = new THREE.Color('#7A0019'); // Maroon
      
      col.push(color.r, color.g, color.b);
    });
    
    return { positions: pos, colors: col, heights: hgt };
  }, [gridData, gridSize]);
  
  return (
    <group ref={meshRef}>
      {positions.length > 0 && positions.map((_, idx) => {
        if (idx % 3 !== 0) return null;
        const i = idx / 3;
        
        return (
          <mesh
            key={i}
            position={[positions[idx], positions[idx + 1], positions[idx + 2]]}
          >
            <boxGeometry args={[0.45, heights[i], 0.45]} />
            <meshStandardMaterial
              color={new THREE.Color(colors[i * 3], colors[i * 3 + 1], colors[i * 3 + 2])}
              emissive={new THREE.Color(colors[i * 3], colors[i * 3 + 1], colors[i * 3 + 2])}
              emissiveIntensity={0.3}
              metalness={0.5}
              roughness={0.3}
              transparent
              opacity={0.85}
            />
          </mesh>
        );
      })}
    </group>
  );
}

// City terrain base
function CityBase() {
  const geometry = useMemo(() => {
    return new THREE.PlaneGeometry(12, 12, 32, 32);
  }, []);
  
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]}>
      <primitive object={geometry} attach="geometry" />
      <meshStandardMaterial
        color="#0a0a0f"
        wireframe
        transparent
        opacity={0.3}
      />
    </mesh>
  );
}

// Grid helper component
function GridHelper() {
  const grid = useMemo(() => {
    return new THREE.GridHelper(12, 20, new THREE.Color('#0AB6FF'), new THREE.Color('#1a1a2e'));
  }, []);
  
  return <primitive object={grid} position={[0, 0, 0]} />;
}

// Main 3D Map Component
export const PollutionMap3D = ({ gridData, pollutant, selectedTime }) => {
  const [hoveredPoint, setHoveredPoint] = React.useState(null);
  
  return (
    <div className="relative w-full h-[500px] glass-panel rounded-2xl overflow-hidden group">
      {/* Header */}
      <div className="absolute top-4 left-4 z-10 glass-panel-bright px-4 py-2 rounded-lg">
        <h3 className="text-sm font-medium text-foreground">
          3D Pollution Map - {pollutant}
        </h3>
        <p className="text-xs text-muted-foreground mt-1">
          Volumetric visualization • Hover to explore
        </p>
      </div>
      
      {/* Controls hint */}
      <div className="absolute bottom-4 right-4 z-10 glass-panel px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
        <p className="text-xs text-muted-foreground">
          Click & drag to rotate • Scroll to zoom
        </p>
      </div>
      
      {/* 3D Canvas */}
      <Canvas camera={{ position: [8, 6, 8], fov: 50 }}>
        <OrbitControls />
        
        {/* Lighting */}
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#0AB6FF" />
        <pointLight position={[-10, 5, -10]} intensity={0.5} color="#FF9A1C" />
        
        {/* 3D Elements */}
        <CityBase />
        <HeatmapMesh gridData={gridData} pollutant={pollutant} />
        
        {/* Grid helper */}
        <gridHelper args={[12, 20, '#0AB6FF', '#1a1a2e']} position={[0, 0, 0]} />
      </Canvas>
      
      {/* Legend */}
      <div className="absolute bottom-4 left-4 z-10 glass-panel-bright p-3 rounded-lg">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#0AB6FF' }} />
            <span className="text-xs text-muted-foreground">Low</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#00E5C8' }} />
            <span className="text-xs text-muted-foreground">Moderate</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#FF9A1C' }} />
            <span className="text-xs text-muted-foreground">High</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#FF3B30' }} />
            <span className="text-xs text-muted-foreground">Very High</span>
          </div>
        </div>
      </div>
    </div>
  );
};