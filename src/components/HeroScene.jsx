// src/components/HeroScene.jsx
// مشهد 3D (Three.js) — يُحمَّل بشكل كسول من Hero.jsx
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles } from "@react-three/drei";

const ACCENT = "#22d3ee";
const PRIMARY = "#6366f1";

function Core() {
  const group = useRef();
  const ringA = useRef();
  const ringB = useRef();
  const wire = useRef();

  useFrame((state, delta) => {
    // تتبّع الماوس بسلاسة
    const { x, y } = state.pointer;
    group.current.rotation.y += (x * 0.7 - group.current.rotation.y) * 0.05;
    group.current.rotation.x += (-y * 0.5 - group.current.rotation.x) * 0.05;

    ringA.current.rotation.z += delta * 0.35;
    ringB.current.rotation.z -= delta * 0.25;
    wire.current.rotation.y += delta * 0.15;
    wire.current.rotation.x += delta * 0.08;
  });

  return (
    <group ref={group}>
      <Float speed={1.6} rotationIntensity={0.4} floatIntensity={0.8}>
        {/* النواة المشوّهة */}
        <mesh>
          <icosahedronGeometry args={[1.25, 24]} />
          <MeshDistortMaterial
            color={PRIMARY}
            emissive="#1e1b4b"
            emissiveIntensity={0.6}
            roughness={0.15}
            metalness={0.55}
            distort={0.42}
            speed={2}
          />
        </mesh>

        {/* شبكة سلكية خارجية */}
        <mesh ref={wire} scale={1.28}>
          <icosahedronGeometry args={[1.25, 1]} />
          <meshBasicMaterial color={ACCENT} wireframe transparent opacity={0.28} />
        </mesh>
      </Float>

      {/* حلقات مدارية */}
      <mesh ref={ringA} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[2.1, 0.012, 16, 160]} />
        <meshBasicMaterial color={ACCENT} transparent opacity={0.7} />
      </mesh>
      <mesh ref={ringB} rotation={[Math.PI / 3, Math.PI / 5, 0]}>
        <torusGeometry args={[2.5, 0.008, 16, 160]} />
        <meshBasicMaterial color="#a78bfa" transparent opacity={0.45} />
      </mesh>

      {/* أقمار صغيرة */}
      <Float speed={3} floatIntensity={1.2}>
        <mesh position={[2.1, 0.6, 0]}>
          <sphereGeometry args={[0.09, 24, 24]} />
          <meshBasicMaterial color={ACCENT} />
        </mesh>
      </Float>
      <Float speed={2.4} floatIntensity={1.4}>
        <mesh position={[-2.3, -0.8, 0.4]}>
          <sphereGeometry args={[0.07, 24, 24]} />
          <meshBasicMaterial color="#c4b5fd" />
        </mesh>
      </Float>
    </group>
  );
}

export default function HeroScene({ eventSource }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      eventSource={eventSource || undefined}
      eventPrefix="client"
      style={{ pointerEvents: "none" }}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 5, 5]} intensity={1.6} color="#ffffff" />
      <pointLight position={[-4, -2, 3]} intensity={30} color={ACCENT} />
      <pointLight position={[3, -3, -2]} intensity={25} color="#8b5cf6" />

      <Core />
      <Sparkles
        count={70}
        scale={[8, 7, 4]}
        size={2.4}
        speed={0.35}
        opacity={0.8}
        color={ACCENT}
      />
    </Canvas>
  );
}
