# Three_JS_Activity3.4-3.6

This repository contains three separate Vite-based Three.js example activities for an ITE course. Each activity is a small demo/app that lives in its own folder.

Author: Charles Aninon

---

Projects

- `Activity 3.4 Physics/`

  - Focus: Basic physics-like motion or physics-inspired interaction using Three.js primitives and simple update loops.
  - Key files: `src/index.html`, `src/script.js`, `src/style.css`.
  - Assets: `static/textures/`, `static/sounds/` (if present).

- `Activity 3.5 Imported Models/`

  - Focus: Loading and displaying glTF models (Duck, Fox, FlightHelmet) using Three.js GLTFLoader.
  - Key files: `src/index.html`, `src/script.js`, `src/style.css`.
  - Assets: `static/models/<ModelName>/` contains example model variants (glTF, glTF-Binary, glTF-Draco, glTF-Embedded).

- `Activity 3.6  Raycaster and Mouse Events/`
  - Focus: Raycasting and mouse interaction with Three.js objects (hover, click, selection), plus showing how to use Draco-compressed models.
  - Key files: `src/index.html`, `src/script.js`, `src/style.css`.
  - Assets: `static/draco/` contains Draco decoder files used by the glTF loader for Draco-compressed models.

Common concepts / objects used

- Scene: `THREE.Scene` — the container for all 3D objects.
- Camera: typically `THREE.PerspectiveCamera` used to view the scene.
- Renderer: `THREE.WebGLRenderer` — renders the scene into the canvas in `index.html`.
- Meshes / Geometry / Materials: `THREE.Mesh`, `THREE.BoxGeometry`, `THREE.MeshStandardMaterial`, etc.
- Lights: `THREE.DirectionalLight`, `THREE.AmbientLight`, and other lights used to illuminate models.
- Environment maps: HDR or cubemap textures under `static/textures/environmentMaps/` to create realistic reflections.
- Loaders: `GLTFLoader` for glTF models, optionally with `DRACOLoader` hooked up (see `static/draco/`) for Draco-compressed glTF files.
- Raycaster & Mouse Events: `THREE.Raycaster` combined with pointer/mouse events to implement object picking and interaction.
- Basic physics / animation: Implemented as per-frame updates in the render loop (no external physics engine unless specifically included).

How to run an activity

1. Open a terminal and change to the activity folder, for example:

   cd "Activity 3.6 Raycaster and Mouse Events"

2. Install dependencies and start the dev server (these projects use Vite):

   npm install
   npm run dev

3. Open the local dev server URL printed by Vite (usually `http://localhost:5173`) in your browser.

Notes and tips

- The `static/` folders contain textures, models, Draco decoder files and other assets. Keep those paths intact so loaders can find them.
- If a model uses Draco compression, the code should configure `DRACOLoader` and point it to the decoder files in `static/draco/`.
- Each activity is self-contained so you can run them independently.

Suggested next steps / improvements

- Add short per-activity READMEs (there are already readme.md files inside each activity; consider updating them with run notes specific to that activity).
- Add a short license and changelog if you plan to share the repo publicly.

License

- (Optional) Add a license file (e.g., `LICENSE` with MIT) if you want to permit reuse.

Author

- Charles Aninon
