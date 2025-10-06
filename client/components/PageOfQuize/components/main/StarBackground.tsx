/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";


const createRandomPointsInSphere = (count: number, radius: number) => {
  const points = [];
  for (let i = 0; i < count; i++) {
    const x = (Math.random() - 0.5) * 2 * radius;
    const y = (Math.random() - 0.5) * 2 * radius;
    const z = (Math.random() - 0.5) * 2 * radius;
    if (Math.sqrt(x * x + y * y + z * z) <= radius) {
      points.push(x, y, z);
    }
  }
  return new Float32Array(points);
};

const StarBackground = (props: any) => {
  const ref: any = useRef();
  const sphere = createRandomPointsInSphere(5000, 1.2);

  useFrame((state: any, delta: any) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled {...props}>
        <PointMaterial
          transparent
          color="#ffffff"
          size={0.002}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
};

const StarsCanvas = () => (
  <div className="w-full h-auto fixed inset-0 z-[20]">
    <Canvas camera={{ position: [0, 0, 1] }}>
      <Suspense fallback={null}>
        <StarBackground />
      </Suspense>
    </Canvas>
  </div>
);

export default StarsCanvas;
