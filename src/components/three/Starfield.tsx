"use client";

import { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

export default function Starfield() {
    const ref = useRef<THREE.Points>(null);
    const burstRef = useRef<THREE.Points>(null);
    const [burstScale, setBurstScale] = useState(0);

    const sphere = useMemo(() => {
        const positions = new Float32Array(5000 * 3);
        // ... (existing sphere logic)
        for (let i = 0; i < 5000; i++) {
            const stride = i * 3;
            const radius = 50 + Math.random() * 50;
            const theta = 2 * Math.PI * Math.random();
            const phi = Math.acos(2 * Math.random() - 1);
            positions[stride] = radius * Math.sin(phi) * Math.cos(theta);
            positions[stride + 1] = radius * Math.sin(phi) * Math.sin(theta);
            positions[stride + 2] = radius * Math.cos(phi);
        }
        return positions;
    }, []);

    const burstParticles = useMemo(() => {
        const positions = new Float32Array(200 * 3);
        for (let i = 0; i < 200; i++) {
            positions[i * 3] = (Math.random() - 0.5) * 5;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 5;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 5;
        }
        return positions;
    }, []);

    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        if (ref.current) {
            ref.current.rotation.x -= 0.0001;
            ref.current.rotation.y -= 0.0001;
        }

        // Occasional particle burst logic
        if (time % 5 < 0.02) {
            setBurstScale(0.1);
        }

        if (burstRef.current && burstScale > 0) {
            setBurstScale(prev => Math.max(0, prev + 0.05));
            burstRef.current.scale.setScalar(burstScale);
            const mat = burstRef.current.material as THREE.PointsMaterial;
            mat.opacity = Math.max(0, 1 - (burstScale / 10));
            if (burstScale > 10) setBurstScale(0);
        }
    });

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
                <PointMaterial
                    transparent
                    color="#ffffff"
                    size={0.15}
                    sizeAttenuation={true}
                    depthWrite={false}
                    blending={THREE.AdditiveBlending}
                />
            </Points>

            <Points ref={burstRef} positions={burstParticles} stride={3} frustumCulled={false}>
                <PointMaterial
                    transparent
                    color="#4df3ff"
                    size={0.2}
                    sizeAttenuation={true}
                    depthWrite={false}
                    blending={THREE.AdditiveBlending}
                    opacity={0}
                />
            </Points>
        </group>
    );
}
