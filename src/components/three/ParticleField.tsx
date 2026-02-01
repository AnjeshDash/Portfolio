import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ParticlesProps {
  count?: number;
  mousePosition: React.MutableRefObject<{ x: number; y: number }>;
}

function Particles({ count = 200, mousePosition }: ParticlesProps) {
  const mesh = useRef<THREE.Points>(null);
  const linesMesh = useRef<THREE.LineSegments>(null);

  const [positions, velocities] = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
      
      velocities[i * 3] = (Math.random() - 0.5) * 0.01;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.01;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.005;
    }
    
    return [positions, velocities];
  }, [count]);

  const linePositions = useMemo(() => {
    return new Float32Array(count * count * 6);
  }, [count]);

  const lineColors = useMemo(() => {
    return new Float32Array(count * count * 6);
  }, [count]);

  // Create geometries
  const pointsGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [positions]);

  const linesGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(lineColors, 3));
    return geo;
  }, [linePositions, lineColors]);

  useFrame((state) => {
    if (!mesh.current) return;
    
    const positionArray = mesh.current.geometry.attributes.position.array as Float32Array;
    
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      
      positionArray[i3] += velocities[i3];
      positionArray[i3 + 1] += velocities[i3 + 1];
      positionArray[i3 + 2] += velocities[i3 + 2];
      
      // Mouse interaction
      const dx = positionArray[i3] - mousePosition.current.x * 10;
      const dy = positionArray[i3 + 1] - mousePosition.current.y * 10;
      const dist = Math.sqrt(dx * dx + dy * dy);
      
      if (dist < 3) {
        positionArray[i3] += dx * 0.02;
        positionArray[i3 + 1] += dy * 0.02;
      }
      
      // Boundary check
      if (Math.abs(positionArray[i3]) > 10) velocities[i3] *= -1;
      if (Math.abs(positionArray[i3 + 1]) > 10) velocities[i3 + 1] *= -1;
      if (Math.abs(positionArray[i3 + 2]) > 5) velocities[i3 + 2] *= -1;
    }
    
    mesh.current.geometry.attributes.position.needsUpdate = true;
    mesh.current.rotation.y = state.clock.elapsedTime * 0.02;

    // Update connection lines
    if (linesMesh.current) {
      let lineIndex = 0;
      const linePos = linesMesh.current.geometry.attributes.position.array as Float32Array;
      const lineCol = linesMesh.current.geometry.attributes.color.array as Float32Array;
      
      for (let i = 0; i < count; i++) {
        for (let j = i + 1; j < count; j++) {
          const dx = positionArray[i * 3] - positionArray[j * 3];
          const dy = positionArray[i * 3 + 1] - positionArray[j * 3 + 1];
          const dz = positionArray[i * 3 + 2] - positionArray[j * 3 + 2];
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
          
          if (dist < 2 && lineIndex < count * 10) {
            linePos[lineIndex * 6] = positionArray[i * 3];
            linePos[lineIndex * 6 + 1] = positionArray[i * 3 + 1];
            linePos[lineIndex * 6 + 2] = positionArray[i * 3 + 2];
            linePos[lineIndex * 6 + 3] = positionArray[j * 3];
            linePos[lineIndex * 6 + 4] = positionArray[j * 3 + 1];
            linePos[lineIndex * 6 + 5] = positionArray[j * 3 + 2];
            
            const alpha = 1 - dist / 2;
            lineCol[lineIndex * 6] = 0.3 * alpha;
            lineCol[lineIndex * 6 + 1] = 0.6 * alpha;
            lineCol[lineIndex * 6 + 2] = 1 * alpha;
            lineCol[lineIndex * 6 + 3] = 0.3 * alpha;
            lineCol[lineIndex * 6 + 4] = 0.6 * alpha;
            lineCol[lineIndex * 6 + 5] = 1 * alpha;
            
            lineIndex++;
          }
        }
      }
      
      // Hide unused lines
      for (let i = lineIndex; i < count * 10; i++) {
        linePos[i * 6 + 2] = 1000;
        linePos[i * 6 + 5] = 1000;
      }
      
      linesMesh.current.geometry.attributes.position.needsUpdate = true;
      linesMesh.current.geometry.attributes.color.needsUpdate = true;
    }
  });

  return (
    <>
      <points ref={mesh} geometry={pointsGeometry}>
        <pointsMaterial
          size={0.08}
          color="#3b82f6"
          transparent
          opacity={0.8}
          sizeAttenuation
        />
      </points>
      <lineSegments ref={linesMesh} geometry={linesGeometry}>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={0.3}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
    </>
  );
}

interface ParticleFieldProps {
  className?: string;
}

export default function ParticleField({ className = '' }: ParticleFieldProps) {
  const mousePosition = useRef({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    mousePosition.current = {
      x: (e.clientX / window.innerWidth) * 2 - 1,
      y: -(e.clientY / window.innerHeight) * 2 + 1
    };
  };

  return (
    <div 
      className={`absolute inset-0 ${className}`}
      onMouseMove={handleMouseMove}
    >
      <Canvas
        camera={{ position: [0, 0, 8], fov: 75 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <Particles count={150} mousePosition={mousePosition} />
      </Canvas>
    </div>
  );
}
