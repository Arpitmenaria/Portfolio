import React, { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'

function MorphingObject() {
  const ref = useRef()
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (!ref.current) return
    ref.current.rotation.x = t * 0.4
    ref.current.rotation.y = t * 0.25
    ref.current.scale.setScalar(1 + Math.sin(t) * 0.12)
  })
  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[1.2, 0]} />
      <meshStandardMaterial
        emissive={'#003333'}
        color={'#00ffff'}
        metalness={0.4}
        roughness={0.2}
      />
    </mesh>
  )
}

function Particles() {
  const pointsRef = useRef()
  useFrame(() => {
    if (pointsRef.current) pointsRef.current.rotation.y += 0.001
  })
  const positions = new Float32Array(400 * 3)
  for (let i = 0; i < 400 * 3; i++) positions[i] = (Math.random() - 0.5) * 15
  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attachObject={['attributes', 'position']}
          count={400}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.05} sizeAttenuation={true} />
    </points>
  )
}

function Hero() {
  return (
    // ✅ Added id="hero" here
    <section id="hero" className="section" style={{ paddingTop: 80 }}>
      <Canvas
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
        }}
        camera={{ position: [0, 0, 6] }}
      >
        <ambientLight intensity={0.25} />
        <directionalLight position={[5, 5, 5]} intensity={0.9} />
        <MorphingObject />
        <Particles />
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>

      <div className="overlay">
        <h1 style={{ marginTop: 0 }}>Hi, I'm Arpit Menaria</h1>
        <p>MERN & Full Stack Developer</p>
        <div style={{ marginTop: 12 }}>
          <a href="#projects">
            <button className="btn">See Projects</button>
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
