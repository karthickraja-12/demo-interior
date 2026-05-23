import React, { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Html, Stage } from '@react-three/drei'
import * as THREE from 'three'

// Helper to procedurally generate Carrara Marble texture
function createMarbleTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 512
  const ctx = canvas.getContext('2d')
  
  // Base off-white
  ctx.fillStyle = '#F5F4F0'
  ctx.fillRect(0, 0, 512, 512)
  
  // Create veins
  ctx.strokeStyle = '#D1CFC9'
  ctx.lineWidth = 1.5
  
  // Grey veins
  for (let i = 0; i < 8; i++) {
    ctx.beginPath()
    let x = Math.random() * 512
    let y = 0
    ctx.moveTo(x, y)
    
    while (y < 512) {
      y += Math.random() * 50 + 20
      x += (Math.random() - 0.5) * 40
      ctx.lineTo(x, y)
    }
    ctx.stroke()
  }
  
  // Fine gold veins
  ctx.strokeStyle = '#C8A96B'
  ctx.lineWidth = 0.5
  for (let i = 0; i < 4; i++) {
    ctx.beginPath()
    let x = Math.random() * 512
    let y = 0
    ctx.moveTo(x, y)
    
    while (y < 512) {
      y += Math.random() * 80 + 30
      x += (Math.random() - 0.5) * 30
      ctx.lineTo(x, y)
    }
    ctx.stroke()
  }
  
  const texture = new THREE.CanvasTexture(canvas)
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(2, 2)
  return texture
}

// Helper to procedurally generate Wood texture
function createWoodTexture(isDark = false) {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 512
  const ctx = canvas.getContext('2d')
  
  // Base brown
  ctx.fillStyle = isDark ? '#3D2A1D' : '#C4A482'
  ctx.fillRect(0, 0, 512, 512)
  
  // Wood grains
  ctx.fillStyle = isDark ? '#261910' : '#A37E58'
  for (let i = 0; i < 512; i += 4) {
    // Adding noise for natural wood layers
    const noise = Math.sin(i * 0.05) * 5
    ctx.fillRect(0, i + noise, 512, 2)
  }
  
  const texture = new THREE.CanvasTexture(canvas)
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(1, 4)
  return texture
}

