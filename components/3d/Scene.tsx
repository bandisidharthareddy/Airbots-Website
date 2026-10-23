"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useRef, useMemo, useState, useEffect } from "react";
import * as THREE from "three";
import { Float } from "@react-three/drei";

/**
 * Authentic 3D Tomoe (Magatama) Blade Geometry
 * A classic curved comma: circular head with a curved tapering tail
 */
function useTomoeGeometry() {
  return useMemo(() => {
    const shape = new THREE.Shape();
    const r = 0.125; // Head radius
    
    // Circular head
    shape.moveTo(0, r);
    shape.absarc(0, 0, r, Math.PI / 2, -Math.PI / 2, true);
    
    // Swept curved tail
    shape.bezierCurveTo(-0.16, -r, -0.42, -0.04, -0.52, 0.35);
    shape.bezierCurveTo(-0.34, 0.22, -0.14, r * 1.35, 0, r);

    const extrudeSettings: THREE.ExtrudeGeometryOptions = {
      depth: 0.05,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.02,
      bevelThickness: 0.02,
    };

    const geom = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    geom.center();
    return geom;
  }, []);
}

/**
 * Dynamic 3D Chakra Embers Particle Cloud
 * Multi-temperature flame embers (Crimson, Chakra Orange, Gold)
 */
function ChakraEmbersField({ warpProgress = 0 }: { warpProgress: number }) {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 550;

  const [positions, originalPositions, speeds, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const orig = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    const col = new Float32Array(count * 3);

    const colorPalette = [
      new THREE.Color("#FF1E27"), // Sharingan Crimson
      new THREE.Color("#FF6B00"), // Chakra Flame
      new THREE.Color("#F59E0B"), // Incandescent Gold
      new THREE.Color("#DC2626"), // Deep Vermilion
    ];

    for (let i = 0; i < count; i++) {
      const radius = 1.4 + Math.random() * 3.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI * 0.85;

      const x = radius * Math.cos(theta) * Math.cos(phi);
      const y = radius * Math.sin(theta) * Math.cos(phi);
      const z = radius * Math.sin(phi) + (Math.random() - 0.5) * 1.0;

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      orig[i * 3] = x;
      orig[i * 3 + 1] = y;
      orig[i * 3 + 2] = z;

      spd[i] = 0.5 + Math.random() * 1.5;

      const c = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    return [pos, orig, spd, col];
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const posAttr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
    const array = posAttr.array as Float32Array;
    const time = state.clock.elapsedTime;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const speed = speeds[i];

      // Natural rising ember motion with turbulent sine drift
      let x = originalPositions[i3] + Math.sin(time * speed + i * 0.5) * 0.22;
      let y = originalPositions[i3 + 1] + ((time * speed * 0.4 + i * 0.1) % 6) - 3;
      let z = originalPositions[i3 + 2] + Math.cos(time * speed * 0.7 + i) * 0.15;

      if (warpProgress > 0.05) {
        const dist = Math.sqrt(x * x + y * y);
        const angle = Math.atan2(y, x) + (warpProgress * speed * 9.0);
        const collapseFactor = Math.max(0.06, 1 - warpProgress * 0.95);
        
        x = Math.cos(angle) * dist * collapseFactor;
        y = Math.sin(angle) * dist * collapseFactor;
        z = z * collapseFactor - (warpProgress * 1.8);
      }

      array[i3] = x;
      array[i3 + 1] = y;
      array[i3 + 2] = z;
    }

    posAttr.needsUpdate = true;
    pointsRef.current.rotation.z += 0.002 + warpProgress * 0.08;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.068}
        vertexColors
        transparent
        opacity={0.88}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}


/**
 * 3D Sharingan Ocular Core
 * Engineered with strict Z-plane ordering:
 * - Backplate & Chassis: Z <= -0.02
 * - Iris Disc: Z = 0.00
 * - Concentric Ripple Rings: Z = 0.02
 * - Pupil & Three Tomoe: Z = 0.04 to 0.06
 * - Outer Gimbal & HUD: Z = -0.05 to 0.10, Radius > 2.0
 */
