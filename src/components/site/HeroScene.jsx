import { Canvas, useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const Core = () => {
  const inner = useRef();
  const shell = useRef();
  useFrame((_, d) => {
    inner.current.rotation.y += d * 0.25;
    inner.current.rotation.x += d * 0.1;
    shell.current.rotation.y -= d * 0.12;
  });
  return (
    <group>
      <mesh ref={inner}>
        <icosahedronGeometry args={[1.05, 1]} />
        <meshPhysicalMaterial color="#0e1426" metalness={0.95} roughness={0.22} clearcoat={1} emissive="#1d2a8a" emissiveIntensity={0.12} flatShading />
      </mesh>
      <mesh ref={shell}>
        <icosahedronGeometry args={[1.55, 1]} />
        <meshBasicMaterial color="#7c9bff" wireframe transparent opacity={0.22} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshBasicMaterial color="#9fb7ff" />
      </mesh>
    </group>
  );
};

const Ring = ({ r, tilt, speed, color }) => {
  const ref = useRef();
  useFrame((_, d) => { ref.current.rotation.z += d * speed; });
  return (
    <group rotation={tilt}>
      <mesh ref={ref}>
        <torusGeometry args={[r, 0.008, 8, 160]} />
        <meshBasicMaterial color={color} transparent opacity={0.55} />
      </mesh>
    </group>
  );
};

const Servers = ({ count = 7 }) => {
  const ref = useRef();
  const items = useMemo(() => Array.from({ length: count }, (_, i) => {
    const a = (i / count) * Math.PI * 2;
    return { a, r: 3 + (i % 2) * 0.5, y: Math.sin(i * 1.7) * 0.9 };
  }), [count]);
  useFrame((_, d) => { ref.current.rotation.y += d * 0.08; });
  return (
    <group ref={ref}>
      {items.map((s, i) => (
        <Float key={i} speed={1.4} rotationIntensity={0.4} floatIntensity={0.6}>
          <group position={[Math.cos(s.a) * s.r, s.y, Math.sin(s.a) * s.r]} rotation={[0, -s.a, 0]}>
            <RoundedBox args={[0.55, 0.32, 0.4]} radius={0.05} smoothness={3}>
              <meshPhysicalMaterial color="#141a2a" metalness={0.85} roughness={0.25} clearcoat={0.6} />
            </RoundedBox>
            {[-0.08, 0.06].map((yy, k) => (
              <mesh key={k} position={[0.18, yy, 0.205]}>
                <boxGeometry args={[0.06, 0.025, 0.01]} />
                <meshBasicMaterial color={i % 3 === 0 ? "#22d3ee" : "#7c9bff"} />
              </mesh>
            ))}
          </group>
        </Float>
      ))}
    </group>
  );
};

const Network = () => {
  const { points, lines } = useMemo(() => {
    const pts = [];
    for (let i = 0; i < 160; i++) {
      const v = new THREE.Vector3().randomDirection().multiplyScalar(4.5 + Math.random() * 3.5);
      pts.push(v);
    }
    const seg = [];
    pts.forEach((p, i) => pts.slice(i + 1).forEach((q) => { if (p.distanceTo(q) < 1.5) seg.push(p.x, p.y, p.z, q.x, q.y, q.z); }));
    return {
      points: new Float32Array(pts.flatMap((p) => [p.x, p.y, p.z])),
      lines: new Float32Array(seg),
    };
  }, []);
  const ref = useRef();
  useFrame((_, d) => { ref.current.rotation.y += d * 0.02; });
  return (
    <group ref={ref}>
      <points>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[points, 3]} /></bufferGeometry>
        <pointsMaterial size={0.035} color="#b4c6ff" transparent opacity={0.85} />
      </points>
      <lineSegments>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[lines, 3]} /></bufferGeometry>
        <lineBasicMaterial color="#5b6cff" transparent opacity={0.18} />
      </lineSegments>
    </group>
  );
};

const Rig = ({ children }) => {
  const ref = useRef();
  useFrame((state) => {
    const s = Math.min(window.scrollY / window.innerHeight, 1.2);
    ref.current.rotation.y = THREE.MathUtils.lerp(ref.current.rotation.y, state.pointer.x * 0.35 + s * 0.8, 0.05);
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, -state.pointer.y * 0.2 + s * 0.3, 0.05);
    ref.current.position.y = THREE.MathUtils.lerp(ref.current.position.y, s * 1.6, 0.08);
    const sc = 1 - s * 0.25;
    ref.current.scale.setScalar(THREE.MathUtils.lerp(ref.current.scale.x, sc, 0.08));
  });
  return <group ref={ref}>{children}</group>;
};

export default function HeroScene({ still = false, mobile = false }) {
  return (
    <Canvas
      dpr={[1, mobile ? 1.5 : 1.75]}
      camera={{ position: [0, 0, mobile ? 11 : 8.5], fov: 45 }}
      frameloop={still ? "demand" : "always"}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.25} />
      <pointLight position={[5, 4, 5]} intensity={60} color="#4f7dff" />
      <pointLight position={[-5, -3, 3]} intensity={50} color="#8b5cf6" />
      <directionalLight position={[0, 5, 5]} intensity={1.2} />
      <Rig>
        <Core />
        <Ring r={2.2} tilt={[Math.PI / 2.3, 0, 0]} speed={0.4} color="#7c9bff" />
        <Ring r={2.6} tilt={[Math.PI / 1.8, 0.5, 0]} speed={-0.3} color="#a78bfa" />
        <Ring r={3.9} tilt={[Math.PI / 2.6, -0.3, 0.2]} speed={0.15} color="#22d3ee" />
        <Servers count={mobile ? 5 : 8} />
        <Network />
      </Rig>
    </Canvas>
  );
}