// Floating Particle System for cinematic light reflections
function FloatingParticles({ count = 120 }) {
  const pointsRef = useRef()
  const particles = useMemo(() => {
    const temp = []
    for (let i = 0; i < count; i++) {
      temp.push({
        x: (Math.random() - 0.5) * 12,
        y: Math.random() * 6 - 1,
        z: (Math.random() - 0.5) * 12,
        speedX: (Math.random() - 0.5) * 0.005,
        speedY: Math.random() * 0.004 + 0.002,
        speedZ: (Math.random() - 0.5) * 0.005,
      })
    }
    return temp
  }, [count])

  useFrame(() => {
    const positions = pointsRef.current.geometry.attributes.position.array
    for (let i = 0; i < count; i++) {
      const p = particles[i]
      p.y += p.speedY
      p.x += p.speedX
      p.z += p.speedZ

      // Reset when they rise too high
      if (p.y > 5) {
        p.y = -1
        p.x = (Math.random() - 0.5) * 12
        p.z = (Math.random() - 0.5) * 12
      }

      positions[i * 3] = p.x
      positions[i * 3 + 1] = p.y
      positions[i * 3 + 2] = p.z
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true
  })

  const posArray = useMemo(() => {
    const arr = new Float32Array(count * 3)
    particles.forEach((p, idx) => {
      arr[idx * 3] = p.x
      arr[idx * 3 + 1] = p.y
      arr[idx * 3 + 2] = p.z
    })
    return arr
  }, [particles, count])

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[posArray, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#C8A96B"
        size={0.04}
        transparent
        opacity={0.4}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}

// Procedural Sofa Module
function Sofa({ materialType, colorState }) {
  // Determine color/material properties
  const matProps = useMemo(() => {
    switch (materialType) {
      case 'boucle':
        return { color: '#EBE5DF', roughness: 0.85, metalness: 0.1 } // Ivory bouclé
      case 'velvet':
        return { color: '#2B3D37', roughness: 0.9, metalness: 0.0 }  // Forest Emerald velvet
      case 'leather':
        return { color: '#8C5A3C', roughness: 0.35, metalness: 0.25 } // Camel leather
      default:
        return { color: '#EBE5DF', roughness: 0.85 }
    }
  }, [materialType])

  return (
    <group position={[0, 0.45, 0.5]}>
      {/* Sofa Main Base */}
      <mesh castShadow receiveShadow position={[0, -0.2, 0]}>
        <boxGeometry args={[4.4, 0.3, 1.8]} />
        <meshStandardMaterial {...matProps} />
      </mesh>

      {/* Seat Cushion Left */}
      <mesh castShadow position={[-1.05, 0.05, 0]}>
        <boxGeometry args={[2.0, 0.3, 1.6]} />
        <meshStandardMaterial {...matProps} />
      </mesh>

      {/* Seat Cushion Right */}
      <mesh castShadow position={[1.05, 0.05, 0]}>
        <boxGeometry args={[2.0, 0.3, 1.6]} />
        <meshStandardMaterial {...matProps} />
      </mesh>

      {/* Back Rest Left */}
      <mesh castShadow position={[-1.05, 0.5, -0.65]}>
        <boxGeometry args={[2.0, 0.7, 0.4]} />
        <meshStandardMaterial {...matProps} />
      </mesh>

      {/* Back Rest Right */}
      <mesh castShadow position={[1.05, 0.5, -0.65]}>
        <boxGeometry args={[2.0, 0.7, 0.4]} />
        <meshStandardMaterial {...matProps} />
      </mesh>

      {/* Arm Rest Left */}
      <mesh castShadow position={[-2.1, 0.3, 0]}>
        <boxGeometry args={[0.3, 0.7, 1.78]} />
        <meshStandardMaterial {...matProps} />
      </mesh>

      {/* Arm Rest Right */}
      <mesh castShadow position={[2.1, 0.3, 0]}>
        <boxGeometry args={[0.3, 0.7, 1.78]} />
        <meshStandardMaterial {...matProps} />
      </mesh>

      {/* Decorative Gold Trim at bottom */}
      <mesh position={[0, -0.32, 0]}>
        <boxGeometry args={[4.42, 0.05, 1.82]} />
        <meshStandardMaterial color="#C8A96B" roughness={0.2} metalness={0.8} />
      </mesh>
    </group>
  )
}

// Procedural Luxury Coffee Table
function CoffeeTable() {
  return (
    <group position={[0, 0.25, 2.2]}>
      {/* Metal gold frame bottom ring */}
      <mesh position={[0, -0.22, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.9, 0.95, 32]} />
        <meshStandardMaterial color="#C8A96B" roughness={0.25} metalness={0.85} side={THREE.DoubleSide} />
      </mesh>

      {/* Vertical metal frame struts */}
      {Array.from({ length: 4 }).map((_, i) => {
        const angle = (i * Math.PI) / 2
        const x = Math.cos(angle) * 0.92
        const z = Math.sin(angle) * 0.92
        return (
          <mesh key={i} position={[x, 0, z]} castShadow>
            <cylinderGeometry args={[0.02, 0.02, 0.45, 8]} />
            <meshStandardMaterial color="#C8A96B" roughness={0.25} metalness={0.85} />
          </mesh>
        )
      })}

      {/* Smoked glass round top */}
      <mesh position={[0, 0.23, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[1.0, 1.0, 0.04, 32]} />
        <meshPhysicalMaterial 
          color="#1F1F1F" 
          roughness={0.1} 
          transmission={0.6} 
          thickness={1.5}
          transparent 
          opacity={0.85} 
        />
      </mesh>
    </group>
  )
}

// Main 3D Room Visualizer Scene Contents
function SceneContents({ wallColor, sofaMaterial, flooring, lightingState, onHotspotClick, activeHotspot }) {
  // Pre-generate textures to avoid re-creation on render
  const marbleTex = useMemo(() => createMarbleTexture(), [])
  const lightWoodTex = useMemo(() => createWoodTexture(false), [])
  const darkWoodTex = useMemo(() => createWoodTexture(true), [])

  // Floor Material
  const floorMat = useMemo(() => {
    switch (flooring) {
      case 'marble':
        return <meshStandardMaterial map={marbleTex} roughness={0.15} metalness={0.05} />
      case 'walnut':
        return <meshStandardMaterial map={darkWoodTex} roughness={0.4} />
      case 'oak':
      default:
        return <meshStandardMaterial map={lightWoodTex} roughness={0.35} />
    }
  }, [flooring, marbleTex, lightWoodTex, darkWoodTex])

  // Lighting parameters based on Lighting Mood state
  const lightProps = useMemo(() => {
    switch (lightingState) {
      case 'sunset':
        return {
          ambientIntensity: 0.4,
          dirIntensity: 0.8,
          dirColor: '#FFA366', // warm orange
          spotIntensity: 1.5,
          spotColor: '#FFE5CC',
        }
      case 'night':
        return {
          ambientIntensity: 0.15,
          dirIntensity: 0.15,
          dirColor: '#334466', // dark blue moon glow
          spotIntensity: 2.5,
          spotColor: '#FFEAA7', // high contrast warm spotlight
        }
      case 'day':
      default:
        return {
          ambientIntensity: 0.65,
          dirIntensity: 1.2,
          dirColor: '#FFFDF0', // bright daylight
          spotIntensity: 0.8,
          spotColor: '#FFFFFF',
        }
    }
  }, [lightingState])

  return (
    <>
      {/* Dynamic Lighting System */}
      <ambientLight intensity={lightProps.ambientIntensity} />
      
      {/* Sunbeam Light */}
      <directionalLight
        castShadow
        position={[6, 8, 4]}
        intensity={lightProps.dirIntensity}
        color={lightProps.dirColor}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-far={20}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
      />

      {/* Premium Spotlights mapping the architectural lighting */}
      <spotLight
        position={[0, 4.5, 0.5]}
        intensity={lightProps.spotIntensity}
        color={lightProps.spotColor}
        angle={Math.PI / 3.5}
        penumbra={0.6}
        castShadow
      />
      <spotLight
        position={[0, 4.5, 2.2]}
        intensity={lightProps.spotIntensity * 0.7}
        color={lightProps.spotColor}
        angle={Math.PI / 4}
        penumbra={0.8}
        castShadow
      />

      {/* Floating Dust Particles */}
      <FloatingParticles count={150} />

      {/* Room Structure Base (Floor & Walls) */}
      
      {/* 1. Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 1.5]} receiveShadow>
        <planeGeometry args={[12, 10]} />
        {floorMat}
      </mesh>

      {/* 2. Back Wall */}
      <mesh position={[0, 2.5, -3.5]} receiveShadow>
        <planeGeometry args={[12, 5]} />
        <meshStandardMaterial color={wallColor} roughness={0.8} />
      </mesh>

      {/* 3. Left Side Architectural Wall */}
      <mesh position={[-6, 2.5, 1.5]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[10, 5]} />
        <meshStandardMaterial color={wallColor} roughness={0.8} />
      </mesh>

      {/* 4. Luxury Dark Wood Fluted Accent Panels (Right Back Wall) */}
      <group position={[3.6, 2.5, -3.48]}>
        {Array.from({ length: 18 }).map((_, i) => (
          <mesh key={i} position={[i * 0.12 - 1.0, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.07, 5, 0.05]} />
            <meshStandardMaterial map={darkWoodTex} roughness={0.4} />
          </mesh>
        ))}
      </group>

      {/* 5. Minimalist Designer Rug */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 1.0]} receiveShadow>
        <planeGeometry args={[5.2, 3.4]} />
        <meshStandardMaterial color="#EAE8E2" roughness={0.9} />
      </mesh>

      {/* Furniture Units */}
      
      {/* Sofa Setup */}
      <Sofa materialType={sofaMaterial} />

      {/* Modern Round Coffee Table */}
      <CoffeeTable />

      {/* Modern Accent Lounge Chair */}
      <group position={[-2.4, 0.4, 2.0]} rotation={[0, Math.PI / 4, 0]}>
        {/* Chair Base */}
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.55, 0.6, 0.3, 16]} />
          <meshStandardMaterial color="#222" roughness={0.8} />
        </mesh>
        {/* Cushion */}
        <mesh castShadow position={[0, 0.2, 0]}>
          <cylinderGeometry args={[0.54, 0.54, 0.15, 16]} />
          <meshStandardMaterial color="#D9C7B8" roughness={0.65} />
        </mesh>
        {/* Backrest */}
        <mesh castShadow position={[0, 0.5, -0.45]} rotation={[0.1, 0, 0]}>
          <boxGeometry args={[1.0, 0.7, 0.18]} />
          <meshStandardMaterial color="#222" roughness={0.8} />
        </mesh>
      </group>

      {/* Dynamic Interactive Hotspots (HTML overlays) */}
      <group>
        {/* Sofa Hotspot */}
        <Html position={[1.5, 0.65, 0.5]} center distanceFactor={8}>
          <button 
            onClick={() => onHotspotClick('sofa')}
            className={`w-6 h-6 rounded-full flex items-center justify-center border-2 border-brand-white bg-brand-gold text-brand-black font-semibold text-xs transition-transform duration-300 hover:scale-125 focus:outline-none ${activeHotspot === 'sofa' ? 'scale-125 animate-ping' : ''}`}
          >
            +
          </button>
        </Html>

        {/* Coffee Table Hotspot */}
        <Html position={[0, 0.6, 2.2]} center distanceFactor={8}>
          <button 
            onClick={() => onHotspotClick('table')}
            className={`w-6 h-6 rounded-full flex items-center justify-center border-2 border-brand-white bg-brand-gold text-brand-black font-semibold text-xs transition-transform duration-300 hover:scale-125 focus:outline-none ${activeHotspot === 'table' ? 'scale-125 animate-ping' : ''}`}
          >
            +
          </button>
        </Html>

        {/* Fluted Panels Accent Wall Hotspot */}
        <Html position={[2.8, 1.8, -3.4]} center distanceFactor={8}>
          <button 
            onClick={() => onHotspotClick('wall')}
            className={`w-6 h-6 rounded-full flex items-center justify-center border-2 border-brand-white bg-brand-gold text-brand-black font-semibold text-xs transition-transform duration-300 hover:scale-125 focus:outline-none ${activeHotspot === 'wall' ? 'scale-125 animate-ping' : ''}`}
          >
            +
          </button>
        </Html>

        {/* Flooring Hotspot */}
        <Html position={[-2.5, 0.05, 0.2]} center distanceFactor={8}>
          <button 
            onClick={() => onHotspotClick('floor')}
            className={`w-6 h-6 rounded-full flex items-center justify-center border-2 border-brand-white bg-brand-gold text-brand-black font-semibold text-xs transition-transform duration-300 hover:scale-125 focus:outline-none ${activeHotspot === 'floor' ? 'scale-125 animate-ping' : ''}`}
          >
            +
          </button>
        </Html>
      </group>
    </>
  )
}

