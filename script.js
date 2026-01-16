// --- THREE.JS BACKGROUND SCENE ---
const initThreeJS = () => {
    const container = document.getElementById('canvas-container');

    // Scene setup
    const scene = new THREE.Scene();
    // Add some fog for depth fading
    scene.fog = new THREE.FogExp2(0x050505, 0.1);

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    // Create Group for the 'W' Logo
    const logoGroup = new THREE.Group();

    // Material for the W (Wireframe Tech Look)
    const material = new THREE.MeshBasicMaterial({
        color: 0x6c5ce7,
        wireframe: true,
        transparent: true,
        opacity: 0.5
    });

    const glowingMaterial = new THREE.MeshBasicMaterial({
        color: 0x00cec9,
        wireframe: true,
        transparent: true,
        opacity: 0.2
    });

    // Helper to create a segment of the W
    // We use BoxGeometry to give it some volume instead of just a line
    const createSegment = (length, angleZ, posX, posY) => {
        const geometry = new THREE.BoxGeometry(0.5, length, 0.5);
        const mesh = new THREE.Mesh(geometry, material);
        mesh.rotation.z = angleZ;
        mesh.position.set(posX, posY, 0);
        return mesh;
    };

    // Building the W shape using 4 rectangular prisms
    // Coordinates approximated to form a balanced W

    // Left Outer Leg (tilted right-ish)
    const leg1 = createSegment(5, -0.4, -3, 0);

    // Left Inner Leg (tilted left-ish)
    const leg2 = createSegment(5, 0.4, -1.2, 0);

    // Right Inner Leg (tilted right-ish)
    const leg3 = createSegment(5, -0.4, 1.2, 0);

    // Right Outer Leg (tilted left-ish)
    const leg4 = createSegment(5, 0.4, 3, 0);

    // Add an outer ring/circle to make it look like a logo
    const ringGeo = new THREE.TorusGeometry(6, 0.1, 16, 100);
    const ring = new THREE.Mesh(ringGeo, glowingMaterial);

    logoGroup.add(leg1);
    logoGroup.add(leg2);
    logoGroup.add(leg3);
    logoGroup.add(leg4);
    logoGroup.add(ring);

    scene.add(logoGroup);

    // Lighting (Visual only, basic material doesn't react much but good practice)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    // Camera Position
    camera.position.z = 10;

    // Mouse Interaction Variables
    let mouseX = 0;
    let mouseY = 0;
    let targetRotationX = 0;
    let targetRotationY = 0;

    // Animation Loop
    const animate = () => {
        requestAnimationFrame(animate);

        // Base Rotation
        logoGroup.rotation.y += 0.005;
        logoGroup.rotation.x = Math.sin(Date.now() * 0.001) * 0.2; // Gentle tilt wobble

        // Mouse interaction ease-in
        logoGroup.rotation.y += 0.05 * (targetRotationX - logoGroup.rotation.y);
        logoGroup.rotation.x += 0.05 * (targetRotationY - logoGroup.rotation.x);

        renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    // Mouse Move Handler for subtle parallax
    document.addEventListener('mousemove', (event) => {
        mouseX = (event.clientX - window.innerWidth / 2) * 0.001;
        mouseY = (event.clientY - window.innerHeight / 2) * 0.001;

        targetRotationX = mouseX;
        targetRotationY = mouseY;
    });
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', initThreeJS);
