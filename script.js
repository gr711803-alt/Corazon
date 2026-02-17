// ----------- FONDO 3D ----------
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

const renderer = new THREE.WebGLRenderer({ alpha:true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const starsGeometry = new THREE.BufferGeometry();
const starsCount = 4000;
const positions = new Float32Array(starsCount * 3);

for(let i=0;i<starsCount*3;i++){
  positions[i] = (Math.random() - 0.5) * 2000;
}

starsGeometry.setAttribute("position", new THREE.BufferAttribute(positions,3));

const starsMaterial = new THREE.PointsMaterial({
  color:0xff004c,
  size:1
});

const stars = new THREE.Points(starsGeometry, starsMaterial);
scene.add(stars);

camera.position.z = 5;

function animate(){
  requestAnimationFrame(animate);
  stars.rotation.y += 0.0005;
  stars.rotation.x += 0.0002;
  renderer.render(scene, camera);
}
animate();

window.addEventListener("resize",()=>{
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ----------- PANTALLAS ----------
function abrir(){ cambiarPantalla("historia"); }
function mostrarGaleria(){ cambiarPantalla("galeria"); }
function volver(){ cambiarPantalla("historia"); }

function cambiarPantalla(id){
  document.querySelectorAll(".pantalla").forEach(p=>p.classList.remove("activa"));
  document.getElementById(id).classList.add("activa");
}

// ----------- MENSAJES ----------
const mensajes = [
  "Eres mi lugar favorito ❤️",
  "Siempre tú 💫",
  "Te amo muchísimo 💖",
  "Gracias por existir ✨"
];

function siguienteMensaje(){
  const random = mensajes[Math.floor(Math.random()*mensajes.length)];
  document.getElementById("mensaje").innerText = random;
}

// ----------- CONTADOR ----------
const fechaInicio = new Date("2020-05-23");

function actualizarContador(){
  const ahora = new Date();
  const dias = Math.floor((ahora - fechaInicio)/(1000*60*60*24));
  document.getElementById("tiempo").innerText = dias + " días juntos ❤️";
}

actualizarContador();
setInterval(actualizarContador,1000);

// ----------- MUSICA ----------
const musica = document.getElementById("musica");

function toggleMusica(){
  musica.paused ? musica.play() : musica.pause();
}