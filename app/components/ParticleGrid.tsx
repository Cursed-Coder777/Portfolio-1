"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import CanvasLoader from "./Loader";
import MouseParticles from "./canvas/MouseParticles";

export default function ParticleGrid() {
  return (
    <section className="w-screen h-[250px] relative overflow-hidden">
      <Canvas
        frameloop="always"
        camera={{ position: [0, 0, 5], fov: 50 }}
        gl={{ 
          preserveDrawingBuffer: true, 
          antialias: true,
          alpha: true 
        }}
        dpr={[1, 2]}
        style={{ width: "100%", height: "100%" }}
      >
        <Suspense fallback={<CanvasLoader />}>
          <MouseParticles count={6000} />
        </Suspense>
      </Canvas>
    </section>
  );
}