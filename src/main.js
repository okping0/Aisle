import * as THREE from 'three';
import './style.css';
import { gsap } from "gsap";

const scene = new THREE.Scene();
// scene.background = new THREE.Color(0xf3efe8);

const ambient = new THREE.AmbientLight(0xffffff, 0.8);
scene.add(ambient);

const light = new THREE.DirectionalLight(0xffffff, 1);

light.position.set(0, 5, 5);


const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth/ window.innerHeight,
  0.1,
  1000
);

camera.position.set(0,-1,-2);

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);
});

window.addEventListener("wheel", (event) => {
  gsap.to(camera.position,{
    z: camera.position.z +event.deltaY * 0.01,
    duration: 0.8,
    ease: "power2.out"
  });
});

document.body.appendChild(renderer.domElement);


//geometry
const left_geometry = new THREE.BoxGeometry(0.15,5.5,30);
const right_geometry = new THREE.BoxGeometry(0.15,5.5,30);

const floor_geometry = new THREE.BoxGeometry(4,0.1,30);
const ceiling_geometry = new THREE.BoxGeometry(4,0.1,30);

const back_geometry = new THREE.BoxGeometry(4,5.5,0.15)

const frameGeometry = new THREE.BoxGeometry(1,1.4,0.03);



//materials
const material = new THREE.MeshStandardMaterial({
    color: 0x8f8f8f
});
const tiles = new THREE.MeshStandardMaterial({
    color: 0xd6b588
})
const ceiling_material = new THREE.MeshStandardMaterial({
  color:  0xf7f7f7
})
const back_material = new THREE.MeshStandardMaterial({
  color: 0x8f8f8f
})

const frameMaterial = new THREE.MeshStandardMaterial({
  color: 0x222222
})



//define walls and stuff
const left_wall = new THREE.Mesh(left_geometry, material);
left_wall.position.x=-2;
left_wall.position.z=-15;

const right_wall = new THREE.Mesh(right_geometry, material);
right_wall.position.x=2;
right_wall.position.z=-15;

const floor = new THREE.Mesh(floor_geometry, tiles);
floor.position.y = -2.75;
floor.position.z= -15;

const ceiling = new THREE.Mesh(ceiling_geometry, ceiling_material);
ceiling.position.y =2.75;
ceiling.position.z = -15;

const back_wall = new THREE.Mesh(back_geometry, back_material);
back_wall.position.z = -30

// const frame = new THREE.Mesh(frameGeometry, frameMaterial);
// frame.position.x = -1.925 + 0.015;
// frame.position.z=-8;
// frame.position.y = -1;
// frame.rotation.y = Math.PI / 2;
const frameCount = 6;
const spacing = 3;
for (let i = 0; i < frameCount; i++) {
  const leftFrame = new THREE.Mesh(frameGeometry, frameMaterial);
  leftFrame.position.set(-1.925 + 0.015, -1.0, -5 - i * spacing);
  leftFrame.rotation.y = Math.PI / 2;
  scene.add(leftFrame);

  const rightFrame = new THREE.Mesh(frameGeometry, frameMaterial);
  rightFrame.position.set(1.925 - 0.015, -1.0, -5 - i * spacing);
  rightFrame.rotation.y = -Math.PI / 2;
  scene.add(rightFrame);
}




//add to the scene
scene.add(light);
scene.add(back_wall);
scene.add(left_wall);
scene.add(right_wall);
scene.add(floor);
scene.add(ceiling);
// scene.add(frame);


function animate() {
    requestAnimationFrame(animate);

    renderer.render(scene, camera);
}

animate();