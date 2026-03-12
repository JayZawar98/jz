"use client";

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Sphere, Float, Icosahedron } from '@react-three/drei';
import * as THREE from 'three';

export default function CentralCore() {
    const meshRef = useRef<THREE.Mesh>(null);
    const shieldRef = useRef<THREE.Group>(null);
    const wavesRef = useRef<THREE.Group>(null);

    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        if (meshRef.current) {
            meshRef.current.rotation.y += 0.005;
            meshRef.current.scale.setScalar(1 + Math.sin(time * 2) * 0.05);
        }
        if (shieldRef.current) {
            shieldRef.current.rotation.y -= 0.002;
            shieldRef.current.rotation.x += 0.001;
        }
        if (wavesRef.current) {
            wavesRef.current.children.forEach((wave, i) => {
                const s = (time * 0.5 + i * 0.5) % 3;
                wave.scale.setScalar(1 + s * 1.5);
                const mat = (wave as THREE.Mesh).material as THREE.MeshBasicMaterial;
                mat.opacity = Math.max(0, (1 - s / 3) * 0.3);
            });
        }
    });

    return (
        <group>
            <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                <Sphere args={[2, 64, 64]} ref={meshRef}>
                    <MeshDistortMaterial
                        color="#ffffff"
                        emissive="#ffffff"
                        emissiveIntensity={3}
                        distort={0.4}
                        speed={2}
                        roughness={0}
                    />
                    <pointLight intensity={100} distance={100} color="#ffffff" />
                </Sphere>

                {/* Neural Shield Lattice */}
                <group ref={shieldRef}>
                    <Icosahedron args={[2.8, 2]}>
                        <meshBasicMaterial color="#4df3ff" wireframe transparent opacity={0.15} />
                    </Icosahedron>
                    <Icosahedron args={[3.2, 1]}>
                        <meshBasicMaterial color="#b16cff" wireframe transparent opacity={0.1} />
                    </Icosahedron>
                </group>
            </Float>

            {/* Pulsing Energy Waves */}
            <group ref={wavesRef}>
                {[0, 1, 2].map((i) => (
                    <mesh key={i} rotation={[Math.PI / 2, 0, 0]}>
                        <ringGeometry args={[2, 2.05, 64]} />
                        <meshBasicMaterial color="#ffffff" transparent opacity={0} side={THREE.DoubleSide} />
                    </mesh>
                ))}
            </group>

            {/* Outer glow aura */}
            <Sphere args={[2.6, 32, 32]}>
                <meshBasicMaterial color="#4df3ff" transparent opacity={0.05} side={THREE.BackSide} />
            </Sphere>
        </group>
    );
}
