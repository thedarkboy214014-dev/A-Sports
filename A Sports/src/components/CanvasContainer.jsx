import React, { useRef, useEffect, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera, ContactShadows, Float } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// ─────────────────────────────────────────────
// Procedural Basketball Color + Seam Texture
// ─────────────────────────────────────────────
function useBasketballTexture() {
  return useMemo(() => {
    const S = 2048;
    const canvas = document.createElement('canvas');
    canvas.width = S;
    canvas.height = S;
    const ctx = canvas.getContext('2d');

    // 1. Base orange gradient
    const grad = ctx.createLinearGradient(0, 0, S, S);
    grad.addColorStop(0,    '#F47020');
    grad.addColorStop(0.35, '#E86010');
    grad.addColorStop(0.7,  '#D55000');
    grad.addColorStop(1,    '#BF4500');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, S, S);

    // 2. Pebbled leather — dark micro-dots
    for (let i = 0; i < 22000; i++) {
      const x = Math.random() * S;
      const y = Math.random() * S;
      const r = Math.random() * 2.2 + 0.3;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0,0,0,${(Math.random() * 0.14 + 0.04).toFixed(3)})`;
      ctx.fill();
    }

    // 3. Highlight specks
    for (let i = 0; i < 4000; i++) {
      const x = Math.random() * S;
      const y = Math.random() * S;
      const r = Math.random() * 1.5;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,185,80,${(Math.random() * 0.08).toFixed(3)})`;
      ctx.fill();
    }

    // 4. Seam lines — the signature basketball curves
    ctx.strokeStyle = '#200d00';
    ctx.lineWidth   = Math.round(S * 0.0125); // ≈ 26 px
    ctx.lineCap     = 'round';
    ctx.lineJoin    = 'round';

    // Equatorial S-curve — upper bulge
    ctx.beginPath();
    ctx.moveTo(0, S * 0.5);
    ctx.bezierCurveTo(S * 0.13, S * 0.50, S * 0.23, S * 0.28, S * 0.50, S * 0.28);
    ctx.bezierCurveTo(S * 0.77, S * 0.28, S * 0.87, S * 0.50, S,         S * 0.5);
    ctx.stroke();

    // Equatorial S-curve — lower bulge
    ctx.beginPath();
    ctx.moveTo(0, S * 0.5);
    ctx.bezierCurveTo(S * 0.13, S * 0.50, S * 0.23, S * 0.72, S * 0.50, S * 0.72);
    ctx.bezierCurveTo(S * 0.77, S * 0.72, S * 0.87, S * 0.50, S,         S * 0.5);
    ctx.stroke();

    // Left longitudinal seam — pole-to-pole, dips inward at equator
    ctx.beginPath();
    ctx.moveTo(S * 0.25, 0);
    ctx.bezierCurveTo(S * 0.25, S * 0.20, S * 0.17, S * 0.38, S * 0.17, S * 0.50);
    ctx.bezierCurveTo(S * 0.17, S * 0.62, S * 0.25, S * 0.80, S * 0.25, S);
    ctx.stroke();

    // Right longitudinal seam — mirror
    ctx.beginPath();
    ctx.moveTo(S * 0.75, 0);
    ctx.bezierCurveTo(S * 0.75, S * 0.20, S * 0.83, S * 0.38, S * 0.83, S * 0.50);
    ctx.bezierCurveTo(S * 0.83, S * 0.62, S * 0.75, S * 0.80, S * 0.75, S);
    ctx.stroke();

    // 5. Thin inner seam border (lighter edge highlight)
    ctx.strokeStyle = 'rgba(50,20,0,0.35)';
    ctx.lineWidth   = Math.round(S * 0.006);

    const drawBorderOf = (fn) => { ctx.beginPath(); fn(); ctx.stroke(); };

    drawBorderOf(() => {
      ctx.moveTo(0, S * 0.5);
      ctx.bezierCurveTo(S * 0.13, S * 0.50, S * 0.23, S * 0.28, S * 0.50, S * 0.28);
      ctx.bezierCurveTo(S * 0.77, S * 0.28, S * 0.87, S * 0.50, S, S * 0.5);
    });
    drawBorderOf(() => {
      ctx.moveTo(0, S * 0.5);
      ctx.bezierCurveTo(S * 0.13, S * 0.50, S * 0.23, S * 0.72, S * 0.50, S * 0.72);
      ctx.bezierCurveTo(S * 0.77, S * 0.72, S * 0.87, S * 0.50, S, S * 0.5);
    });

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }, []);
}

