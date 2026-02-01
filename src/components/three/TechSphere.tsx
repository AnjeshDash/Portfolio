import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface TechSphereProps {
  className?: string;
}

function Sphere() {
  const group = useRef<THREE.Group>(null);
  const innerSphere = useRef<THREE.Mesh>(null);
  const outerSphere = useRef<THREE.Mesh>(null);

  const techIcons = useMemo(() => [
    'Java', 'Spring', 'Kafka', 'Docker', 'PostgreSQL', 'gRPC', 'JWT', 'Keycloak'
  ], []);

  const orbitPoints = useMemo(() => {
    const points: THREE.Vector3[] = [];
    const count = 60;
    for (let i = 0; i < count; i++) {
      const theta = (i / count) * Math.PI * 2;
      const phi = Math.acos((2 * i) / count - 1);
      const x = 2.5 * Math.sin(phi) * Math.cos(theta);
      const y = 2.5 * Math.sin(phi) * Math.sin(theta);
      const z = 2.5 * Math.cos(phi);
      points.push(new THREE.Vector3(x, y, z));
    }
    return points;
  }, []);

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.elapsedTime * 0.1;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.05) * 0.1;
    }
    if (innerSphere.current) {
      innerSphere.current.rotation.y = -state.clock.elapsedTime * 0.2;
    }
    if (outerSphere.current) {
      outerSphere.current.rotation.y = state.clock.elapsedTime * 0.15;
      outerSphere.current.rotation.z = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <group ref={group}>
      {/* Inner sphere */}
      <mesh ref={innerSphere}>
        <icosahedronGeometry args={[1.2, 2]} />
        <meshBasicMaterial 
          color="#3b82f6" 
          wireframe 
          transparent 
          opacity={0.3}
        />
      </mesh>

      {/* Outer sphere */}
      <mesh ref={outerSphere}>
        <icosahedronGeometry args={[2, 1]} />
        <meshBasicMaterial 
          color="#06b6d4" 
          wireframe 
          transparent 
          opacity={0.2}
        />
      </mesh>

      {/* Orbit particles */}
      {orbitPoints.map((point, i) => (
        <mesh key={i} position={point}>
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshBasicMaterial 
            color={i % 3 === 0 ? '#3b82f6' : i % 3 === 1 ? '#06b6d4' : '#10b981'}
            transparent
            opacity={0.8}
          />
        </mesh>
      ))}

      {/* Tech labels as floating points */}
      {techIcons.map((_, i) => {
        const angle = (i / techIcons.length) * Math.PI * 2;
        const radius = 3;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const y = Math.sin(angle * 2) * 0.5;
        
        return (
          <mesh key={i} position={[x, y, z]}>
            <octahedronGeometry args={[0.15, 0]} />
            <meshBasicMaterial 
              color="#f59e0b"
              transparent
              opacity={0.9}
            />
          </mesh>
        );
      })}
    </group>
  );
}

export default function TechSphere({ className = '' }: TechSphereProps) {
  return (
    <div className={`${className}`}>
      <Canvas
        camera={{ position: [0, 0, 7], fov: 60 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <Sphere />
      </Canvas>
    </div>
  );
}
