import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, Text, MeshDistortMaterial, Trail, Ring, Box, Cylinder, Line, Circle } from '@react-three/drei';
import * as THREE from 'three';
import { Project } from '@/data/projects';
import { useAppStore } from '@/store/useAppStore';

interface ProjectPlanetProps {
    project: Project;
}

const SalesOracleVisual = ({ color }: { color: string }) => (
    <group>
        <Ring args={[1.2, 1.25, 64]} rotation={[Math.PI / 2, 0.2, 0]}>
            <meshBasicMaterial color={color} transparent opacity={0.4} side={THREE.DoubleSide} />
        </Ring>
        <Ring args={[1.4, 1.45, 64]} rotation={[Math.PI / 2, -0.2, 0]}>
            <meshBasicMaterial color={color} transparent opacity={0.2} side={THREE.DoubleSide} />
        </Ring>
    </group>
);

const VisualSearchVisual = ({ color }: { color: string }) => {
    const lensRef = useRef<THREE.Group>(null);
    useFrame((state) => {
        if (lensRef.current) lensRef.current.rotation.z += 0.05;
    });
    return (
        <group ref={lensRef}>
            <Cylinder args={[0.5, 0.5, 0.2, 32]} rotation={[Math.PI / 2, 0, 0]}>
                <meshStandardMaterial color="#333" metalness={1} roughness={0.1} />
            </Cylinder>
            <Circle args={[0.4, 32]} position={[0, 0, 0.11]}>
                <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2} />
            </Circle>
        </group>
    );
};

const BrandInsightsVisual = ({ color }: { color: string }) => (
    <group>
        {[-0.4, 0, 0.4].map((x, i) => (
            <Box key={i} args={[0.2, 0.4 + i * 0.3, 0.2]} position={[x, 0.8, 0]}>
                <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} />
            </Box>
        ))}
    </group>
);

const FinancialCompilerVisual = ({ color }: { color: string }) => (
    <group>
        {[0, 1, 2].map((i) => (
            <Box
                key={i}
                args={[0.4, 0.5, 0.01]}
                position={[Math.sin(i * 2) * 1.2, Math.cos(i * 2) * 1.2, 0]}
                rotation={[0, 0, i]}
            >
                <meshStandardMaterial color="#fff" transparent opacity={0.8} />
            </Box>
        ))}
    </group>
);



export default function ProjectPlanet({ project }: ProjectPlanetProps) {
    const meshRef = useRef<THREE.Group>(null);
    const planetRef = useRef<THREE.Mesh>(null);
    const [hovered, setHovered] = useState(false);
    const { setSelectedProject, selectedProject, orbitSpeedScale } = useAppStore();

    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        if (meshRef.current) {
            // Orbit logic with scaled speed
            const speed = project.orbitSpeed * orbitSpeedScale;
            meshRef.current.position.x = Math.cos(time * speed) * project.orbitRadius;
            meshRef.current.position.z = Math.sin(time * speed) * project.orbitRadius;
        }
        if (planetRef.current) {
            planetRef.current.rotation.y += 0.01;
            if (hovered || selectedProject?.id === project.id) {
                planetRef.current.scale.lerp(new THREE.Vector3(1.2, 1.2, 1.2), 0.1);
            } else {
                planetRef.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.1);
            }
        }
    });

    const isSelected = selectedProject?.id === project.id;

    return (
        <group ref={meshRef}>
            <Trail
                width={isSelected ? 3 : 1}
                length={isSelected ? 15 : 8}
                color={new THREE.Color(project.color)}
                attenuation={(t) => t * t}
            >
                <Sphere
                    ref={planetRef}
                    args={[0.8, 32, 32]}
                    onPointerOver={() => setHovered(true)}
                    onPointerOut={() => setHovered(false)}
                    onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProject(project);
                    }}
                >
                    <MeshDistortMaterial
                        color={project.color}
                        speed={3}
                        distort={hovered || isSelected ? 0.4 : 0.2}
                        roughness={0.2}
                        metalness={0.8}
                        emissive={project.color}
                        emissiveIntensity={hovered || isSelected ? 2 : 0.4}
                    />
                </Sphere>
            </Trail>

            {/* Unique Visual Overlays */}
            {project.id === 'sales-oracle' && <SalesOracleVisual color={project.color} />}
            {project.id === 'visual-seer' && <VisualSearchVisual color={project.color} />}
            {project.id === 'data-alchemist' && <BrandInsightsVisual color={project.color} />}
            {project.id === 'financial-compiler' && <FinancialCompilerVisual color={project.color} />}

            {(hovered || isSelected) && (
                <Text
                    position={[0, 1.5, 0]}
                    fontSize={0.4}
                    color={project.color}
                    anchorX="center"
                    anchorY="middle"
                    outlineWidth={0.02}
                    outlineColor="#000"
                >
                    {project.name.toUpperCase()}
                </Text>
            )}

            {/* Orbit Line */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
                <ringGeometry args={[project.orbitRadius - 0.05, project.orbitRadius + 0.05, 128]} />
                <meshBasicMaterial
                    color={project.color}
                    transparent
                    opacity={isSelected ? 0.4 : 0.1}
                    side={THREE.DoubleSide}
                />
            </mesh>

            {/* Energy Link from Core */}
            {isSelected && (
                <Line
                    points={[[0, 1, 0], [-(meshRef.current?.position.x ?? 0), 0, -(meshRef.current?.position.z ?? 0)]]}
                    color={project.color}
                    lineWidth={1}
                    transparent
                    opacity={0.5}
                />
            )}
            {/* Actually, let's do the bond in absolute space or just use a simple relative link if possible */}
            {isSelected && (
                <mesh>
                    <cylinderGeometry args={[0.02, 0.02, project.orbitRadius, 8]} />
                    <meshBasicMaterial color={project.color} transparent opacity={0.3} />
                    {/* Rotate to point to center [0,0,0] */}
                    <primitive object={new THREE.Group()} />
                </mesh>
            )}
        </group>
    );
}
