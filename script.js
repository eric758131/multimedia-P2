const escena = new THREE.Scene();
const renderizador = new THREE.WebGLRenderer();
renderizador.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderizador.domElement);

const ancho = window.innerWidth;
const alto = window.innerHeight;
const camara = new THREE.OrthographicCamera(ancho / -2, ancho / 2, alto / 2, alto / -2, 0.1, 1000);
camara.position.z = 10;


const geometríaRectángulo = new THREE.PlaneGeometry(100, 100); 
const materialRectángulo = new THREE.MeshBasicMaterial({ color: 0x00ff00, wireframe: true });
const rectángulo = new THREE.Mesh(geometríaRectángulo, materialRectángulo);
escena.add(rectángulo);


const starShape = new THREE.Shape();
const radius1 = 20;  
const radius2 = 10;  
const points = 10;    // cantidad de esquinas infinitas

// Dibujo 
for (let i = 0; i < points; i++) {
    const angle = (i / points) * Math.PI * 2;
    const x = Math.cos(angle) * radius1;
    const y = Math.sin(angle) * radius1;
    if (i === 0) {
        starShape.moveTo(x, y);
    } else {
        starShape.lineTo(x, y);
    }

    const angleInner = angle + Math.PI / points;
    const x2 = Math.cos(angleInner) * radius2;
    const y2 = Math.sin(angleInner) * radius2;
    starShape.lineTo(x2, y2);
}

const geometríaEstrella = new THREE.ShapeGeometry(starShape);
const materialEstrella = new THREE.MeshBasicMaterial({ color: 0xff0000, wireframe: true });
const estrella = new THREE.Mesh(geometríaEstrella, materialEstrella);
estrella.position.x = 150; 
escena.add(estrella);

function animacion() {
    requestAnimationFrame(animacion);
    rectángulo.rotation.z += 0.01;
    estrella.rotation.z += 0.01;
    estrella.position.x = 150 + Math.sin(Date.now() * 0.001) * 50;
    estrella.position.y = Math.cos(Date.now() * 0.001) * 50; 
    renderizador.render(escena, camara);
}

animacion();

window.addEventListener('resize', () => {
    const ancho = window.innerWidth;
    const alto = window.innerHeight;
    camara.left = ancho / -2;
    camara.right = ancho / 2;
    camara.top = alto / 2;
    camara.bottom = alto / -2;
    camara.updateProjectionMatrix();
    renderizador.setSize(ancho, alto);
});