function OcularSensorCore({ 
  mouse, 
  warpProgress = 0 
}: { 
  mouse: React.MutableRefObject<{ x: number; y: number }>;
  warpProgress?: number;
}) {
  const turretGroupRef = useRef<THREE.Group>(null);
  const irisSpinRef = useRef<THREE.Group>(null);
  const gyroRingRef = useRef<THREE.Group>(null);
  const chakraGlowRef = useRef<THREE.PointLight>(null);
  const tomoeGeometry = useTomoeGeometry();

  const baseSpeed = useRef(0.016);
  const lastMousePos = useRef({ x: 0, y: 0 });

  useFrame((state) => {
    if (!turretGroupRef.current) return;

    // Mouse velocity detection
    const dx = mouse.current.x - lastMousePos.current.x;
    const dy = mouse.current.y - lastMousePos.current.y;
    const mouseVelocity = Math.sqrt(dx * dx + dy * dy);
    lastMousePos.current = { x: mouse.current.x, y: mouse.current.y };

    // Continuous spin with acceleration on mouse movement and scroll warp
    const warpBoost = warpProgress * warpProgress * 0.4;
    const targetSpeed = 0.016 + Math.min(mouseVelocity * 0.0003, 0.05) + warpBoost;
    baseSpeed.current += (targetSpeed - baseSpeed.current) * 0.1;

    // Yaw and pitch tracking cursor
    const winW = typeof window !== "undefined" ? window.innerWidth : 1920;
    const winH = typeof window !== "undefined" ? window.innerHeight : 1080;
    const targetRotX = (1 - warpProgress) * (mouse.current.y / winH - 0.5) * Math.PI * 0.22;
    const targetRotY = (1 - warpProgress) * (mouse.current.x / winW - 0.5) * Math.PI * 0.28;
    
    turretGroupRef.current.rotation.x += (targetRotX - turretGroupRef.current.rotation.x) * 0.08;
    turretGroupRef.current.rotation.y += (targetRotY - turretGroupRef.current.rotation.y) * 0.08;

    // Continuous Tomoe clockwise rotation
    if (irisSpinRef.current) {
      irisSpinRef.current.rotation.z -= baseSpeed.current;
    }

    // Outer Gimbal counter-precession
    if (gyroRingRef.current) {
      gyroRingRef.current.rotation.z += 0.004 * (1 + warpProgress * 4);
    }

    // Dynamic chakra pulse
    if (chakraGlowRef.current) {
      chakraGlowRef.current.intensity = 3.6 + Math.sin(state.clock.elapsedTime * 3.5) * 1.2 + warpProgress * 12;
    }
  });

  const rippleRadii = [0.46, 0.84, 1.22, 1.54];

  return (
    <Float speed={1.4} rotationIntensity={warpProgress > 0.1 ? 0 : 0.15} floatIntensity={warpProgress > 0.1 ? 0 : 0.2}>
      <group ref={turretGroupRef} scale={1.05}>
        
        {/* ========================================================= */}
        {/* 1. REAR CHASSIS BACKPLATE (Z <= -0.02)                    */}
        {/* Strictly behind the eye, completely flat to avoid clipping*/}
        {/* ========================================================= */}
        <mesh position={[0, 0, -0.06]}>
          <circleGeometry args={[1.86, 64]} />
          <meshStandardMaterial 
            color="#08070D" 
            metalness={0.92} 
            roughness={0.25} 
          />
        </mesh>

        {/* Outer Titanium Bezel Ring */}
        <mesh position={[0, 0, -0.01]}>
          <torusGeometry args={[1.80, 0.08, 16, 64]} />
          <meshStandardMaterial 
            color="#14131D" 
            metalness={0.92} 
            roughness={0.2} 
          />
        </mesh>

        {/* Inner Chakra Gold / Orange Bevel Ring */}
        <mesh position={[0, 0, 0.00]}>
          <torusGeometry args={[1.74, 0.03, 12, 64]} />
          <meshStandardMaterial 
            color="#FF6B00" 
            emissive="#FF4500"
            emissiveIntensity={0.8}
            metalness={0.5} 
            roughness={0.3} 
          />
        </mesh>

        {/* ========================================================= */}
        {/* 2. VIBRANT CHAKRA CRIMSON SHARINGAN IRIS DISC (Z = 0.01)  */}
        {/* ========================================================= */}
        <mesh position={[0, 0, 0.01]}>
          <circleGeometry args={[1.71, 64]} />
          <meshPhysicalMaterial
            color="#E10022" // Vibrant saturated Sharingan Crimson
            emissive="#8B000F"
            emissiveIntensity={0.5}
            metalness={0.12}
            roughness={0.04}
            clearcoat={1.0}
            clearcoatRoughness={0.02}
            reflectivity={0.9}
          />
        </mesh>

        {/* Outer Limbus Shadow Ring on Iris Edge */}
        <mesh position={[0, 0, 0.018]}>
          <ringGeometry args={[1.56, 1.71, 64]} />
          <meshBasicMaterial
            color="#180205"
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* ========================================================= */}
        {/* 3. CONCENTRIC RINNEGAN RIPPLE RINGS (Z = 0.025)           */}
        {/* ========================================================= */}
        {rippleRadii.map((radius, i) => (
          <mesh key={i} position={[0, 0, 0.025]}>
            <torusGeometry args={[radius, 0.022, 12, 64]} />
            <meshStandardMaterial
              color="#0A0408"
              metalness={0.75}
              roughness={0.06}
            />
          </mesh>
        ))}

        {/* ========================================================= */}
        {/* 4. ROTATING SHARINGAN IRIS (PUPIL + 3 TOMOE) (Z = 0.04)   */}
        {/* ========================================================= */}
        <group ref={irisSpinRef} position={[0, 0, 0.04]}>
          
          {/* Central Deep Obsidian Pupil Disk */}
          <mesh position={[0, 0, 0.01]}>
            <circleGeometry args={[0.27, 32]} />
            <meshBasicMaterial color="#020104" />
          </mesh>

          {/* Pupil Glowing Crimson Core Laser */}
          <mesh position={[0, 0, 0.02]}>
            <circleGeometry args={[0.08, 32]} />
            <meshBasicMaterial color="#FF0033" />
          </mesh>

          {/* Pupil Crimson Halo Ring */}
          <mesh position={[0, 0, 0.015]}>
            <torusGeometry args={[0.29, 0.016, 12, 32]} />
            <meshStandardMaterial 
              color="#FF1E44" 
              emissive="#FF1E44" 
              emissiveIntensity={1.2} 
            />
          </mesh>

          {/* Central Point Light Emitter */}
          <pointLight 
            ref={chakraGlowRef}
            position={[0, 0, 0.25]} 
            color="#FF1E44" 
            intensity={3.8} 
            distance={4.5} 
          />

          {/* THREE TOMOE (MAGATAMA) AT 120° INTERVALS */}
          {[0, (2 * Math.PI) / 3, (4 * Math.PI) / 3].map((angle, index) => {
            const distance = 0.84; // Positioned cleanly along the middle ripple ring
            const x = Math.cos(angle) * distance;
            const y = Math.sin(angle) * distance;

            return (
              <group 
                key={index} 
                position={[x, y, 0.02]} 
                rotation={[0, 0, angle + Math.PI / 2]}
              >
                {/* 3D Tomoe Blade */}
                <mesh geometry={tomoeGeometry}>
                  <meshPhysicalMaterial
                    color="#050308"
                    metalness={0.85}
                    roughness={0.04}
                    clearcoat={1.0}
                    clearcoatRoughness={0.02}
                  />
                </mesh>

                {/* Glowing Pip inside Tomoe Head */}
                <mesh position={[0, 0, 0.035]}>
                  <circleGeometry args={[0.028, 16]} />
                  <meshStandardMaterial 
                    color="#FF2E51" 
                    emissive="#FF1E44" 
                    emissiveIntensity={1.5} 
                  />
                </mesh>
              </group>
            );
          })}
        </group>

        {/* ========================================================= */}
        {/* 4.5 OPTICAL LIQUID CRYSTAL CORNEA LENS (HIGH-GLOSS GLASS) */}
        {/* ========================================================= */}
        <mesh position={[0, 0, 0.06]}>
          <circleGeometry args={[1.72, 64]} />
          <meshPhysicalMaterial
            transparent
            opacity={0.36}
            roughness={0.01}
            metalness={0.04}
            transmission={0.88}
            ior={1.52}
            reflectivity={0.95}
            clearcoat={1.0}
            clearcoatRoughness={0.01}
            color="#FFFFFF"
            depthWrite={false}
          />
        </mesh>

        {/* Diagonal Specular Curved Light Glint (Physical Glass Lens Reflection) */}
        <mesh position={[-0.48, 0.52, 0.075]} rotation={[0, 0, Math.PI / 4]}>
          <planeGeometry args={[1.25, 0.08]} />
          <meshBasicMaterial 
            color="#FFFFFF" 
            transparent 
            opacity={0.3} 
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
        <mesh position={[-0.56, 0.60, 0.075]} rotation={[0, 0, Math.PI / 4]}>
          <planeGeometry args={[0.75, 0.035]} />
          <meshBasicMaterial 
            color="#FFFFFF" 
            transparent 
            opacity={0.48} 
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>

        {/* ========================================================= */}
        {/* 5. OUTER GIMBAL SUSPENSION GYRO RING (RADIUS = 2.15)      */}
        {/* ========================================================= */}
        <group ref={gyroRingRef}>
          <mesh position={[0, 0, -0.03]}>
            <torusGeometry args={[2.14, 0.034, 12, 64]} />
            <meshStandardMaterial 
              color="#232130" 
              metalness={0.92} 
              roughness={0.2} 
            />
          </mesh>

          {/* 4 Cardinal Heavy Couplers */}
          {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((angle, i) => (
            <mesh 
              key={i} 
              position={[Math.cos(angle) * 2.14, Math.sin(angle) * 2.14, -0.03]}
              rotation={[0, 0, angle]}
            >
              <boxGeometry args={[0.15, 0.09, 0.12]} />
              <meshStandardMaterial 
                color="#FF6B00" 
                emissive="#FF4500"
                emissiveIntensity={0.8}
                metalness={0.8} 
                roughness={0.25} 
              />
            </mesh>
          ))}

          {/* 12 Precision Engraved Golden Hashes (Astrolabe / Shinobi Coordinate Scale) */}
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * Math.PI) / 6;
            return (
              <mesh
                key={`hash-${i}`}
                position={[Math.cos(angle) * 2.14, Math.sin(angle) * 2.14, -0.02]}
                rotation={[0, 0, angle]}
              >
                <planeGeometry args={[0.08, 0.016]} />
                <meshBasicMaterial color="#F59E0B" />
              </mesh>
            );
          })}
        </group>


        {/* Outer Glowing Reticle Ring with Degree Marks */}
        <group position={[0, 0, 0.06]}>
          <mesh>
            <ringGeometry args={[2.24, 2.26, 64]} />
            <meshBasicMaterial 
              color="#FF6B00" 
              transparent 
              opacity={0.4} 
              side={THREE.DoubleSide} 
            />
          </mesh>

          {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((rad, idx) => (
            <mesh 
              key={idx} 
              position={[Math.cos(rad) * 2.34, Math.sin(rad) * 2.34, 0]} 
              rotation={[0, 0, rad]}
            >
              <planeGeometry args={[0.16, 0.024]} />
              <meshBasicMaterial 
                color="#FF1E44" 
                transparent 
                opacity={0.85} 
                side={THREE.DoubleSide} 
              />
            </mesh>
          ))}
        </group>

      </group>
    </Float>
  );
}

