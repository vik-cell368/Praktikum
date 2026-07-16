// Zetta High-End WebGL Experience
// Built with Three.js and GSAP

// Scene Variables
let scene, camera, renderer;
let mainGroup;

// 3D Objects & Groups
let monolithGroup, aiGroup, designGroup, officeGroup;
let monolithMesh, lamellaeMeshes = [];
let neuralLines, aiEyePupil, aiEyeRings = [];
let browserMockup, mockupCards = [], mockupButton;
let particleStreamsGroup;

// Lighting & Environment
let ambientLight, dirLight1, dirLight2, pointLight;
let gridHelper;

// Interaction & Animation States
let mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
let isHoveringEye = false;
let isDraggingMockup = false;
let previousMousePosition = { x: 0, y: 0 };
let mockupRotation = { x: 0, y: 0.3 };
let mockupWidth = 14; // Default width of 3D browser section
let targetMockupWidth = 14;

// Scroll & Camera Path Control
let currentScrollY = 0;
let targetScrollY = 0;
let scrollPercent = 0;

// Path Config for Camera (Z positions for each room)
const PATH_POSITIONS = {
    hero: { camZ: 30, camY: 0, lookZ: 0, theme: 'dark' },
    monolithPass: { camZ: -5, camY: 0, lookZ: -40, theme: 'dark' },
    aiRoom: { camZ: -120, camY: 0, lookZ: -160, theme: 'dark' },
    aiPass: { camZ: -180, camY: 0, lookZ: -240, theme: 'dark' },
    designRoom: { camZ: -280, camY: 0, lookZ: -320, theme: 'dark' },
    designPass: { camZ: -360, camY: 0, lookZ: -400, theme: 'dark' },
    officeRoom: { camZ: -480, camY: 0, lookZ: -520, theme: 'light' }
};

// Initialize the 3D Experience
function init() {
    // 1. Scene & Canvas
    const canvas = document.getElementById('webgl-canvas');
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050505);
    scene.fog = new THREE.FogExp2(0x050505, 0.015);

    // 2. Camera Setup
    camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 0, PATH_POSITIONS.hero.camZ);

    // 3. Renderer Setup
    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // 4. Global Groups
    mainGroup = new THREE.Group();
    scene.add(mainGroup);

    monolithGroup = new THREE.Group();
    monolithGroup.position.set(0, 0, 0);
    mainGroup.add(monolithGroup);

    aiGroup = new THREE.Group();
    aiGroup.position.set(0, 0, -140);
    mainGroup.add(aiGroup);

    designGroup = new THREE.Group();
    designGroup.position.set(0, 0, -300);
    mainGroup.add(designGroup);

    officeGroup = new THREE.Group();
    officeGroup.position.set(0, 0, -500);
    mainGroup.add(officeGroup);

    // 5. Lights
    ambientLight = new THREE.AmbientLight(0x0a1128, 1.2);
    scene.add(ambientLight);

    dirLight1 = new THREE.DirectionalLight(0x007aff, 1.5);
    dirLight1.position.set(5, 10, 10);
    scene.add(dirLight1);

    dirLight2 = new THREE.DirectionalLight(0xffffff, 0.5);
    dirLight2.position.set(-10, -5, -10);
    scene.add(dirLight2);

    pointLight = new THREE.PointLight(0x00d2ff, 1, 40);
    pointLight.position.set(0, 0, -140);
    scene.add(pointLight);

    // Create Content for each Phase
    createMonolithPhase();
    createAIAutomationPhase();
    createWebdesignPhase();
    createOfficePhase();

    // Event Listeners
    window.addEventListener('resize', onWindowResize);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('scroll', onScroll);

    // Custom drag listeners for Design Mockup
    canvas.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);

    // Initial Trigger for theme
    updateTheme('dark');

    // Start Loop
    animate();
}

