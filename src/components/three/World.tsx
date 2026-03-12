"use client";

import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Cloud, Float } from '@react-three/drei';
import CentralCore from './CentralCore';
import ProjectPlanet from './ProjectPlanet';
import Starfield from './Starfield';
import CameraManager from './CameraManager';
import { projects } from '@/data/projects';
import { useAppStore } from '@/store/useAppStore';
import { useRef } from 'react';
import * as THREE from 'three';

const CinematicEnvironment = () => {
    const lightRef = useRef<THREE.PointLight>(null);
    useFrame((state) => {
        if (lightRef.current) {
            lightRef.current.intensity = 1.0 + Math.sin(state.clock.getElapsedTime() * 2) * 0.5;
        }
    });

    return (
        <>
            <fog attach="fog" args={['#050510', 10, 80]} />
            <pointLight ref={lightRef} position={[0, 0, 0]} intensity={1} color="#4df3ff" />

            {/* Subtle nebula fog */}
            <Float speed={1} rotationIntensity={0.2} floatIntensity={0.5}>
                <Cloud
                    opacity={0.03}
                    speed={0.1}
                    color="#b16cff"
                    position={[0, -10, -20]}
                />
            </Float>
        </>
    );
};

export default function World() {
    const { setSelectedProject, viewMode } = useAppStore();

    return (
        <div className="w-full h-full absolute inset-0 bg-[#050510]">
            <Canvas shadows gl={{ antialias: true, alpha: true }}>
                <color attach="background" args={['#050510']} />

                <PerspectiveCamera makeDefault fov={75} position={[0, 10, 20]} />

                <ambientLight intensity={0.1} />
                <CinematicEnvironment />

                <Starfield />
                <CentralCore />

                {projects.map((project) => (
                    <ProjectPlanet key={project.id} project={project} />
                ))}

                <CameraManager />

                {viewMode === 'hub' && (
                    <OrbitControls
                        enablePan={false}
                        enableZoom={true}
                        minDistance={5}
                        maxDistance={80}
                        makeDefault
                    />
                )}
            </Canvas>
        </div>
    );
}
