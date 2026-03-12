# BUILD_REPORT: The Architect's Journey

## 1. Project File Tree
```text
C:\USERS\JAYZAWAR\PROJECTS\JZ\SRC
+---app
|       favicon.ico
|       globals.css
|       layout.tsx
|       page.tsx
|
+---components
|   +---three
|   |       CameraManager.tsx
|   |       CentralCore.tsx
|   |       ProjectPlanet.tsx
|   |       Starfield.tsx
|   |       World.tsx
|   |
|   \---ui
|           AIAssistant.tsx
|           BootScreen.tsx
|           EngineerMode.tsx
|           ProjectPanel.tsx
|
+---data
|       projects.ts
|
\---store
        useAppStore.ts
```

## 2. Component Directory & Responsibilities

| Component | Responsibility |
| :--- | :--- |
| **World.tsx** (Scene) | Root R3F component. Manages Canvas environment, lighting system, and component mounting. |
| **ProjectPlanet.tsx** (PlanetNode) | Encapsulates planet geometry, custom shaders (distort material), and individual orbit math. |
| **CentralCore.tsx** (OrbitSystem) | The visual and thematic center (RT-ICA). Manages the high-intensity light source and pulsing core mesh. |
| **CameraManager.tsx** (CameraController) | Orchestrates smooth vector interpolation (LERP) between Hub view and System focus modes. |
| **ProjectPanel.tsx** | HUD-styled UI overlay that reveals technical project metrics and "Launch Module" controls. |
| **AIAssistant.tsx** (ChatAssistant) | Interactive support bot interface. Simulated intelligence with sci-fi message styling. |
| **useAppStore.ts** | Zustand store managing global interaction states: `selectedProject`, `isBooted`, and `viewMode`. |

## 3. Scene Architecture

### Scene Objects
*   **Central AI Core**: Procedural sphere with `MeshDistortMaterial`.
*   **Project Planets**: Orbital spheres with unique color-coded emissive properties.
*   **Orbit Rings**: `RingGeometry` arcs indicating project paths.
*   **Neural Starfield**: `Points` mesh with 5,000 instanced particles.

### Spatial Configuration
*   **Hub Center**: `[0, 0, 0]`
*   **Orbit Radii**: Scaled from `10.0` units to `26.0` units.
*   **Camera Default**: `[0, 25, 45]` with a LookAt target of `[0, 0, 0]`.

### Lighting & Rendering
*   **Ambient**: 0.2 intensity for base visibility.
*   **Point Light**: 1.0 intensity at `[10, 10, 10]` with neon blue tint.
*   **Core Emissive**: High-intensity emissive mapping on the central core to simulate a sun.

### Animation Systems
*   **Orbit Loop**: `useFrame` calculates `x = cos(time * speed) * radius` for all nodes.
*   **Core Mutation**: Distortion noise applied over time to the core mesh.
*   **HUD Scanlines**: CSS animation loop for the overlay "scanning" effect.

## 4. Navigation Logic
*   **Camera Movement**: Uses `camera.position.lerp()` to transition smoothly when a project is selected. The target position is calculated as an offset from the planet's current orbital position.
*   **Interaction**: `onClick` events on Three.js meshes bubble state changes to the Zustand store, which triggers the UI HUD.
*   **Hover Logic**: Real-time raycasting via `@react-three/fiber` triggers local state changes for emissive boost and label reveal.

## 5. Data Layer
*   **Definition**: Found in `src/data/projects.ts`.
*   **Schema**: Projects are defined as objects in a constant array, providing human-readable names, technical tags, and achievement lists.
*   **Storage**: Static data implementation designed for easy migration to a CMS or JSON API.

## 6. Performance Design
*   **Mesh Optimization**: Uses `Points` for stars to keep draw calls low.
*   **Shader Efficiency**: Uses `MeshDistortMaterial` from `drei` for complex visual effects without custom GLSL overhead.
*   **Loading Strategy**: Procedural geometry generation provides an "Instant-On" experience, fulfilling the <3s load requirement.

## 7. Deviations from Specification
*   **GLTF Models**: Procedural spheres were used instead of `.gltf` models to maximize performance and maintain a consistent "holographic" aesthetic without asset-fetching latency.
*   **RAG Backend**: The AI Assistant currently operates as a simulated frontend layer. Full backend RAG integration would require a separate vector database (e.g., Pinecone/FAISS) and LLM endpoint.
*   **Architecture Diagrams**: Deeper technical diagrams are currently represented as styled text/mock-ups within "Engineer Mode" rather than interactive SVG/Mermaid graphs.
