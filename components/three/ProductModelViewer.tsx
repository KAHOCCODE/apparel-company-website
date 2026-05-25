"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { Group } from "three";

function ShirtModel() {
  const groupRef = useRef<Group>(null);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.01;
    }
  });

  return (
    <group ref={groupRef} scale={1.25} position={[0, -0.15, 0]}>
      {/* Thân áo */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.45, 1.85, 0.24]} />
        <meshStandardMaterial color="#e8e0d0" roughness={0.45} metalness={0.05} />
      </mesh>

      {/* Tay trái */}
      <mesh position={[-1.02, 0.38, 0]} rotation={[0, 0, -0.45]}>
        <boxGeometry args={[0.52, 1.02, 0.22]} />
        <meshStandardMaterial color="#d8cfbd" roughness={0.5} />
      </mesh>

      {/* Tay phải */}
      <mesh position={[1.02, 0.38, 0]} rotation={[0, 0, 0.45]}>
        <boxGeometry args={[0.52, 1.02, 0.22]} />
        <meshStandardMaterial color="#d8cfbd" roughness={0.5} />
      </mesh>

      {/* Cổ áo */}
      <mesh position={[0, 1.02, 0.15]}>
        <torusGeometry args={[0.32, 0.045, 24, 80]} />
        <meshStandardMaterial color="#111111" roughness={0.45} />
      </mesh>

      {/* Logo giả */}
      <mesh position={[0.35, 0.25, 0.15]}>
        <boxGeometry args={[0.3, 0.18, 0.035]} />
        <meshStandardMaterial color="#111111" roughness={0.4} />
      </mesh>

      {/* Đường may */}
      <mesh position={[0, -0.1, 0.16]}>
        <boxGeometry args={[0.025, 1.3, 0.025]} />
        <meshStandardMaterial color="#8f8574" roughness={0.4} />
      </mesh>
    </group>
  );
}

export function ProductModelViewer() {
  return (
    <div className="h-full min-h-[360px] w-full overflow-hidden rounded-[2rem] bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-800">
      <Canvas
        camera={{ position: [0, 0.25, 4.5], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={1.2} />
        <directionalLight position={[3, 5, 4]} intensity={2.5} />
        <pointLight position={[-3, 2, 3]} intensity={1.4} />

        <ShirtModel />
      </Canvas>
    </div>
  );
}