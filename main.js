import * as THREE from 'https://unpkg.com/three@0.154.0/build/three.module.js';

// Crear la escena, cámara y renderizador
const scene = new THREE.Scene();
//scene.background = new THREE.Color(0xffffff); // Un gris oscuro para que el cubo resalte
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 30);
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Crear geometría y material para el cubo
const geometrycubo = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshPhongMaterial({ color: 0x75F94D });
const cube = new THREE.Mesh(geometrycubo, material);
scene.add(cube);


// Octaedro
const radiusOcta = 1;  
const geometryOcta = new THREE.OctahedronGeometry( radiusOcta ); 
// Crear un material para el TorusKnot (puedes cambiar el color)
const OctaMaterial = new THREE.MeshPhongMaterial({ color: 0x00B8E0 }); 
// Crear el Mesh combinando geometría y material
const Octa = new THREE.Mesh(geometryOcta, OctaMaterial);
// Agregar el Mesh a la escena, no la geometría
scene.add(Octa);


// Piramide
const radiusPira =  1;  
const geometryPira = new THREE.TetrahedronGeometry( radiusPira );
const piraMaterial = new THREE.MeshPhongMaterial({ color: 0x73FBFD }); 
// Crear el Mesh combinando geometría y material
const Piramide = new THREE.Mesh(geometryPira, piraMaterial);
// Agregar el Mesh a la escena, no la geometría
scene.add(Piramide);

// Agregar una luz direccional y ajustar su posición
const directionalLight = new THREE.DirectionalLight(0xffffff, 0.7);
directionalLight.position.set(10, 5, 10).normalize(); // posicion del foco (x,y,z)
scene.add(directionalLight);
geometryPira

//Posicion objetos
Piramide.position.set(-8,0,0)
Octa.position.set(-1.5,0,3); 
cube.position.set(1.5,0,6)


// Posicionar la cámara
camera.position.z = 8;

// Función de animación con rotación y renderizado
function animate() {
    Octa.rotation.x += 0.01; 
    Octa.rotation.y += 0.01; // Rotación en eje Y

    Piramide.rotation.x += 0.01;
    Piramide.rotation.y += 0.01; // Rotación en eje Y


    cube.rotation.x += 0.01; // Rotación en eje X
    cube.rotation.y += 0.01; // Rotación en eje Y
    renderer.render(scene, camera);
}

// Iniciar la animación
renderer.setAnimationLoop(animate);