export default function RoomVisualizer({ wallColor, sofaMaterial, flooring, lightingState, onHotspotClick, activeHotspot }) {
  return (
    <div className="w-full h-full relative cursor-grab active:cursor-grabbing rounded-2xl overflow-hidden shadow-2xl bg-brand-black border border-white/5">
      {/* 3D Canvas rendering */}
      <Canvas
        shadows
        camera={{ position: [3.8, 3.2, 5.2], fov: 50 }}
        gl={{ antialias: true }}
      >
        <SceneContents 
          wallColor={wallColor} 
          sofaMaterial={sofaMaterial} 
          flooring={flooring} 
          lightingState={lightingState}
          onHotspotClick={onHotspotClick}
          activeHotspot={activeHotspot}
        />
        <OrbitControls 
          enableDamping 
          dampingFactor={0.05}
          maxPolarAngle={Math.PI / 2 - 0.05} // prevent going below floor
          minDistance={3.5}
          maxDistance={8}
        />
      </Canvas>

      {/* Floating Canvas UI Overlay */}
      <div className="absolute top-4 left-4 glass-panel px-3 py-1.5 rounded-lg border border-white/5 flex items-center space-x-2 text-[10px] text-brand-beige tracking-widest uppercase">
        <span className="w-1.5 h-1.5 rounded-full bg-brand-gold animate-pulse"></span>
        <span>Drag to rotate Room • Click Hotspots</span>
      </div>
    </div>
  )
}
