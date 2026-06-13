"use client";
import { useRef, useMemo, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export default function MouseParticles({ count = 400 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);
  const mousePosition = useRef({ x: 0, y: 0 });
  const mouseInfluenceRadius = 1.0;
  const canvasBounds = useRef<DOMRect | null>(null);

  // Get canvas bounds for accurate mapping
  const { gl } = useThree();

  useEffect(() => {
    canvasBounds.current = gl.domElement.getBoundingClientRect();
  }, [gl]);

  // High-quality circular texture
  const circleTexture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext("2d")!;

    const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, "rgba(255,255,255,1)");
    gradient.addColorStop(0.3, "rgba(255,255,255,0.9)");
    gradient.addColorStop(0.6, "rgba(255,255,255,0.5)");
    gradient.addColorStop(1, "rgba(255,255,255,0)");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 64, 64);

    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    return texture;
  }, []);

  // Mouse tracker — canvas bounds ke relative
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!canvasBounds.current) return;

      const rect = canvasBounds.current;
      // Mouse position relative to canvas (0 to 1)
      const relativeX = (e.clientX - rect.left) / rect.width;
      const relativeY = (e.clientY - rect.top) / rect.height;

      // Convert to 3D space (-1 to 1)
      mousePosition.current.x = relativeX * 2 - 1;
      mousePosition.current.y = -(relativeY * 2 - 1);
    };

    const handleResize = () => {
      canvasBounds.current = gl.domElement.getBoundingClientRect();
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
    };
  }, [gl]);

  // Generate PERFECT SQUARE GRID
  const [positions, colors, originalPositions] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const orig = new Float32Array(count * 3);

    const gridCols = Math.ceil(Math.sqrt(count * 2));
    const gridRows = Math.ceil(count / gridCols);

    const totalWidth = gridCols * 0.42;
    const totalHeight = gridRows * 0.42;
    const startX = -totalWidth / 2;
    const startY = -totalHeight / 2;
    const spacing = 0.42;

    for (let i = 0; i < count; i++) {
      const colIndex = i % gridCols;
      const rowIndex = Math.floor(i / gridCols);

      const x = startX + colIndex * spacing;
      const y = startY + rowIndex * spacing;
      const z = (Math.random() - 0.5) * 0.5;

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      orig[i * 3] = x;
      orig[i * 3 + 1] = y;
      orig[i * 3 + 2] = z;

      col[i * 3] = 0.45 + Math.random() * 0.35;
      col[i * 3 + 1] = 0.15 + Math.random() * 0.25;
      col[i * 3 + 2] = 0.65 + Math.random() * 0.35;
    }

    return [pos, col, orig];
  }, [count]);

  useFrame((_state, _delta) => {
    if (!pointsRef.current) return;

    const posArray = pointsRef.current.geometry.attributes.position
      .array as Float32Array;

    // Map mouse to 3D world coordinates (same range as grid)
    const mouseX = mousePosition.current.x * 5;
    const mouseY = mousePosition.current.y * 3;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const px = posArray[i3];
      const py = posArray[i3 + 1];
      const ox = originalPositions[i3];
      const oy = originalPositions[i3 + 1];
      const oz = originalPositions[i3 + 2];

      const dx = px - mouseX;
      const dy = py - mouseY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < mouseInfluenceRadius) {
        const force = (mouseInfluenceRadius - dist) / mouseInfluenceRadius;
        const angle = Math.atan2(dy, dx);
        posArray[i3] += Math.cos(angle) * force * 0.15;
        posArray[i3 + 1] += Math.sin(angle) * force * 0.15;
      } else {
        posArray[i3] += (ox - px) * 0.5;
        posArray[i3 + 1] += (oy - py) * 0.5;
        posArray[i3 + 2] += (oz - posArray[i3 + 2]) * 0.5;
      }
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={circleTexture}
        size={0.15}
        vertexColors
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        transparent
        opacity={0.9}
      />
    </points>
  );
}