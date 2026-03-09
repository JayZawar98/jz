
# Three.js Scene Structure

Example Scene Setup

<Canvas camera={{ position: [0,5,12] }}>
  <ambientLight intensity={0.4} />
  <Stars />

  <OrbitSystem>
     <PlanetNode project="vectra" />
     <PlanetNode project="rtica" />
     <PlanetNode project="visual_search" />
     <PlanetNode project="brand_insights" />
     <PlanetNode project="finances" />
  </OrbitSystem>

</Canvas>

PlanetNode Responsibilities

- Hover glow animation
- Click focus camera
- Trigger project panel