// ==========================================
// PHASE 1: THE MONOLITH CREATION
// ==========================================
function createMonolithPhase() {
    // Obsidian Monolith
    const geometry = new THREE.BoxGeometry(4, 10, 2);

    // Premium shiny material with subtle blue undertone and roughness
    const material = new THREE.MeshStandardMaterial({
        color: 0x07070a,
        roughness: 0.1,
        metalness: 0.95,
        bumpScale: 0.05,
        flatShading: true
    });

    monolithMesh = new THREE.Mesh(geometry, material);
    monolithGroup.add(monolithMesh);

    // Iridescent Blue Lamellae (breathes slowly)
    const lamellaGeo = new THREE.BoxGeometry(4.3, 0.1, 2.1);
    const lamellaMat = new THREE.MeshStandardMaterial({
        color: 0x007aff,
        emissive: 0x003f9e,
        emissiveIntensity: 2.0,
        transparent: true,
        opacity: 0.8
    });

    // Place slats vertically spaced out along the monolith
    for (let i = -10; i <= 10; i++) {
        if (i % 2 === 0) {
            const slat = new THREE.Mesh(lamellaGeo, lamellaMat.clone());
            slat.position.y = i * 0.45;
            monolithGroup.add(slat);
            lamellaeMeshes.push(slat);
        }
    }
}

// ==========================================
// PHASE 2: AI AUTOMATION (NEURAL NETWORK & EYE)
// ==========================================
function createAIAutomationPhase() {
    // 1. Neural Network Connections (Cyber Grid Line System)
    const lineCount = 120;
    const lineGeometry = new THREE.BufferGeometry();
    const positions = [];
    const colors = [];
    const color = new THREE.Color(0x007aff);

    for (let i = 0; i < lineCount; i++) {
        // Start point
        const x1 = (Math.random() - 0.5) * 60;
        const y1 = (Math.random() - 0.5) * 60;
        const z1 = (Math.random() - 0.5) * 80;

        // End point connected randomly within close proximity
        const x2 = x1 + (Math.random() - 0.5) * 15;
        const y2 = y1 + (Math.random() - 0.5) * 15;
        const z2 = z1 + (Math.random() - 0.5) * 15;

        positions.push(x1, y1, z1);
        positions.push(x2, y2, z2);

        colors.push(color.r * 0.2, color.g * 0.6, color.b);
        colors.push(color.r * 0.1, color.g * 0.2, color.b * 0.5);
    }

    lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    lineGeometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

    const lineMaterial = new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.4,
        blending: THREE.AdditiveBlending
    });

    neuralLines = new THREE.LineSegments(lineGeometry, lineMaterial);
    aiGroup.add(neuralLines);

    // 2. Interactive AI Eye / Robot Arm Core
    const eyeGroup = new THREE.Group();
    eyeGroup.name = "aiEye";
    aiGroup.add(eyeGroup);

    // Central Pupil (Glowing Sphere)
    const pupilGeo = new THREE.SphereGeometry(1.5, 32, 32);
    const pupilMat = new THREE.MeshBasicMaterial({
        color: 0x00ffff,
        transparent: true,
        opacity: 0.9
    });
    aiEyePupil = new THREE.Mesh(pupilGeo, pupilMat);
    eyeGroup.add(aiEyePupil);

    // Concentric glowing rings rotating
    const ringCount = 3;
    const ringColors = [0x007aff, 0x00d2ff, 0x0040ff];
    for (let i = 0; i < ringCount; i++) {
        const ringGeo = new THREE.TorusGeometry(2.5 + i * 0.8, 0.05, 8, 64);
        const ringMat = new THREE.MeshBasicMaterial({
            color: ringColors[i],
            transparent: true,
            opacity: 0.7 - i * 0.15,
            wireframe: true
        });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.rotation.x = Math.random() * Math.PI;
        ring.rotation.y = Math.random() * Math.PI;
        eyeGroup.add(ring);
        aiEyeRings.push(ring);
    }

    // Particle streams group (Visualized data streams flow on hover)
    particleStreamsGroup = new THREE.Group();
    aiGroup.add(particleStreamsGroup);

    for (let i = 0; i < 40; i++) {
        const pGeo = new THREE.SphereGeometry(0.06, 8, 8);
        const pMat = new THREE.MeshBasicMaterial({ color: 0x00ffff, transparent: true, opacity: 0.8 });
        const p = new THREE.Mesh(pGeo, pMat);
        resetParticle(p);
        particleStreamsGroup.add(p);
    }
}

