import "./style.css"

/* Import the three js  */
import * as THREE from 'three';

/* Import orbit controls */
import { OrbitControls } from "three/examples/jsm/Addons.js";

/* Set the scene */
const scene = new THREE.Scene();

/* Set the camera */
/* 
  The first argument of the perspective camera is the point of view(POV): How wide your camera can see
  Aspect ratio: The user's browser window (window.innerWidth / window.innerHeight)
  View Frustum: control which objects are visible relative to the camera itself

*/
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

/* Set the render
  The projector that displays our 3d element
*/

const renderer = new THREE.WebGLRenderer({
  /* Tell the renderer which dom element to use */
  canvas: document.querySelector('#bg'),
});

/* Set the pixel ratio */
renderer.setPixelRatio( window.devicePixelRatio );

/* Set the size to full size */
renderer.setSize( window.innerWidth, window.innerHeight );

/* Position the camera */
camera.position.setZ(30);

/* Call the renderer method to draw the object */
renderer.render(scene, camera)


/* Add an Object */
const geometry = new THREE.TorusGeometry(10, 3, 16, 100);

/* Add a texture or color to the geometry
  Basic materials require no light source
*/
// const material = new THREE.MeshBasicMaterial({ color: 0xFF6347, wireframe: true });
/* Introduce light */
const material = new THREE.MeshStandardMaterial({ color: 0xFF6347 });
/* mesh */
const torus = new THREE.Mesh( geometry, material );

/* Add Mesh to the scene */
scene.add(torus);

/* Add Light */
/* use point light, works as if you added light bulb */
const pointLight = new THREE.PointLight(0xffffff);

/* Position the light, moving it from the center
  setting it's x, y and z values to 5
*/
pointLight.position.set(5, 5, 5)

/* Add an ambient light to lighten up everything */
const ambientLight = new THREE.AmbientLight(0xffffff)

/* Add it to the scene */
scene.add(pointLight, ambientLight);

/* use light helper to show us the position of the point light */
const lightHelper = new THREE.PointLightHelper(pointLight);
const gridHelper = new THREE.GridHelper(200, 50);
scene.add(lightHelper, gridHelper);

/* Instantiate controls */
const controls = new OrbitControls(camera, renderer.domElement);


/* Add objects */
function addStar() {
  /* create a sphere geometry */
  const geometry = new THREE.SphereGeometry(0.25);

  /* create a material */
  const material = new THREE.MeshStandardMaterial({ color: '#ffffff' })
  /* combine the geometry and the material */
  const star = new THREE.Mesh(geometry, material);

  /* Randomly position the stars 
    map an array with THREE.js random float spread function. 
    the randFoatSpreed function generates random numbers btn - and + 100
  */
  const [x, y, z] = Array(3).fill().map(() => THREE.MathUtils.randFloatSpread(100));

  /* Set the position of the star to the random number */
  star.position.set(x, y, z);
  /* Add the star to the scene */
  scene.add(star)
}

/* create an array of 200 values and for each value call the add star function*/
Array(200).fill().forEach(addStar);


/* Load image */
const spaceTexture = new THREE.TextureLoader().load('space.jpg');
/* set the image as the scene background */
scene.background = spaceTexture;


/* Add texture map */
const beansTexture = new THREE.TextureLoader().load('beans_and_stew.jpg');

/* create a mesh that contains a box geometry and a basic material */
const beans = new THREE.Mesh(
  new THREE.BoxGeometry(5, 5, 5),
  new THREE.MeshBasicMaterial({ map:beansTexture })
);

/* Add to the scene */
scene.add(beans)

/* Moon */
const moonTexture = new THREE.TextureLoader().load('moon.jpg');
/* normalTexture */
const normalTexture = new THREE.TextureLoader().load('normal.jpg');

const moon  = new THREE.Mesh(
  new THREE.SphereGeometry(5, 32, 32),
  new THREE.MeshStandardMaterial({
    map:moonTexture,
    normalMap: normalTexture
  })
)
scene.add(moon)


/* Position moon to the further down the z axis */
moon.position.z = 10;
moon.position.setX(10);

function moveCamera(){
  /* calculate where the user is currently scrolling to */
  const t = document.body.getBoundingClientRect().top;

  moon.rotation.x += 0.05;
  moon.rotation.y += 0.075;
  moon.rotation.z += 0.05;


  beans.rotation.y += 0.1;
  beans.rotation.z += 0.1;


  camera.position.z = t * -0.01;
  camera.position.x = t * -0.002;
  camera.position.y = t * -0.002;
}

document.body.onscroll = moveCamera


/* Set up a recursive function that help us avoid calling the renderer function again and again */
function animate() {
  requestAnimationFrame(animate);

  /* Let it do something */
  torus.rotation.x += 0.01;
  torus.rotation.y += 0.005;
  torus.rotation.z += 0.01;
  

  /* make sure the controls changes are reflected in the UI */
  controls.update();

  renderer.render( scene, camera )
}

animate();

console.log("DreamBOssMadeMe");
