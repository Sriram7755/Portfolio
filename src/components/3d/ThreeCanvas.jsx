import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import './ThreeCanvas.css';

const ThreeCanvas = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    // --- 1. SCENE, CAMERA & RENDERER SETUP ---
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x07090e, 0.012);

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 3, 25);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x07090e, 0); // Transparent background allowing theme overlays

    currentMount.appendChild(renderer.domElement);

    // --- 2. VIBRANT LIGHTING SYSTEM ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const blueSpotLight = new THREE.SpotLight(0x3b82f6, 6);
    blueSpotLight.position.set(0, 25, 20);
    blueSpotLight.angle = Math.PI / 3;
    blueSpotLight.penumbra = 0.8;
    scene.add(blueSpotLight);

    const violetPointLight = new THREE.PointLight(0x8b5cf6, 5, 80);
    violetPointLight.position.set(12, 8, -20);
    scene.add(violetPointLight);

    const cyanPointLight = new THREE.PointLight(0x06b6d4, 5, 80);
    cyanPointLight.position.set(-12, -4, -60);
    scene.add(cyanPointLight);

    const emeraldPointLight = new THREE.PointLight(0x10b981, 4, 80);
    emeraldPointLight.position.set(10, 6, -140);
    scene.add(emeraldPointLight);

    // --- 3. 3D CYBER GRID FLOOR ---
    const gridHelper = new THREE.GridHelper(300, 60, 0x06b6d4, 0x1e1b4b);
    gridHelper.position.set(0, -8, -120);
    scene.add(gridHelper);

    // --- 4. 3D ENVIRONMENT ZONES & OBJECTS ---

    // A. Floating Particle Starfield
    const particleCount = window.innerWidth < 768 ? 800 : 2200;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    const colorBlue = new THREE.Color(0x3b82f6);
    const colorViolet = new THREE.Color(0x8b5cf6);
    const colorCyan = new THREE.Color(0x06b6d4);

    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 140;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 140;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 400;

      const chosenColor = i % 3 === 0 ? colorBlue : i % 3 === 1 ? colorViolet : colorCyan;
      particleColors[i * 3] = chosenColor.r;
      particleColors[i * 3 + 1] = chosenColor.g;
      particleColors[i * 3 + 2] = chosenColor.b;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.7,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // B. HERO ZONE: 3D Spinning Cyber Tech Core
    const heroCoreGroup = new THREE.Group();
    heroCoreGroup.position.set(0, 2, -5);

    // Inner Glowing Sphere
    const innerSphereGeo = new THREE.SphereGeometry(2.2, 32, 32);
    const innerSphereMat = new THREE.MeshStandardMaterial({
      color: 0x06b6d4,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.6,
      roughness: 0.2,
    });
    const innerSphere = new THREE.Mesh(innerSphereGeo, innerSphereMat);
    heroCoreGroup.add(innerSphere);

    // Outer Wireframe Polyhedron
    const outerPolyGeo = new THREE.IcosahedronGeometry(3.6, 1);
    const outerPolyMat = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      wireframe: true,
    });
    const outerPoly = new THREE.Mesh(outerPolyGeo, outerPolyMat);
    heroCoreGroup.add(outerPoly);

    // Orbit Ring 1
    const ring1Geo = new THREE.TorusGeometry(4.8, 0.08, 16, 100);
    const ring1Mat = new THREE.MeshBasicMaterial({ color: 0x3b82f6 });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 3;
    heroCoreGroup.add(ring1);

    // Orbit Ring 2
    const ring2Geo = new THREE.TorusGeometry(5.8, 0.08, 16, 100);
    const ring2Mat = new THREE.MeshBasicMaterial({ color: 0xa855f7 });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.y = Math.PI / 4;
    heroCoreGroup.add(ring2);

    scene.add(heroCoreGroup);

    // C. ZONE 1: About / Developer Workspace
    const workspaceGroup = new THREE.Group();
    workspaceGroup.position.set(0, 0, -50);

    // Desk Base
    const deskGeo = new THREE.BoxGeometry(16, 0.4, 6);
    const deskMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3, metalness: 0.8 });
    const desk = new THREE.Mesh(deskGeo, deskMat);
    desk.position.set(0, -3, 0);
    workspaceGroup.add(desk);

    // Holographic Displays
    const monitorGeo = new THREE.PlaneGeometry(6, 3.8);
    const monitorMat = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      wireframe: true,
      side: THREE.DoubleSide,
    });

    const screenCenter = new THREE.Mesh(monitorGeo, monitorMat);
    screenCenter.position.set(0, 0, -1);
    workspaceGroup.add(screenCenter);

    const screenLeft = new THREE.Mesh(monitorGeo, monitorMat);
    screenLeft.position.set(-6.5, 0, 0.5);
    screenLeft.rotation.y = 0.35;
    workspaceGroup.add(screenLeft);

    const screenRight = new THREE.Mesh(monitorGeo, monitorMat);
    screenRight.position.set(6.5, 0, 0.5);
    screenRight.rotation.y = -0.35;
    workspaceGroup.add(screenRight);

    scene.add(workspaceGroup);

    // D. ZONE 2: Tech Workshop Orbs (Skills)
    const techGroup = new THREE.Group();
    techGroup.position.set(0, 0, -110);

    const polyKnotGeo = new THREE.TorusKnotGeometry(3, 0.8, 100, 16);
    const polyKnotMat = new THREE.MeshStandardMaterial({
      color: 0x6366f1,
      wireframe: true,
      emissive: 0x3b82f6,
      emissiveIntensity: 0.4,
    });
    const techKnot = new THREE.Mesh(polyKnotGeo, polyKnotMat);
    techKnot.position.set(-9, 2, 0);
    techGroup.add(techKnot);

    const octaGeo = new THREE.OctahedronGeometry(3.5, 0);
    const octaMat = new THREE.MeshStandardMaterial({
      color: 0x8b5cf6,
      wireframe: true,
      emissive: 0xa855f7,
      emissiveIntensity: 0.4,
    });
    const techOcta = new THREE.Mesh(octaGeo, octaMat);
    techOcta.position.set(9, -1, -5);
    techGroup.add(techOcta);

    scene.add(techGroup);

    // E. ZONE 3: Project Laboratory Hologram Stations
    const labGroup = new THREE.Group();
    labGroup.position.set(0, 0, -170);

    const pedGeo = new THREE.CylinderGeometry(4.5, 5.5, 1, 32);
    const pedMat = new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      metalness: 0.9,
      roughness: 0.1,
      wireframe: true,
    });

    for (let i = 0; i < 4; i++) {
      const pedestal = new THREE.Mesh(pedGeo, pedMat);
      const angle = (i / 4) * Math.PI * 2;
      pedestal.position.set(Math.cos(angle) * 14, -3, Math.sin(angle) * 14);
      labGroup.add(pedestal);
    }

    scene.add(labGroup);

    // F. ZONE 4: Achievements Trophy Knot
    const certGroup = new THREE.Group();
    certGroup.position.set(0, 0, -230);

    const trophyGeo = new THREE.DodecahedronGeometry(4, 0);
    const trophyMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      metalness: 0.9,
      roughness: 0.1,
      emissive: 0xd97706,
      emissiveIntensity: 0.3,
    });
    const trophyMesh = new THREE.Mesh(trophyGeo, trophyMat);
    certGroup.add(trophyMesh);

    scene.add(certGroup);

    // G. ZONE 5: Contact Exit Portal Ring
    const portalGroup = new THREE.Group();
    portalGroup.position.set(0, 0, -290);

    const portalGeo = new THREE.TorusGeometry(14, 0.6, 30, 100);
    const portalMat = new THREE.MeshBasicMaterial({ color: 0x06b6d4, wireframe: true });
    const portalRing = new THREE.Mesh(portalGeo, portalMat);
    portalGroup.add(portalRing);

    scene.add(portalGroup);

    // --- 5. CAMERA PATH & SCROLL INTERPOLATION ---
    const cameraPath = [
      { x: 0, y: 3, z: 25, lookX: 0, lookY: 2, lookZ: 0 },         // Hero Entrance
      { x: 0, y: 1, z: -35, lookX: 0, lookY: 0, lookZ: -50 },      // Workspace / About
      { x: -5, y: 2, z: -95, lookX: 0, lookY: 0, lookZ: -110 },    // Skills Workshop
      { x: 6, y: 1, z: -155, lookX: 0, lookY: 0, lookZ: -170 },    // Projects Lab
      { x: 0, y: 2, z: -215, lookX: 0, lookY: 0, lookZ: -230 },    // Achievements
      { x: 0, y: 0, z: -275, lookX: 0, lookY: 0, lookZ: -290 },    // Contact Exit
    ];

    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (event) => {
      mouseX = (event.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const updateCameraPosition = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollHeight > 0 ? Math.min(Math.max(window.scrollY / scrollHeight, 0), 1) : 0;

      const numSegments = cameraPath.length - 1;
      const segmentProgress = progress * numSegments;
      const index = Math.floor(segmentProgress);
      const fraction = segmentProgress - index;

      const current = cameraPath[Math.min(index, numSegments)];
      const next = cameraPath[Math.min(index + 1, numSegments)];

      const targetX = current.x + (next.x - current.x) * fraction + mouseX * 1.2;
      const targetY = current.y + (next.y - current.y) * fraction - mouseY * 1.2;
      const targetZ = current.z + (next.z - current.z) * fraction;

      const targetLookX = current.lookX + (next.lookX - current.lookX) * fraction + mouseX * 2.0;
      const targetLookY = current.lookY + (next.lookY - current.lookY) * fraction - mouseY * 2.0;
      const targetLookZ = current.lookZ + (next.lookZ - current.lookZ) * fraction;

      camera.position.x += (targetX - camera.position.x) * 0.08;
      camera.position.y += (targetY - camera.position.y) * 0.08;
      camera.position.z += (targetZ - camera.position.z) * 0.08;

      camera.lookAt(targetLookX, targetLookY, targetLookZ);
    };

    // --- 6. ANIMATION RENDER LOOP ---
    let clock = new THREE.Clock();
    let reqId;

    const animate = () => {
      reqId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Continuous 3D Object Rotations
      particles.rotation.y = elapsedTime * 0.02;
      gridHelper.position.z = -120 + ((elapsedTime * 8) % 10);

      // Hero Cyber Core animations
      innerSphere.rotation.y = elapsedTime * 0.4;
      outerPoly.rotation.x = elapsedTime * 0.3;
      outerPoly.rotation.y = elapsedTime * 0.5;
      ring1.rotation.z = elapsedTime * 0.4;
      ring2.rotation.z = -elapsedTime * 0.5;

      // Workshop & Lab animations
      techKnot.rotation.x = elapsedTime * 0.4;
      techKnot.rotation.y = elapsedTime * 0.6;
      techOcta.rotation.y = elapsedTime * 0.5;
      trophyMesh.rotation.x = elapsedTime * 0.4;
      trophyMesh.rotation.y = elapsedTime * 0.5;
      portalRing.rotation.z = -elapsedTime * 0.2;

      updateCameraPosition();
      renderer.render(scene, camera);
    };

    animate();

    // --- 7. RESIZE HANDLER ---
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(reqId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (currentMount.contains(renderer.domElement)) {
        currentMount.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return <div className="three-canvas-container" ref={mountRef} />;
};

export default ThreeCanvas;