// ─────────────────────────────────────────────
// Bump Map — pebbled leather surface detail
// ─────────────────────────────────────────────
function useBumpMap() {
  return useMemo(() => {
    const S = 512;
    const canvas = document.createElement('canvas');
    canvas.width = S;
    canvas.height = S;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#505050';
    ctx.fillRect(0, 0, S, S);
    for (let i = 0; i < 9000; i++) {
      const x = Math.random() * S;
      const y = Math.random() * S;
      const r = Math.random() * 2.5 + 0.4;
      const v = Math.floor(Math.random() * 90 + 95);
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fill();
    }
    return new THREE.CanvasTexture(canvas);
  }, []);
}

// ─────────────────────────────────────────────
// Basketball Mesh — rotation + mouse tilt
// ─────────────────────────────────────────────
const Basketball = ({ mousePosition }) => {
  const meshRef    = useRef();
  const texture    = useBasketballTexture();
  const bumpMap    = useBumpMap();
  const autoRotY   = useRef(0);
  const smoothX    = useRef(0);
  const smoothYOff = useRef(0);

  useFrame((_, delta) => {
    if (!meshRef.current) return;

    // Continuous subtle auto-rotation
    autoRotY.current += delta * 0.18;

    // Smooth lerp toward mouse position
    smoothX.current    = THREE.MathUtils.lerp(smoothX.current,    mousePosition.y * 0.55, 0.045);
    smoothYOff.current = THREE.MathUtils.lerp(smoothYOff.current, mousePosition.x * 0.45, 0.045);

    meshRef.current.rotation.x = smoothX.current;
    meshRef.current.rotation.y = autoRotY.current + smoothYOff.current;
  });

  return (
    <mesh ref={meshRef} castShadow={false}>
      <sphereGeometry args={[2.6, 96, 96]} />
      <meshStandardMaterial
        map={texture}
        bumpMap={bumpMap}
        bumpScale={0.07}
        roughness={0.80}
        metalness={0.02}
        envMapIntensity={0.4}
      />
    </mesh>
  );
};

// ─────────────────────────────────────────────
// Scene Container — mouse tracking + GSAP scroll
// ─────────────────────────────────────────────
const CanvasContainer = () => {
  const containerRef = useRef();
  const groupRef     = useRef();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMouseMove = (e) => {
      setMousePosition({
        x:  (e.clientX / window.innerWidth)  * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      });
    };
    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  useEffect(() => {
    if (groupRef.current) {
      gsap.to(groupRef.current.position, {
        x: -4, y: -1, z: 2,
        scrollTrigger: {
          trigger: '#product-details',
          start:   'top bottom',
          end:     'top center',
          scrub:   1,
        },
      });
    }
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full">
      <Canvas
        shadows={false}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={50} />

        {/* ── Lighting ── */}
        {/* Soft fill */}
        <ambientLight intensity={0.75} />
        {/* Main key light — warm white from upper-right */}
        <directionalLight position={[6, 8, 5]}  intensity={2.2} color="#fff5e6" />
        {/* Rim light — cool blue from behind */}
        <directionalLight position={[-5, -3, -4]} intensity={0.5} color="#aaddff" />
        {/* Orange bounce — simulates court reflection */}
        <pointLight position={[0, -4, 3]} intensity={0.7} color="#ff8800" />
        {/* Front fill */}
        <pointLight position={[2, 2, 7]}  intensity={0.6} color="#ffffff" />

        <group ref={groupRef} position={[2, 0, 0]}>
          <Float speed={0.9} floatIntensity={0.35} rotationIntensity={0}>
            <Basketball mousePosition={mousePosition} />
          </Float>
          <ContactShadows
            position={[0, -3.8, 0]}
            opacity={0.25}
            scale={12}
            blur={3.5}
            far={5}
            color="#331100"
          />
        </group>
      </Canvas>
    </div>
  );
};

export default CanvasContainer;

