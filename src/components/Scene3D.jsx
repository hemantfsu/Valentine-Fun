import { useRef, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import {
    Environment,
    Float,
    Sparkles,
    MeshTransmissionMaterial,
    Stars
} from '@react-three/drei'
import { EffectComposer, Bloom, Vignette, ChromaticAberration, Noise } from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import * as THREE from 'three'

// Crystal Heart Component
const CrystalHeart = ({ position = [0, 0, 0], scale = 1, rotation = [0, 0, 0], animate = true }) => {
    const meshRef = useRef()
    const glowRef = useRef()
    const innerGlowRef = useRef()

    useFrame((state) => {
        if (!animate) return
        const t = state.clock.elapsedTime
        if (meshRef.current) {
            meshRef.current.rotation.y = Math.sin(t * 0.3) * 0.3 + t * 0.1
            meshRef.current.position.y = Math.sin(t * 0.5) * 0.1
        }
        if (glowRef.current) {
            glowRef.current.material.opacity = 0.15 + Math.sin(t * 2) * 0.08
            glowRef.current.scale.setScalar(1.8 + Math.sin(t * 1.5) * 0.1)
        }
        if (innerGlowRef.current) {
            innerGlowRef.current.material.opacity = 0.25 + Math.sin(t * 3) * 0.1
        }
    })

    // Heart shape
    const heartShape = useMemo(() => {
        const shape = new THREE.Shape()
        const x = 0, y = 0
        shape.moveTo(x, y + 0.35)
        shape.bezierCurveTo(x, y + 0.35, x - 0.05, y, x - 0.25, y)
        shape.bezierCurveTo(x - 0.55, y, x - 0.55, y + 0.35, x - 0.55, y + 0.35)
        shape.bezierCurveTo(x - 0.55, y + 0.55, x - 0.35, y + 0.77, x, y + 1)
        shape.bezierCurveTo(x + 0.35, y + 0.77, x + 0.55, y + 0.55, x + 0.55, y + 0.35)
        shape.bezierCurveTo(x + 0.55, y + 0.35, x + 0.55, y, x + 0.25, y)
        shape.bezierCurveTo(x + 0.05, y, x, y + 0.35, x, y + 0.35)
        return shape
    }, [])

    const extrudeSettings = {
        depth: 0.35,
        bevelEnabled: true,
        bevelThickness: 0.08,
        bevelSize: 0.05,
        bevelSegments: 12,
        curveSegments: 32
    }

    return (
        <group position={position} scale={scale} rotation={rotation}>
            {/* Main heart */}
            <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.3}>
                <mesh ref={meshRef} rotation={[Math.PI, 0, 0]} position={[0, -0.4, 0]}>
                    <extrudeGeometry args={[heartShape, extrudeSettings]} />
                    <MeshTransmissionMaterial
                        color="#ff4d6d"
                        transmission={0.95}
                        thickness={2}
                        roughness={0.05}
                        chromaticAberration={0.8}
                        anisotropy={0.5}
                        distortion={0.3}
                        distortionScale={0.6}
                        temporalDistortion={0.15}
                        backside={true}
                        ior={1.6}
                        reflectivity={0.5}
                    />
                </mesh>
            </Float>

            {/* Inner glow */}
            <mesh ref={innerGlowRef} scale={1.2}>
                <sphereGeometry args={[0.4, 32, 32]} />
                <meshBasicMaterial color="#ff6b8a" transparent opacity={0.25} />
            </mesh>

            {/* Outer glow sphere */}
            <mesh ref={glowRef} scale={1.8}>
                <sphereGeometry args={[0.5, 32, 32]} />
                <meshBasicMaterial color="#ff4d6d" transparent opacity={0.15} />
            </mesh>
        </group>
    )
}

// Enhanced Floating Particles
const FloatingParticles = ({ count = 80, color = '#ff85a1' }) => {
    const particlesRef = useRef()

    const { positions, sizes } = useMemo(() => {
        const pos = new Float32Array(count * 3)
        const siz = new Float32Array(count)
        for (let i = 0; i < count; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 12
            pos[i * 3 + 1] = (Math.random() - 0.5) * 12
            pos[i * 3 + 2] = (Math.random() - 0.5) * 12
            siz[i] = Math.random() * 0.03 + 0.01
        }
        return { positions: pos, sizes: siz }
    }, [count])

    useFrame((state) => {
        const t = state.clock.elapsedTime
        if (particlesRef.current) {
            particlesRef.current.rotation.y = t * 0.02
            particlesRef.current.rotation.x = Math.sin(t * 0.1) * 0.1
        }
    })

    return (
        <points ref={particlesRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={count}
                    array={positions}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.04}
                color={color}
                transparent
                opacity={0.7}
                sizeAttenuation={true}
                blending={THREE.AdditiveBlending}
            />
        </points>
    )
}

