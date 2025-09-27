// main.js — Map Controls Personalizado (Bosque de árboles)
import * as THREE from 'three';

import { GUI } from 'three/addons/libs/lil-gui.module.min.js';
import { MapControls } from 'three/addons/controls/MapControls.js';

let camera, controls, scene, renderer;

init();

function init() {

  scene = new THREE.Scene();
  scene.background = new THREE.Color(0xaad8ff); // CAMBIO: cielo azul claro
  scene.fog = new THREE.FogExp2(0xaad8ff, 0.0015);

  renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(window.devicePixelRatio);
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setAnimationLoop(animate);
  document.body.appendChild(renderer.domElement);

  camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 1, 2000);
  camera.position.set(0, 200, -400);

  // controls
  controls = new MapControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;
  controls.screenSpacePanning = false;
  controls.minDistance = 100;
  controls.maxDistance = 600;
  controls.maxPolarAngle = Math.PI / 2;

  // === Mundo personalizado: bosque de árboles ===
  const trunkMat = new THREE.MeshPhongMaterial({ color: 0x8b5a2b, flatShading: true });
  const crownMat = new THREE.MeshPhongMaterial({ color: 0x228b22, flatShading: true });

  for (let i = 0; i < 200; i++) {
    const x = Math.random() * 1600 - 800;
    const z = Math.random() * 1600 - 800;

    // Tronco
    const trunkH = 20 + Math.random() * 20;
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(2, 2.5, trunkH, 12), trunkMat);
    trunk.position.set(x, trunkH / 2, z);
    trunk.updateMatrix();
    trunk.matrixAutoUpdate = false;
    scene.add(trunk);

    // Copa
    const r = 8 + Math.random() * 6;
    const crown = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), crownMat);
    crown.position.set(x, trunkH + r * 0.6, z);
    crown.updateMatrix();
    crown.matrixAutoUpdate = false;
    scene.add(crown);
  }

  // lights
  const dirLight1 = new THREE.DirectionalLight(0xffffff, 2.5);
  dirLight1.position.set(1, 1, 1);
  scene.add(dirLight1);

  const dirLight2 = new THREE.DirectionalLight(0x88bbff, 1.5);
  dirLight2.position.set(-1, -1, -1);
  scene.add(dirLight2);

  const ambientLight = new THREE.AmbientLight(0x666666);
  scene.add(ambientLight);

  window.addEventListener('resize', onWindowResize);

  // GUI
  const gui = new GUI();
  gui.add(controls, 'zoomToCursor');
  gui.add(controls, 'screenSpacePanning');
}

function onWindowResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

function animate() {
  controls.update(); // damping
  render();
}

function render() {
  renderer.render(scene, camera);
}
