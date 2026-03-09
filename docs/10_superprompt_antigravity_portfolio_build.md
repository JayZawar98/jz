
# Antigravity Superprompt — Build the Gamified 3D Portfolio

You are an expert frontend engineer, 3D web developer, and UI systems designer.

Your task is to build a **gamified 3D developer portfolio** called:

**"The Architect's Journey — Systems Forged in Code"**

The portfolio represents the work of **Jay Zawar**, an AI engineer who builds intelligent systems, AI infrastructure, and production-grade machine learning platforms.

This portfolio must feel like:

• an **AI command center**
• a **sci‑fi systems navigation interface**
• an **interactive exploration experience**
• NOT a traditional portfolio website.

The experience should resemble:

- Iron Man HUD
- Interstellar navigation systems
- futuristic AI lab dashboards


--------------------------------

# Core Experience

User enters through a **boot screen**.

Example:

> Initializing Neural Interface...
> Loading Systems Architect: Jay Zawar
> Domains detected:
    AI Systems
    Autonomous Agents
    Vision Intelligence
    Platform Engineering

Button:

ENTER SYSTEM


--------------------------------

# Main World

Build a **3D scene using React Three Fiber**.

Inside the scene:

There is a **central AI core (sun)**.

Around it orbit **project planets**.

Each planet represents a system Jay built.

Planets:

1. Sales Oracle (Vectra AI)
2. AI Safety Core (RT‑ICA)
3. Visual Seer (Fashion Search)
4. Data Alchemist (Brand Insights v3)
5. Financial Compiler
6. Funnel Navigator


--------------------------------

# Navigation System

Controls:

Mouse drag → rotate camera

Scroll → zoom

Click planet → zoom to system

ESC → return to main hub

Camera movement must be **smooth animated transitions**.


--------------------------------

# Planet Interaction

Hover:

• glow effect
• project title appears

Click:

Camera zooms in.

A **system panel HUD appears** with:

SYSTEM NAME  
MISSION  
TECH STACK  
ACHIEVEMENTS  
ARCHITECTURE  
GITHUB LINK  


--------------------------------

# Example Project Panel

SALES ORACLE

Mission:
AI voice assistant that analyzes sales pitches and generates optimized persuasion scripts.

Stack:

React  
FastAPI  
Azure OpenAI  
Azure Speech  
PostgreSQL

Achievements:

• 9 languages supported  
• <10 second analysis  
• 40% token reduction  


--------------------------------

# Visual Style

Dark theme.

Colors:

background: #050510
neon blue: #4df3ff
neon purple: #b16cff
accent green: #33ffcc

Design language:

• floating holographic panels
• glowing orbit lines
• subtle particle stars


--------------------------------

# Required Tech Stack

Frontend

Next.js 14
React
React Three Fiber
Three.js
Tailwind
Framer Motion
Zustand

3D assets

GLTF models
Shader stars
Planet meshes


--------------------------------

# Folder Structure

portfolio/
│
├ public/
│   ├ models/
│   ├ textures/
│
├ src/
│   ├ app/
│   ├ components/
│   │   ├ three/
│   │   ├ ui/
│   │   ├ animations/
│   │
│   ├ systems/
│   ├ data/
│   ├ hooks/
│   ├ store/
│   ├ styles/


--------------------------------

# AI Portfolio Assistant

Add a chatbot in the bottom right corner.

The assistant answers questions about Jay's projects.

Example queries:

How does RT‑ICA work?

Explain the FAISS visual search pipeline.

What problem does Brand Insights solve?


Architecture:

User question
↓
Embedding
↓
RAG search over project docs
↓
LLM response


--------------------------------

# Engineer Mode

Add a hidden shortcut:

CTRL + SHIFT + A

This unlocks:

• architecture diagrams
• system design notes
• deeper technical explanation


--------------------------------

# Performance Requirements

Use:

• instanced meshes
• compressed GLTF models
• lazy loading
• minimal lighting

Scene must load in <3 seconds.


--------------------------------

# Deliverables

Generate a complete working project with:

Next.js app
React Three Fiber scene
Planet navigation
Project panels
Animations
AI assistant UI

Code must be:

• clean
• modular
• production ready


--------------------------------

# Goal

Create a **portfolio that feels like exploring an AI laboratory in space**.

Visitors should understand:

the problems Jay solved  
the systems he engineered  
and the technologies he mastered

within **60 seconds of exploration**.