// Rose Component with better visuals
const Rose = ({ position = [0, 0, 0], scale = 1 }) => {
    const groupRef = useRef()

    useFrame((state) => {
        const t = state.clock.elapsedTime
        if (groupRef.current) {
            groupRef.current.rotation.y = t * 0.1
            groupRef.current.position.y = position[1] + Math.sin(t * 0.3) * 0.05
        }
    })

    // Create rose petals
    const petals = useMemo(() => {
        const petalGeometry = new THREE.SphereGeometry(0.15, 16, 16)
        petalGeometry.scale(1, 0.3, 0.6)
        return petalGeometry
    }, [])

    return (
        <Float speed={1} rotationIntensity={0.2} floatIntensity={0.2}>
            <group ref={groupRef} position={position} scale={scale}>
                {/* Center bud with glow */}
                <mesh position={[0, 0.3, 0]}>
                    <sphereGeometry args={[0.1, 16, 16]} />
                    <meshStandardMaterial color="#ff1a4d" roughness={0.2} emissive="#ff1a4d" emissiveIntensity={0.3} />
                </mesh>

                {/* Petals in layers */}
                {[...Array(15)].map((_, i) => {
                    const layer = Math.floor(i / 5)
                    const angleInLayer = (i % 5) * (Math.PI * 2 / 5) + layer * 0.4
                    const radius = 0.08 + layer * 0.1
                    const yOffset = 0.28 - layer * 0.1

                    return (
                        <mesh
                            key={i}
                            geometry={petals}
                            position={[
                                Math.cos(angleInLayer) * radius,
                                yOffset,
                                Math.sin(angleInLayer) * radius
                            ]}
                            rotation={[
                                -Math.PI / 4 + layer * 0.25,
                                angleInLayer,
                                0
                            ]}
                        >
                            <meshStandardMaterial
                                color={`hsl(${350 - layer * 8}, 100%, ${50 + layer * 8}%)`}
                                roughness={0.3}
                                metalness={0.1}
                                emissive="#ff4d6d"
                                emissiveIntensity={0.1}
                            />
                        </mesh>
                    )
                })}

                {/* Stem with glow */}
                <mesh position={[0, -0.2, 0]}>
                    <cylinderGeometry args={[0.012, 0.018, 0.6, 8]} />
                    <meshStandardMaterial color="#1a5c1a" roughness={0.5} />
                </mesh>

                {/* Rose glow */}
                <mesh position={[0, 0.15, 0]} scale={0.8}>
                    <sphereGeometry args={[0.4, 16, 16]} />
                    <meshBasicMaterial color="#ff4d6d" transparent opacity={0.08} />
                </mesh>
            </group>
        </Float>
    )
}

// Memory Orb Component with enhanced visuals
const MemoryOrb = ({ position, index }) => {
    const meshRef = useRef()
    const glowRef = useRef()

    useFrame((state) => {
        const t = state.clock.elapsedTime
        if (meshRef.current) {
            meshRef.current.rotation.y = t * 0.2 + index
            meshRef.current.position.y = position[1] + Math.sin(t * 0.5 + index) * 0.1
        }
        if (glowRef.current) {
            glowRef.current.material.opacity = 0.15 + Math.sin(t * 2 + index) * 0.08
        }
    })

    const colors = ['#ff4d6d', '#ff85a1', '#ffd700', '#ff6b9d', '#c73b5c', '#e83f6f']

    return (
        <Float speed={0.5} rotationIntensity={0.1} floatIntensity={0.2}>
            <group position={position}>
                <mesh ref={meshRef}>
                    <icosahedronGeometry args={[0.22, 3]} />
                    <MeshTransmissionMaterial
                        color={colors[index % colors.length]}
                        transmission={0.92}
                        thickness={1}
                        roughness={0.05}
                        chromaticAberration={0.5}
                        backside={true}
                    />
                </mesh>
                <mesh ref={glowRef} scale={1.5}>
                    <sphereGeometry args={[0.22, 16, 16]} />
                    <meshBasicMaterial color={colors[index % colors.length]} transparent opacity={0.15} />
                </mesh>
            </group>
        </Float>
    )
}

