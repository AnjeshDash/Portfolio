import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function Cube({ position, rotationSpeed, color }: { position: [number, number, number]; rotationSpeed: number; color: string }) {
  const mesh = useRef<THREE.Mesh>(null);
  const edges = useRef<THREE.LineSegments>(null);

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.x += rotationSpeed * 0.01;
      mesh.current.rotation.y += rotationSpeed * 0.015;
      mesh.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5 + position[0]) * 0.3;
    }
    if (edges.current) {
      edges.current.rotation.x = mesh.current?.rotation.x || 0;
      edges.current.rotation.y = mesh.current?.rotation.y || 0;
      edges.current.position.y = mesh.current?.position.y || position[1];
    }
  });

  const geometry = useMemo(() => new THREE.BoxGeometry(1, 1, 1), []);
  const edgesGeometry = useMemo(() => new THREE.EdgesGeometry(geometry), [geometry]);

  return (
    <group position={position}>
      <mesh ref={mesh} geometry={geometry}>
        <meshBasicMaterial 
          color={color} 
          transparent 
          opacity={0.1}
          side={THREE.DoubleSide}
        />
      </mesh>
      <lineSegments ref={edges} geometry={edgesGeometry}>
        <lineBasicMaterial color={color} transparent opacity={0.6} />
      </lineSegments>
    </group>
  );
}

function Scene() {
  const cubes = useMemo(() => [
    { position: [-4, 1, -2] as [number, number, number], rotationSpeed: 0.8, color: '#3b82f6' },
    { position: [4, -1, -3] as [number, number, number], rotationSpeed: 0.6, color: '#06b6d4' },
    { position: [-3, -2, -1] as [number, number, number], rotationSpeed: 1.0, color: '#10b981' },
    { position: [3.5, 2, -2.5] as [number, number, number], rotationSpeed: 0.7, color: '#8b5cf6' },
    { position: [0, 3, -4] as [number, number, number], rotationSpeed: 0.5, color: '#f59e0b' },
  ], []);

  return (
    <>
      <ambientLight intensity={0.3} />
      {cubes.map((cube, index) => (
        <Cube key={index} {...cube} />
      ))}
    </>
  );
}

interface FloatingCubeProps {
  className?: string;
}

export default function FloatingCube({ className = '' }: FloatingCubeProps) {
  return (
    <div className={`absolute inset-0 ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 6], fov: 75 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