/**
 * Camera Controller
 */
function WarpCameraController({ warpProgress = 0 }: { warpProgress: number }) {
  const { camera } = useThree();

  useFrame(() => {
    const targetZ = THREE.MathUtils.lerp(5.6, 2.0, warpProgress);
    camera.position.z += (targetZ - camera.position.z) * 0.12;
  });

  return null;
}

export default function Scene({ 
  mouse, 
  warpProgress = 0 
}: { 
  mouse: React.MutableRefObject<{ x: number; y: number }>;
  warpProgress?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inViewport, setInViewport] = useState(true);
  const [tabActive, setTabActive] = useState(true);

  // Monitor visibility of the canvas inside the viewport
  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setInViewport(entry.isIntersecting);
      },
      { rootMargin: "150px" } // Preheat slightly before entering viewport
    );

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // Monitor browser tab visibility to avoid rendering while minimized
  useEffect(() => {
    const handleVisibility = () => {
      setTabActive(!document.hidden);
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  const shouldRender = inViewport && tabActive;

  return (
    <div ref={containerRef} className="w-full h-full relative" data-testid="3d-scene-container">
      <Canvas 
        frameloop={shouldRender ? "always" : "never"}
        dpr={[1, 2]}
        gl={{ powerPreference: "high-performance", antialias: true, alpha: true }}
        camera={{ position: [0, 0, 5.6], fov: 42 }}
      >
        <WarpCameraController warpProgress={warpProgress} />

        {/* Global Ambient Illumination */}
        <ambientLight intensity={0.7} color="#FFF1F2" />
        
        {/* Direct Frontal Key Light */}
        <directionalLight position={[0, 1, 6]} intensity={2.6} color="#FFFFFF" />

        {/* Kurama Fiery Orange Key Light from Right */}
        <pointLight position={[5, 2, 4]} intensity={3.0} color="#FF6B00" />
        
        {/* Sharingan Crimson Fill from Left */}
        <pointLight position={[-5, -2, 4]} intensity={2.8} color="#FF1E44" />
        
        {/* Amaterasu Violet Rim Accent */}
        <pointLight position={[0, -4, 2]} intensity={1.8} color="#A855F7" />

        {/* 3D Dynamic Chakra Particle System */}
        <ChakraEmbersField warpProgress={warpProgress} />

        <OcularSensorCore mouse={mouse} warpProgress={warpProgress} />
      </Canvas>
    </div>
  );
}