// Main Scene Component
const Scene3D = ({ currentPage }) => {
    const { camera } = useThree()
    const groupRef = useRef()

    // Animate camera based on page
    useFrame((state) => {
        const t = state.clock.elapsedTime

        // Subtle camera movement
        camera.position.x = Math.sin(t * 0.1) * 0.3
        camera.position.y = Math.cos(t * 0.15) * 0.2

        // Page-specific camera adjustments
        switch (currentPage) {
            case 0: // Entry
                camera.position.z = 5 - Math.min(t * 0.02, 0.5)
                break
            case 4: // Confession
                camera.position.z = 4
                break
            case 5: // Final
                camera.position.z = 4.5
                break
            default:
                camera.position.z = 5
        }

        camera.lookAt(0, 0, 0)
    })

    return (
        <>
            {/* Ambient lighting - warmer */}
            <ambientLight intensity={0.4} color="#ff9eb5" />

            {/* Key light - softer */}
            <directionalLight
                position={[5, 5, 5]}
                intensity={1.2}
                color="#fff0f5"
                castShadow
            />

            {/* Rim light - stronger */}
            <pointLight position={[-3, 2, -3]} intensity={1} color="#ff4d6d" />

            {/* Fill light - golden accent */}
            <pointLight position={[3, -2, 3]} intensity={0.6} color="#ffd700" />

            {/* Back light for depth */}
            <pointLight position={[0, 0, -5]} intensity={0.4} color="#c73b5c" />

            {/* Environment for reflections */}
            <Environment preset="night" />

            {/* Background stars - more stars, slower */}
            <Stars
                radius={80}
                depth={60}
                count={5000}
                factor={3}
                saturation={0.6}
                fade
                speed={0.3}
            />

            {/* Main content group */}
            <group ref={groupRef}>
                {/* Page 0 & 4: Crystal Heart */}
                {(currentPage === 0 || currentPage === 4) && (
                    <CrystalHeart position={[0, 0, 0]} scale={currentPage === 4 ? 1.5 : 1.2} />
                )}

                {/* Page 5: Rose */}
                {currentPage === 5 && (
                    <Rose position={[0, 0, 0]} scale={2} />
                )}

                {/* Page 2: Love moment orbs */}
                {currentPage === 2 && (
                    <>
                        {[...Array(6)].map((_, i) => {
                            const angle = (i / 6) * Math.PI * 2
                            const radius = 2
                            return (
                                <MemoryOrb
                                    key={i}
                                    position={[
                                        Math.cos(angle) * radius,
                                        Math.sin(angle) * 0.5,
                                        Math.sin(angle) * radius
                                    ]}
                                    index={i}
                                />
                            )
                        })}
                    </>
                )}

                {/* Enhanced sparkles on all pages */}
                <Sparkles
                    count={150}
                    scale={10}
                    size={3}
                    speed={0.4}
                    color="#ff85a1"
                    opacity={0.6}
                />

                {/* Secondary sparkles - golden */}
                <Sparkles
                    count={50}
                    scale={8}
                    size={2}
                    speed={0.2}
                    color="#ffd700"
                    opacity={0.4}
                />

                {/* Floating particles */}
                <FloatingParticles count={100} color="#ff4d6d" />
                <FloatingParticles count={50} color="#ff85a1" />
            </group>

            {/* Enhanced Post-processing effects */}
            <EffectComposer>
                <Bloom
                    intensity={1}
                    luminanceThreshold={0.3}
                    luminanceSmoothing={0.95}
                    height={400}
                />
                <Vignette
                    offset={0.25}
                    darkness={0.7}
                    eskil={false}
                    blendFunction={BlendFunction.NORMAL}
                />
                <ChromaticAberration
                    offset={[0.001, 0.001]}
                    blendFunction={BlendFunction.NORMAL}
                />
                <Noise
                    opacity={0.03}
                    blendFunction={BlendFunction.OVERLAY}
                />
            </EffectComposer>
        </>
    )
}

export default Scene3D
