"use client";

import { useEffect } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useAppStore } from '@/store/useAppStore';

export default function CameraManager() {
    const { camera } = useThree();
    const { selectedProject, viewMode } = useAppStore();

    const targetPosition = new THREE.Vector3(0, 5, 12);
    const targetLookAt = new THREE.Vector3(0, 0, 0);

    useEffect(() => {
        // Initial camera position
        camera.position.set(0, 10, 20);
    }, [camera]);

    useFrame((state) => {
        const time = state.clock.getElapsedTime();

        // Subtle camera drift
        const driftX = Math.sin(time * 0.2) * 0.5;
        const driftY = Math.cos(time * 0.2) * 0.5;

        if (viewMode === 'system' && selectedProject) {
            const px = Math.cos(time * selectedProject.orbitSpeed * 0.2) * selectedProject.orbitRadius;
            const pz = Math.sin(time * selectedProject.orbitSpeed * 0.2) * selectedProject.orbitRadius;

            targetPosition.set(px * 1.3 + driftX, 3 + driftY, pz * 1.3);
            targetLookAt.set(px, 0, pz);
        } else {
            targetPosition.set(0 + driftX, 5 + driftY, 12);
            targetLookAt.set(0, 0, 0);
        }

        camera.position.lerp(targetPosition, 0.03);
        state.camera.lookAt(targetLookAt);
    });

    return null;
}