function resetParticle(p) {
    p.position.set(0, 0, 0);
    // Random direction vector
    const angle = Math.random() * Math.PI * 2;
    const zDir = (Math.random() - 0.5) * 2;
    const r = Math.sqrt(1 - zDir * zDir);
    p.velocity = new THREE.Vector3(Math.cos(angle) * r, Math.sin(angle) * r, zDir).multiplyScalar(0.15 + Math.random() * 0.25);
    p.life = 0;
    p.maxLife = 50 + Math.random() * 80;
}

// ==========================================
// PHASE 3: WEBDESIGN GRID & MOCKUP
// ==========================================
function createWebdesignPhase() {
    // 1. Grid room system (subtle grid floors and ceiling helper)
    gridHelper = new THREE.GridHelper(100, 50, 0x007aff, 0x222222);
    gridHelper.position.y = -10;
    gridHelper.material.opacity = 0.15;
    gridHelper.material.transparent = true;
    designGroup.add(gridHelper);

    const ceilingGrid = new THREE.GridHelper(100, 50, 0x007aff, 0x222222);
    ceilingGrid.position.y = 10;
    ceilingGrid.material.opacity = 0.15;
    ceilingGrid.material.transparent = true;
    designGroup.add(ceilingGrid);

    // 2. High-end Detailed 3D Web Mockup Container
    browserMockup = new THREE.Group();
    browserMockup.position.set(0, 0, 0);
    designGroup.add(browserMockup);

    // Browser plate (Backplate)
    const plateGeo = new THREE.BoxGeometry(14, 8, 0.2);
    const plateMat = new THREE.MeshStandardMaterial({
        color: 0x0c0d12,
        roughness: 0.2,
        metalness: 0.8,
        transparent: true,
        opacity: 0.95
    });
    const backplate = new THREE.Mesh(plateGeo, plateMat);
    browserMockup.add(backplate);

    // Browser Header Bar with dots
    const headerGeo = new THREE.BoxGeometry(14, 0.6, 0.25);
    const headerMat = new THREE.MeshStandardMaterial({ color: 0x151821, roughness: 0.3 });
    const header = new THREE.Mesh(headerGeo, headerMat);
    header.position.y = 3.7;
    browserMockup.add(header);

    // Tiny dots
    for (let i = 0; i < 3; i++) {
        const dotGeo = new THREE.SphereGeometry(0.08, 8, 8);
        const dotMat = new THREE.MeshBasicMaterial({ color: i === 0 ? 0xff5f56 : i === 1 ? 0xffbd2e : 0x27c93f });
        const dot = new THREE.Mesh(dotGeo, dotMat);
        dot.position.set(-6.5 + i * 0.3, 3.7, 0.15);
        browserMockup.add(dot);
    }

    // Construct 3 Mockup columns/cards for responsive visualization
    const cardWidth = 3.6;
    const cardHeight = 4.8;
    const cardGeo = new THREE.BoxGeometry(cardWidth, cardHeight, 0.1);
    const cardColors = [0x1a233a, 0x111c30, 0x142b47];

    for (let i = 0; i < 3; i++) {
        const cardMat = new THREE.MeshStandardMaterial({
            color: cardColors[i],
            roughness: 0.4,
            metalness: 0.7,
            transparent: true,
            opacity: 0.9
        });
        const card = new THREE.Mesh(cardGeo, cardMat);

        // Offset positions originally in columns
        card.originalCol = i - 1; // -1, 0, 1
        card.position.set(card.originalCol * 4.2, -0.4, 0.15);
        browserMockup.add(card);
        mockupCards.push(card);

        // Add visual text-like bars inside each card to simulate actual UI
        for (let j = 0; j < 3; j++) {
            const barGeo = new THREE.BoxGeometry(2.8, 0.2, 0.05);
            const barMat = new THREE.MeshBasicMaterial({ color: 0x007aff, transparent: true, opacity: 0.6 });
            const bar = new THREE.Mesh(barGeo, barMat);
            bar.position.set(0, 1.2 - j * 0.8, 0.08);
            card.add(bar);
        }
    }

    // Interactive web button that we eventually pass camera through
    const btnGeo = new THREE.BoxGeometry(3, 0.8, 0.3);
    const btnMat = new THREE.MeshStandardMaterial({
        color: 0x007aff,
        roughness: 0.1,
        metalness: 0.5,
        emissive: 0x003e8a,
        emissiveIntensity: 0.5
    });
    mockupButton = new THREE.Mesh(btnGeo, btnMat);
    mockupButton.position.set(0, -2.8, 0.2);
    browserMockup.add(mockupButton);
}

