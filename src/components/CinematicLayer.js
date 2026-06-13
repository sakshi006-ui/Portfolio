'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

function Particles() {
  const pointsRef = useRef();
  const { mouse, viewport } = useThree();

  const count = 3000;
  
  // Generate random positions and phases for animation
  const [positions, phases, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const phs = new Float32Array(count);
    const cols = new Float32Array(count * 3);
    
    const colorA = new THREE.Color('#ff8c00'); // Warm orange
    const colorB = new THREE.Color('#ffdab9'); // Peach puff / white glowing
    
    for (let i = 0; i < count; i++) {
      // Distribute particles in a large volume
      pos[i * 3] = (Math.random() - 0.5) * 20;     // x
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20; // y
      pos[i * 3 + 2] = (Math.random() - 0.5) * 15; // z
      
      phs[i] = Math.random() * Math.PI * 2;
      
      // Interpolate colors
      const mixedColor = colorA.clone().lerp(colorB, Math.random());
      cols[i * 3] = mixedColor.r;
      cols[i * 3 + 1] = mixedColor.g;
      cols[i * 3 + 2] = mixedColor.b;
    }
    return [pos, phs, cols];
  }, []);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    
    // Slow floating motion using sine wave oscillation
    const time = state.clock.getElapsedTime();
    const positionsAttr = pointsRef.current.geometry.attributes.position;
    
    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      const phase = phases[i];
      // Subtle float up and drift
      positionsAttr.array[idx + 1] += Math.sin(time * 0.5 + phase) * 0.002;
      positionsAttr.array[idx] += Math.cos(time * 0.3 + phase) * 0.001;
    }
    positionsAttr.needsUpdate = true;
    
    // Mouse Parallax
    const targetX = (mouse.x * viewport.width) / 10;
    const targetY = (mouse.y * viewport.height) / 10;
    
    pointsRef.current.position.x += (targetX - pointsRef.current.position.x) * 0.02;
    pointsRef.current.position.y += (targetY - pointsRef.current.position.y) * 0.02;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute 
          attach="attributes-position" 
          count={count} 
          array={positions} 
          itemSize={3} 
        />
        <bufferAttribute 
          attach="attributes-color" 
          count={count} 
          array={colors} 
          itemSize={3} 
        />
      </bufferGeometry>
      <pointsMaterial 
        size={0.08}
        vertexColors
        transparent
        opacity={0.6}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        sizeAttenuation={true}
      />
    </points>
  );
}

export default function CinematicLayer() {
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 5, pointerEvents: 'none' }}>
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }} dpr={[1, 2]}>
        <Particles />
      </Canvas>
    </div>
  );
}
