import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.182.0/build/three.module.js";

const canvas = document.querySelector("#globe");
const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
renderer.setSize(420, 420, false);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
camera.position.z = 3.5;

const shape = new THREE.SphereGeometry(1, 48, 32);
const sphere = new THREE.Mesh(shape, new THREE.MeshBasicMaterial({ color: 0x101d2c }));
const dots = new THREE.Points(shape, new THREE.PointsMaterial({
  color: 0x9bbad6,
  size: 0.014,
}));

dots.scale.setScalar(1.015);
scene.add(sphere, dots);
renderer.render(scene, camera);