// ==========================================
// PHASE 4: THE ZETTA OFFICE & FINALE
// ==========================================
function createOfficePhase() {
    // A clean grid layout/room represent extreme minimalist office architecture
    const floorGeo = new THREE.PlaneGeometry(120, 120);
    const floorMat = new THREE.MeshStandardMaterial({
        color: 0xf1f3f7,
        roughness: 0.05,
        metalness: 0.1
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -8;
    officeGroup.add(floor);

    // Columns representing minimal architectural structure
    const columnGeo = new THREE.CylinderGeometry(0.3, 0.3, 16, 16);
    const columnMat = new THREE.MeshStandardMaterial({ color: 0xd9e1e8, roughness: 0.5 });

    for (let x = -20; x <= 20; x += 10) {
        if (x !== 0) {
            const col = new THREE.Mesh(columnGeo, columnMat);
            col.position.set(x, 0, -10);
            officeGroup.add(col);
        }
    }

    // Virtueller Fenster-Rahmen im Hintergrund (Virtual architectural window)
    const windowFrameGeo = new THREE.BoxGeometry(32, 16, 0.5);
    const windowFrameMat = new THREE.MeshStandardMaterial({ color: 0xb0c4de, roughness: 0.6 });
    const windowFrame = new THREE.Mesh(windowFrameGeo, windowFrameMat);
    windowFrame.position.set(0, 0, -20);
    officeGroup.add(windowFrame);

    // Through this window, render the Calm Obsidian Monolith floating
    const miniMonolithGeo = new THREE.BoxGeometry(6, 15, 3);
    const miniMonolithMat = new THREE.MeshStandardMaterial({
        color: 0x020205,
        roughness: 0.15,
        metalness: 0.95
    });
    const miniMonolith = new THREE.Mesh(miniMonolithGeo, miniMonolithMat);
    miniMonolith.position.set(0, 0, -32);
    officeGroup.add(miniMonolith);

    // Gentle mini monolith slats
    const miniSlatGeo = new THREE.BoxGeometry(6.2, 0.15, 3.1);
    const miniSlatMat = new THREE.MeshBasicMaterial({ color: 0x007aff });
    for (let k = -6; k <= 6; k += 2) {
        const miniSlat = new THREE.Mesh(miniSlatGeo, miniSlatMat);
        miniSlat.position.set(0, k * 1.0, -32);
        officeGroup.add(miniSlat);
    }
}

// ==========================================
// SCROLL & THEME INTERPOLATION LOGIC
// ==========================================
function updateTheme(theme) {
    if (theme === 'dark') {
        document.body.classList.remove('light-theme');
        scene.background.setHex(0x050505);
        scene.fog.color.setHex(0x050505);
        ambientLight.color.setHex(0x0a1128);
        dirLight2.color.setHex(0x333333);
    } else {
        document.body.classList.add('light-theme');
        scene.background.setHex(0xf7f9fc);
        scene.fog.color.setHex(0xf7f9fc);
        ambientLight.color.setHex(0xdce5f0);
        dirLight2.color.setHex(0x888888);
    }
}

function handleScrollTransitions(scrollVal) {
    // scrollVal ranges from 0 to 1
    const totalDist = -500; // Total Z depth

    // Smooth camera path calculation
    let currentTheme = 'dark';
    let targetCamZ = PATH_POSITIONS.hero.camZ;
    let targetCamY = PATH_POSITIONS.hero.camY;
    let targetLookZ = PATH_POSITIONS.hero.lookZ;

    if (scrollVal <= 0.25) {
        // Phase 1 -> Phase 2
        const t = scrollVal / 0.25;
        targetCamZ = THREE.MathUtils.lerp(PATH_POSITIONS.hero.camZ, PATH_POSITIONS.monolithPass.camZ, t);
        targetCamY = THREE.MathUtils.lerp(PATH_POSITIONS.hero.camY, PATH_POSITIONS.monolithPass.camY, t);
        targetLookZ = THREE.MathUtils.lerp(PATH_POSITIONS.hero.lookZ, PATH_POSITIONS.monolithPass.lookZ, t);

        // As we penetrate the monolith, fade the outer opacity of monolith to let us glide through seamlessly
        const opacityVal = THREE.MathUtils.clamp((PATH_POSITIONS.monolithPass.camZ - targetCamZ) / -20, 0, 1);
        monolithMesh.material.transparent = true;
        monolithMesh.material.opacity = 1 - opacityVal;
        lamellaeMeshes.forEach(s => {
            s.material.opacity = (1 - opacityVal) * 0.8;
        });

        currentTheme = 'dark';
    }
    else if (scrollVal > 0.25 && scrollVal <= 0.5) {
        // Phase 2 (AI automation)
        const t = (scrollVal - 0.25) / 0.25;
        targetCamZ = THREE.MathUtils.lerp(PATH_POSITIONS.monolithPass.camZ, PATH_POSITIONS.aiRoom.camZ, t);
        targetCamY = THREE.MathUtils.lerp(PATH_POSITIONS.monolithPass.camY, PATH_POSITIONS.aiRoom.camY, t);
        targetLookZ = THREE.MathUtils.lerp(PATH_POSITIONS.monolithPass.lookZ, PATH_POSITIONS.aiRoom.lookZ, t);

        currentTheme = 'dark';
    }
    else if (scrollVal > 0.5 && scrollVal <= 0.7) {
        // Phase 2 Pass -> Phase 3 (Grid room entry)
        const t = (scrollVal - 0.5) / 0.2;
        targetCamZ = THREE.MathUtils.lerp(PATH_POSITIONS.aiRoom.camZ, PATH_POSITIONS.aiPass.camZ, t);
        targetCamY = THREE.MathUtils.lerp(PATH_POSITIONS.aiRoom.camY, PATH_POSITIONS.aiPass.camY, t);
        targetLookZ = THREE.MathUtils.lerp(PATH_POSITIONS.aiRoom.lookZ, PATH_POSITIONS.aiPass.lookZ, t);

        // Pass through AI Eye pupil
        const opacityVal = THREE.MathUtils.clamp((PATH_POSITIONS.aiPass.camZ - targetCamZ) / -25, 0, 1);
        aiEyePupil.material.opacity = 1 - opacityVal;
        aiEyeRings.forEach(r => r.material.opacity = (1 - opacityVal) * 0.6);

        currentTheme = 'dark';
    }
    else if (scrollVal > 0.7 && scrollVal <= 0.85) {
        // Phase 3 (Grid room)
        const t = (scrollVal - 0.7) / 0.15;
        targetCamZ = THREE.MathUtils.lerp(PATH_POSITIONS.aiPass.camZ, PATH_POSITIONS.designRoom.camZ, t);
        targetCamY = THREE.MathUtils.lerp(PATH_POSITIONS.aiPass.camY, PATH_POSITIONS.designRoom.camY, t);
        targetLookZ = THREE.MathUtils.lerp(PATH_POSITIONS.aiPass.lookZ, PATH_POSITIONS.designRoom.lookZ, t);

        currentTheme = 'dark';
    }
    else {
        // Phase 3 Pass -> Phase 4 (Zetta Office)
        const t = (scrollVal - 0.85) / 0.15;
        targetCamZ = THREE.MathUtils.lerp(PATH_POSITIONS.designRoom.camZ, PATH_POSITIONS.officeRoom.camZ, t);
        targetCamY = THREE.MathUtils.lerp(PATH_POSITIONS.designRoom.camY, PATH_POSITIONS.officeRoom.camY, t);
        targetLookZ = THREE.MathUtils.lerp(PATH_POSITIONS.designRoom.lookZ, PATH_POSITIONS.officeRoom.lookZ, t);

        // Pass directly through Mockup button
        const opacityVal = THREE.MathUtils.clamp((PATH_POSITIONS.officeRoom.camZ - targetCamZ) / -30, 0, 1);
        mockupButton.material.transparent = true;
        mockupButton.material.opacity = 1 - opacityVal;

        currentTheme = 'light';
    }

    // Apply smooth positions to camera
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 0.08);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.08);

    // Calculate targeted smooth LookAt point
    const currentLookZ = THREE.MathUtils.lerp(camera.position.z - 30, targetLookZ, 0.08);
    camera.lookAt(new THREE.Vector3(0, 0, currentLookZ));

    // Dynamic color/theme transitions based on active lookAt position
    updateTheme(currentTheme);

    // Responsive Mockup Layout triggers dynamically in real-time based on active section
    // Simulated dynamic layout widths
    if (scrollVal > 0.65 && scrollVal < 0.88) {
        // Interactive resizing based on mouse distance or drag
        targetMockupWidth = 14 + mouse.x * 6; // changes width dynamically on mouse movement
    } else {
        targetMockupWidth = 14;
    }
}

