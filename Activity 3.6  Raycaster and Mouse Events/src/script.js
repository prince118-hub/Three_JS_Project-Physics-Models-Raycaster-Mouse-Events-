import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import * as dat from 'lil-gui'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'

/**
 * Base
 */
const gui = new dat.GUI()
const canvas = document.querySelector('canvas.webgl')
const scene = new THREE.Scene()

/**
 * Lights
 */
const ambientLight = new THREE.AmbientLight(0xffffff, 0.8)
scene.add(ambientLight)

const directionalLight = new THREE.DirectionalLight(0xffffff, 0.6)
directionalLight.position.set(3, 5, 2)
scene.add(directionalLight)

/**
 * Objects
 */
const sphereGeometry = new THREE.SphereGeometry(0.5, 32, 32)
const material = new THREE.MeshStandardMaterial({ color: 0xff0000 })

const sphere1 = new THREE.Mesh(sphereGeometry, material.clone())
const sphere2 = new THREE.Mesh(sphereGeometry, material.clone())
const sphere3 = new THREE.Mesh(sphereGeometry, material.clone())

sphere1.position.x = -2
sphere3.position.x = 2

scene.add(sphere1, sphere2, sphere3)

/**
 * Raycaster & Mouse
 */
const raycaster = new THREE.Raycaster()
const mouse = new THREE.Vector2()
let currentIntersect = null

window.addEventListener('mousemove', (event) => {
  mouse.x = (event.clientX / window.innerWidth) * 2 - 1
  mouse.y = - (event.clientY / window.innerHeight) * 2 + 1
})

window.addEventListener('click', () => {
  if (currentIntersect) {
    currentIntersect.object.material.color.set(0x00ff00)
  }
})

/**
 * Model
 */
const gltfLoader = new GLTFLoader()
let duckModel = null

gltfLoader.load(
  '/models/Duck/glTF-Binary/Duck.glb',
  (gltf) => {
    duckModel = gltf.scene
    duckModel.scale.set(0.2, 0.2, 0.2)
    duckModel.position.set(0, -0.5, -2)
    scene.add(duckModel)
  },
  undefined,
  (error) => {
    console.error('Error loading Duck model:', error)
  }
)

/**
 * Camera
 */
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  100
)
camera.position.set(0, 2, 5)
scene.add(camera)

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
  canvas: canvas,
  antialias: true
})
renderer.setSize(window.innerWidth, window.innerHeight)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
renderer.outputColorSpace = THREE.SRGBColorSpace

/**
 * Controls
 */
const controls = new OrbitControls(camera, renderer.domElement)
controls.enableDamping = true

/**
 * Resize
 */
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
})

/**
 * Animate
 */
const clock = new THREE.Clock()
const spheres = [sphere1, sphere2, sphere3]

const tick = () => {
  const elapsedTime = clock.getElapsedTime()

  // Animate spheres
  sphere1.position.y = Math.sin(elapsedTime * 1.5) * 0.5
  sphere2.position.y = Math.sin(elapsedTime * 1.2) * 0.5
  sphere3.position.y = Math.sin(elapsedTime * 1.8) * 0.5

  // Raycasting
  raycaster.setFromCamera(mouse, camera)
  const intersects = raycaster.intersectObjects(spheres)

  // Reset colors
  for (const sphere of spheres) sphere.material.color.set(0xff0000)

  // Hover color
  for (const intersect of intersects)
    intersect.object.material.color.set(0x0000ff)

  // Detect intersection enter/leave
  if (intersects.length) {
    if (!currentIntersect) currentIntersect = intersects[0]
  } else {
    currentIntersect = null
  }

  // Duck hover scaling
  if (duckModel) {
    const duckIntersects = raycaster.intersectObject(duckModel)
    if (duckIntersects.length > 0)
      duckModel.scale.set(0.3, 0.3, 0.3)
    else
      duckModel.scale.set(0.2, 0.2, 0.2)
  }

  // Update
  controls.update()
  renderer.render(scene, camera)
  window.requestAnimationFrame(tick)
}

tick()
