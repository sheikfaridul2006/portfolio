/**
 * ============================================================================
 * HERO SECTION - REAL-TIME INTERACTIVE 3D DEVELOPER WORKSPACE
 * Built with Three.js (WebGL)
 * Features:
 * - Detailed 3D Laptop with dynamic CanvasTexture code editor
 * - Floating 3D technology badges (React, Flutter, JavaScript, Node.js, Python)
 * - Abstract electric-blue geometric shapes (wireframe icosahedron, torus, sphere)
 * - Ambient floating particles with depth
 * - Studio lighting & soft ambient contact shadow
 * - Mouse-responsive parallax & interactive hover raycasting
 * - WebGL detection & reduced-motion accessibility support
 * ============================================================================
 */

(function () {
  'use strict';

  // Check reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const container = document.getElementById('hero-3d-container');
  const canvas = document.getElementById('hero-three-canvas');
  const fallback = document.getElementById('hero-3d-fallback');

  if (!container || !canvas) return;

  // WebGL Availability Check
  function isWebGLAvailable() {
    try {
      const testCanvas = document.createElement('canvas');
      return !!(window.WebGLRenderingContext && (testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl')));
    } catch (e) {
      return false;
    }
  }

  // If Three.js is not loaded or WebGL is unavailable, show the CSS fallback
  if (typeof THREE === 'undefined' || !isWebGLAvailable()) {
    if (fallback) fallback.style.display = 'block';
    if (canvas) canvas.style.display = 'none';
    return;
  }

  // Scene, Camera, Renderer
  const scene = new THREE.Scene();

  const width = container.clientWidth || 600;
  const height = container.clientHeight || 550;

  const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
  camera.position.set(0, 1.0, 7.2);

  const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance'
  });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  // Master Group for Mouse Parallax
  const mainGroup = new THREE.Group();
  scene.add(mainGroup);

  // ==========================================================================
  // LIGHTING SETUP (STUDIO LIGHTING WITH ELECTRIC BLUE ACCENTS)
  // ==========================================================================
  const ambientLight = new THREE.AmbientLight(0xeaf0ff, 0.85);
  scene.add(ambientLight);

  // Key directional light (Pure white studio light)
  const keyLight = new THREE.DirectionalLight(0xffffff, 1.2);
  keyLight.position.set(5, 8, 6);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.width = 1024;
  keyLight.shadow.mapSize.height = 1024;
  scene.add(keyLight);

  // Electric Blue Rim Light (Behind objects for edge definition)
  const blueRimLight = new THREE.PointLight(0x2864ff, 3.2, 20);
  blueRimLight.position.set(-4, 3, 2);
  scene.add(blueRimLight);

  // Soft Cyan Fill Light
  const cyanFillLight = new THREE.PointLight(0x60a5fa, 1.8, 15);
  cyanFillLight.position.set(4, -2, 3);
  scene.add(cyanFillLight);

  // ==========================================================================
  // 1. 3D LAPTOP MODEL
  // ==========================================================================
  const laptopGroup = new THREE.Group();
  laptopGroup.position.set(0, -0.3, 0);
  laptopGroup.rotation.y = -Math.PI * 0.08;
  mainGroup.add(laptopGroup);

  // Material: Charcoal Aluminum
  const aluminumMaterial = new THREE.MeshStandardMaterial({
    color: 0x17191f,
    metalness: 0.85,
    roughness: 0.25
  });

  // Base
  const baseGeometry = new THREE.BoxGeometry(3.3, 0.14, 2.3);
  const laptopBase = new THREE.Mesh(baseGeometry, aluminumMaterial);
  laptopBase.castShadow = true;
  laptopBase.receiveShadow = true;
  laptopGroup.add(laptopBase);

  // Trackpad
  const trackpadGeometry = new THREE.BoxGeometry(1.0, 0.015, 0.7);
  const trackpadMaterial = new THREE.MeshStandardMaterial({
    color: 0x222630,
    metalness: 0.7,
    roughness: 0.3
  });
  const trackpad = new THREE.Mesh(trackpadGeometry, trackpadMaterial);
  trackpad.position.set(0, 0.08, 0.65);
  laptopGroup.add(trackpad);

  // Keyboard Well
  const keyboardWellGeo = new THREE.BoxGeometry(2.9, 0.02, 1.15);
  const keyboardWellMat = new THREE.MeshStandardMaterial({
    color: 0x0f1115,
    metalness: 0.6,
    roughness: 0.6
  });
  const keyboardWell = new THREE.Mesh(keyboardWellGeo, keyboardWellMat);
  keyboardWell.position.set(0, 0.075, -0.35);
  laptopGroup.add(keyboardWell);

  // Hinge
  const hingeGeo = new THREE.CylinderGeometry(0.06, 0.06, 3.1, 16);
  const hingeMat = new THREE.MeshStandardMaterial({ color: 0x0f1115, metalness: 0.9, roughness: 0.2 });
  const hinge = new THREE.Mesh(hingeGeo, hingeMat);
  hinge.rotation.z = Math.PI / 2;
  hinge.position.set(0, 0.08, -1.1);
  laptopGroup.add(hinge);

  // Screen Lid Group (Angled back)
  const screenLidGroup = new THREE.Group();
  screenLidGroup.position.set(0, 0.08, -1.1);
  screenLidGroup.rotation.x = -Math.PI * 0.16; // Opened ~110 degrees
  laptopGroup.add(screenLidGroup);

  // Screen Back Lid
  const lidBackGeo = new THREE.BoxGeometry(3.3, 2.2, 0.08);
  const lidBack = new THREE.Mesh(lidBackGeo, aluminumMaterial);
  lidBack.position.set(0, 1.1, 0);
  lidBack.castShadow = true;
  screenLidGroup.add(lidBack);

  // Screen Bezel
  const bezelGeo = new THREE.PlaneGeometry(3.2, 2.1);
  const bezelMat = new THREE.MeshStandardMaterial({ color: 0x0b0d11, roughness: 0.4 });
  const bezel = new THREE.Mesh(bezelGeo, bezelMat);
  bezel.position.set(0, 1.1, 0.045);
  screenLidGroup.add(bezel);

  // Screen Display with Dynamic CanvasTexture (Code Editor)
  function createCodeEditorTexture() {
    const codeCanvas = document.createElement('canvas');
    codeCanvas.width = 1024;
    codeCanvas.height = 680;
    const ctx = codeCanvas.getContext('2d');

    // Background
    ctx.fillStyle = '#0f121a';
    ctx.fillRect(0, 0, codeCanvas.width, codeCanvas.height);

    // Top editor bar
    ctx.fillStyle = '#171c26';
    ctx.fillRect(0, 0, codeCanvas.width, 54);

    // Window controls
    ctx.fillStyle = '#ff5f56';
    ctx.beginPath(); ctx.arc(30, 27, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffbd2e';
    ctx.beginPath(); ctx.arc(54, 27, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#27c93f';
    ctx.beginPath(); ctx.arc(78, 27, 8, 0, Math.PI * 2); ctx.fill();

    // Editor tab
    ctx.fillStyle = '#202838';
    ctx.fillRect(110, 10, 240, 44);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 20px "Space Grotesk", sans-serif';
    ctx.fillText('SheikFaridul.tsx', 135, 38);

    // Electric blue tab indicator
    ctx.fillStyle = '#2864ff';
    ctx.fillRect(110, 50, 240, 4);

    // Code lines
    ctx.font = '22px "JetBrains Mono", monospace';
    const lines = [
      { text: '// Sheik Faridul M — Full Stack & Flutter Developer', color: '#5A6072' },
      { text: 'import { Innovation, UI, Motion } from "@future/web";', color: '#2864ff' },
      { text: 'import { FlutterMobileApp } from "@flutter/core";', color: '#60a5fa' },
      { text: '', color: '#ffffff' },
      { text: 'export const DeveloperProfile = () => {', color: '#e2e8f0' },
      { text: '  const focus = ["React.js", "Flutter", "Node.js", "MySQL"];', color: '#93c5fd' },
      { text: '  const objective = "Building digital experiences beyond the ordinary.";', color: '#38bdf8' },
      { text: '', color: '#ffffff' },
      { text: '  return (', color: '#e2e8f0' },
      { text: '    <Experience status="Verified" location="Coimbatore, TN">', color: '#2864ff' },
      { text: '      <Passion engineering="Practical & Elegant" />', color: '#60a5fa' },
      { text: '    </Experience>', color: '#2864ff' },
      { text: '  );', color: '#e2e8f0' },
      { text: '};', color: '#e2e8f0' }
    ];

    let startY = 100;
    lines.forEach((line, index) => {
      // Line numbers
      ctx.fillStyle = '#333b4f';
      ctx.fillText((index + 1).toString().padStart(2, ' '), 30, startY);

      // Line text
      ctx.fillStyle = line.color;
      ctx.fillText(line.text, 80, startY);
      startY += 38;
    });

    const texture = new THREE.CanvasTexture(codeCanvas);
    texture.minFilter = THREE.LinearFilter;
    return texture;
  }

  const codeTexture = createCodeEditorTexture();
  const screenGeo = new THREE.PlaneGeometry(2.95, 1.9);
  const screenMat = new THREE.MeshStandardMaterial({
    map: codeTexture,
    emissive: 0x2864ff,
    emissiveIntensity: 0.18,
    roughness: 0.3
  });
  const screen = new THREE.Mesh(screenGeo, screenMat);
  screen.position.set(0, 1.1, 0.05);
  screenLidGroup.add(screen);

  // Soft Ambient Contact Shadow Under Laptop
  const shadowPlaneGeo = new THREE.PlaneGeometry(5.5, 4.0);
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = 256;
  shadowCanvas.height = 256;
  const shadowCtx = shadowCanvas.getContext('2d');
  const gradient = shadowCtx.createRadialGradient(128, 128, 10, 128, 128, 120);
  gradient.addColorStop(0, 'rgba(23, 25, 31, 0.45)');
  gradient.addColorStop(0.5, 'rgba(40, 100, 255, 0.15)');
  gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
  shadowCtx.fillStyle = gradient;
  shadowCtx.fillRect(0, 0, 256, 256);

  const shadowTexture = new THREE.CanvasTexture(shadowCanvas);
  const shadowMat = new THREE.MeshBasicMaterial({
    map: shadowTexture,
    transparent: true,
    opacity: 0.65
  });
  const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowMat);
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.set(0, -0.4, 0);
  mainGroup.add(shadowPlane);

  // ==========================================================================
  // 2. FLOATING 3D TECHNOLOGY BADGES (REACT, FLUTTER, JS, NODE, PYTHON)
  // ==========================================================================
  const interactiveObjects = [];

  function createTechBadgeTexture(name, symbol, primaryColor) {
    const badgeCanvas = document.createElement('canvas');
    badgeCanvas.width = 320;
    badgeCanvas.height = 110;
    const ctx = badgeCanvas.getContext('2d');

    // Rounded rectangle glass background
    ctx.fillStyle = '#17191f';
    ctx.roundRect(4, 4, 312, 102, 24);
    ctx.fill();

    // Border
    ctx.strokeStyle = primaryColor;
    ctx.lineWidth = 4;
    ctx.roundRect(4, 4, 312, 102, 24);
    ctx.stroke();

    // Symbol / Icon circle
    ctx.fillStyle = primaryColor;
    ctx.beginPath();
    ctx.arc(55, 55, 30, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 24px "Space Grotesk", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(symbol, 55, 57);

    // Text label
    ctx.textAlign = 'left';
    ctx.font = 'bold 28px "Space Grotesk", sans-serif';
    ctx.fillText(name, 105, 58);

    const texture = new THREE.CanvasTexture(badgeCanvas);
    texture.minFilter = THREE.LinearFilter;
    return texture;
  }

  const techBadgesData = [
    { name: 'React.js', symbol: '⚛', color: '#61dafb', x: -2.8, y: 2.2, z: 0.6, speed: 1.2 },
    { name: 'Flutter', symbol: '⚡', color: '#42a5f5', x: 2.7, y: 2.3, z: 0.4, speed: 1.4 },
    { name: 'JavaScript', symbol: 'JS', color: '#f7df1e', x: -3.1, y: 0.3, z: 1.0, speed: 1.0 },
    { name: 'Node.js', symbol: '⬢', color: '#5fa04e', x: 3.0, y: 0.2, z: 0.8, speed: 1.3 },
    { name: 'Python', symbol: 'Py', color: '#38bdf8', x: 2.3, y: -1.7, z: 1.1, speed: 1.1 }
  ];

  techBadgesData.forEach((data) => {
    const badgeTexture = createTechBadgeTexture(data.name, data.symbol, data.color);
    const badgeGeo = new THREE.PlaneGeometry(1.6, 0.55);
    const badgeMat = new THREE.MeshStandardMaterial({
      map: badgeTexture,
      transparent: true,
      roughness: 0.2,
      metalness: 0.5,
      side: THREE.DoubleSide
    });
    const badgeMesh = new THREE.Mesh(badgeGeo, badgeMat);
    badgeMesh.position.set(data.x, data.y, data.z);

    // Store custom float parameters
    badgeMesh.userData = {
      baseX: data.x,
      baseY: data.y,
      baseZ: data.z,
      speed: data.speed,
      phase: Math.random() * Math.PI * 2,
      isHovered: false,
      name: data.name
    };

    mainGroup.add(badgeMesh);
    interactiveObjects.push(badgeMesh);
  });

  // ==========================================================================
  // 3. ABSTRACT ELECTRIC-BLUE GEOMETRIC SHAPES
  // ==========================================================================
  
  // A. Floating Electric Blue Sphere with Subtle Specular Gloss
  const sphereGeo = new THREE.SphereGeometry(0.55, 32, 32);
  const sphereMat = new THREE.MeshStandardMaterial({
    color: 0x2864ff,
    metalness: 0.88,
    roughness: 0.15,
    emissive: 0x1d4ed8,
    emissiveIntensity: 0.25
  });
  const floatingSphere = new THREE.Mesh(sphereGeo, sphereMat);
  floatingSphere.position.set(-2.2, -1.4, 1.2);
  mainGroup.add(floatingSphere);

  // B. Floating Wireframe Icosahedron
  const icoGeo = new THREE.IcosahedronGeometry(0.65, 1);
  const icoMat = new THREE.MeshStandardMaterial({
    color: 0x2864ff,
    wireframe: true,
    transparent: true,
    opacity: 0.65
  });
  const wireframeIco = new THREE.Mesh(icoGeo, icoMat);
  wireframeIco.position.set(2.8, 1.1, -0.6);
  mainGroup.add(wireframeIco);

  // C. Floating Torus Ring
  const torusGeo = new THREE.TorusGeometry(0.55, 0.08, 16, 64);
  const torusMat = new THREE.MeshStandardMaterial({
    color: 0x2864ff,
    metalness: 0.8,
    roughness: 0.2
  });
  const torusMesh = new THREE.Mesh(torusGeo, torusMat);
  torusMesh.position.set(-1.6, 2.5, -0.8);
  torusMesh.rotation.x = Math.PI * 0.3;
  mainGroup.add(torusMesh);

  // ==========================================================================
  // 4. FLOATING PARTICLES WITH DEPTH
  // ==========================================================================
  const particleCount = 140;
  const particleGeo = new THREE.BufferGeometry();
  const particlePositions = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount * 3; i += 3) {
    particlePositions[i] = (Math.random() - 0.5) * 12;
    particlePositions[i + 1] = (Math.random() - 0.5) * 8;
    particlePositions[i + 2] = (Math.random() - 0.5) * 6;
  }
  particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

  const particleMat = new THREE.PointsMaterial({
    color: 0x2864ff,
    size: 0.06,
    transparent: true,
    opacity: 0.55
  });
  const particles = new THREE.Points(particleGeo, particleMat);
  mainGroup.add(particles);

  // ==========================================================================
  // 5. MOUSE PARALLAX & HOVER RAYCASTER
  // ==========================================================================
  const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
  const raycaster = new THREE.Raycaster();
  const mouseVec = new THREE.Vector2();

  function onMouseMove(e) {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.clientX - rect.left;
    const clientY = e.clientY - rect.top;

    mouse.targetX = (clientX / rect.width) * 2 - 1;
    mouse.targetY = -(clientY / rect.height) * 2 + 1;

    mouseVec.x = mouse.targetX;
    mouseVec.y = mouse.targetY;
  }

  window.addEventListener('mousemove', onMouseMove);

  // Window Resize Handler
  function onWindowResize() {
    const newWidth = container.clientWidth;
    const newHeight = container.clientHeight;
    camera.aspect = newWidth / newHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(newWidth, newHeight);
  }

  window.addEventListener('resize', onWindowResize);

  // ==========================================================================
  // 6. ANIMATION & RENDER LOOP
  // ==========================================================================
  let clock = new THREE.Clock();
  let isRunning = true;

  function animate() {
    if (!isRunning) return;

    requestAnimationFrame(animate);

    const elapsedTime = clock.getElapsedTime();

    if (!prefersReducedMotion) {
      // Smooth Camera & Group Parallax Lerp
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      mainGroup.rotation.y = mouse.x * 0.18;
      mainGroup.rotation.x = -mouse.y * 0.12;

      // Floating Laptop Motion
      laptopGroup.position.y = -0.3 + Math.sin(elapsedTime * 1.2) * 0.06;
      laptopGroup.rotation.z = Math.sin(elapsedTime * 0.9) * 0.02;

      // Floating Tech Badges (Harmonic Wave Float)
      interactiveObjects.forEach((badge) => {
        const u = badge.userData;
        const hoverOffset = u.isHovered ? 1.2 : 1.0;
        badge.position.y = u.baseY + Math.sin(elapsedTime * u.speed + u.phase) * 0.09;
        badge.position.x = u.baseX + Math.cos(elapsedTime * 0.8 + u.phase) * 0.04;

        // Smooth scale on hover
        badge.scale.lerp(new THREE.Vector3(hoverOffset, hoverOffset, hoverOffset), 0.1);
      });

      // Floating Geometry Rotations
      floatingSphere.position.y = -1.4 + Math.sin(elapsedTime * 1.5) * 0.08;
      floatingSphere.rotation.y += 0.008;

      wireframeIco.rotation.x += 0.006;
      wireframeIco.rotation.y += 0.009;
      wireframeIco.position.y = 1.1 + Math.sin(elapsedTime * 1.3) * 0.07;

      torusMesh.rotation.z += 0.01;
      torusMesh.position.y = 2.5 + Math.sin(elapsedTime * 1.1) * 0.06;

      // Drifting particles
      particles.rotation.y = elapsedTime * 0.02;
    }

    // Raycast for hover state on technology badges
    raycaster.setFromCamera(mouseVec, camera);
    const intersects = raycaster.intersectObjects(interactiveObjects);

    interactiveObjects.forEach((b) => (b.userData.isHovered = false));
    if (intersects.length > 0) {
      intersects[0].object.userData.isHovered = true;
      canvas.style.cursor = 'pointer';
    } else {
      canvas.style.cursor = 'default';
    }

    renderer.render(scene, camera);
  }

  // Battery saving on hidden tab
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      isRunning = false;
    } else {
      isRunning = true;
      clock.start();
      animate();
    }
  });

  animate();
})();