// ==========================================
// INTERACTION & EVENTS
// ==========================================
function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

function onMouseMove(event) {
    event.preventDefault();
    // Normalize coordinates (-1 to +1)
    mouse.targetX = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.targetY = -(event.clientY / window.innerHeight) * 2 + 1;

    // Standard drag interaction for mockup when dragging mouse
    if (isDraggingMockup) {
        const deltaX = event.clientX - previousMousePosition.x;
        const deltaY = event.clientY - previousMousePosition.y;

        mockupRotation.y += deltaX * 0.007;
        mockupRotation.x += deltaY * 0.007;

        previousMousePosition = { x: event.clientX, y: event.clientY };
    }

    // AI Eye Raycast detection
    checkEyeHover(event);
}

function onMouseDown(event) {
    isDraggingMockup = true;
    previousMousePosition = {
        x: event.clientX,
        y: event.clientY
    };
}

function onMouseUp() {
    isDraggingMockup = false;
}

function onScroll() {
    // Fetch total scrollable bounds
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (maxScroll > 0) {
        targetScrollY = window.scrollY;
        scrollPercent = targetScrollY / maxScroll;
    }
}

function checkEyeHover(event) {
    // Raycaster to check if hovering the AI Eye
    const raycaster = new THREE.Raycaster();
    const mouseVector = new THREE.Vector2(mouse.targetX, mouse.targetY);
    raycaster.setFromCamera(mouseVector, camera);

    const intersects = raycaster.intersectObjects(aiGroup.children, true);
    let eyeFound = false;

    for (let intersect of intersects) {
        let parentObj = intersect.object;
        while (parentObj) {
            if (parentObj.name === "aiEye") {
                eyeFound = true;
                break;
            }
            parentObj = parentObj.parent;
        }
    }

    isHoveringEye = eyeFound;
}

// ==========================================
// RENDER LOOP & ANIMATION
// ==========================================
function animate() {
    requestAnimationFrame(animate);

    const time = Date.now() * 0.001;

    // 1. Mouse Lerping for elegant parallax
    mouse.x += (mouse.targetX - mouse.x) * 0.05;
    mouse.y += (mouse.targetY - mouse.y) * 0.05;

    // Parallax on main container
    mainGroup.rotation.y = mouse.x * 0.025;
    mainGroup.rotation.x = -mouse.y * 0.025;

    // 2. Monolith Slow Breath & Animation
    const scaleFactor = 1.0 + Math.sin(time * 2.0) * 0.015;
    const brightness = 1.0 + Math.sin(time * 2.0) * 0.5;

    lamellaeMeshes.forEach((slat, index) => {
        // Alternate pulsing breathing scale
        slat.scale.set(scaleFactor, 1, scaleFactor);
        slat.material.emissiveIntensity = brightness * 1.5;
    });

    // 3. AI Eye Rotation & Hover States
    const eye = aiGroup.getObjectByName("aiEye");
    if (eye) {
        const speedMultiplier = isHoveringEye ? 4.5 : 1.0;
        eye.rotation.y += 0.008 * speedMultiplier;

        // Pupil glow
        aiEyePupil.scale.setScalar(1.0 + Math.sin(time * 5.0) * 0.05 * speedMultiplier);

        // Inner rings rotating opposite directions
        aiEyeRings.forEach((ring, index) => {
            const direction = index % 2 === 0 ? 1 : -1;
            ring.rotation.x += 0.005 * direction * speedMultiplier;
            ring.rotation.z += 0.004 * direction * speedMultiplier;
        });
    }

    // AI Particles Streaming Logic
    particleStreamsGroup.children.forEach(p => {
        p.position.add(p.velocity);
        p.life++;

        // If hovering, extend particle speeds or colors
        if (isHoveringEye) {
            p.material.color.setHex(0x00ffff);
            p.scale.setScalar(1.5);
        } else {
            p.material.color.setHex(0x007aff);
            p.scale.setScalar(1.0);
        }

        if (p.life >= p.maxLife) {
            resetParticle(p);
        }
    });

    // 4. Webdesign Responsive Layout interpolation
    // Lerp mockup actual width
    mockupWidth += (targetMockupWidth - mockupWidth) * 0.08;

    // Rescale background plate
    const plate = browserMockup.children[0];
    if (plate) {
        plate.scale.x = mockupWidth / 14;
    }
    const header = browserMockup.children[1];
    if (header) {
        header.scale.x = mockupWidth / 14;
    }

    // Rearrange columns dynamically in real-time (Simulate Responsive Design in 3D!)
    const columnCount = 3;
    mockupCards.forEach((card, index) => {
        if (mockupWidth < 10) {
            // Narrow screen layout: stack elements vertically or compact them
            // Single Column Stack
            const targetX = 0;
            const targetY = 1.2 - index * 1.6;
            const targetScale = 0.65;
            card.position.x += (targetX - card.position.x) * 0.1;
            card.position.y += (targetY - card.position.y) * 0.1;
            card.scale.setScalar(THREE.MathUtils.lerp(card.scale.x, targetScale, 0.1));
        } else {
            // Standard multi-column desktop layout
            const targetX = card.originalCol * (mockupWidth * 0.3);
            const targetY = -0.4;
            const targetScale = 1.0;
            card.position.x += (targetX - card.position.x) * 0.1;
            card.position.y += (targetY - card.position.y) * 0.1;
            card.scale.setScalar(THREE.MathUtils.lerp(card.scale.x, targetScale, 0.1));
        }
    });

    // Drag rotation of the Mockup container
    if (!isDraggingMockup) {
        // Gently return to original angles
        mockupRotation.y += (0.3 - mockupRotation.y) * 0.05;
        mockupRotation.x += (0.0 - mockupRotation.x) * 0.05;
    }
    browserMockup.rotation.y = mockupRotation.y;
    browserMockup.rotation.x = mockupRotation.x;

    // 5. Scroll Transition updates camera paths smoothly
    currentScrollY += (targetScrollY - currentScrollY) * 0.08;
    const scrollMax = document.documentElement.scrollHeight - window.innerHeight;
    const currentPercent = scrollMax > 0 ? currentScrollY / scrollMax : 0;

    handleScrollTransitions(currentPercent);

    // 6. Draw Scene
    renderer.render(scene, camera);
}

// Start everything on load
window.onload = () => {
    init();
};
