import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

// Custom GLSL Vertex Shader for Mouse-Reactive Quantum Ripple Field
const WAVE_VERTEX_SHADER = `
  uniform float uTime;
  uniform vec2 uPointer;
  varying vec2 vUv;
  varying float vElevation;

  void main() {
    vUv = uv;
    vec3 pos = position;

    float dist = distance(pos.xy, uPointer * 8.0);
    float ripple = sin(dist * 2.2 - uTime * 3.2) * exp(-dist * 0.35) * 0.65;
    float waveX = sin(pos.x * 0.7 + uTime * 1.1) * 0.18;
    float waveY = cos(pos.y * 0.7 + uTime * 0.9) * 0.18;

    pos.z += ripple + waveX + waveY;
    vElevation = pos.z;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

// Custom GLSL Fragment Shader with Iridescent Chromatic Shift
const WAVE_FRAGMENT_SHADER = `
  uniform float uTime;
  varying vec2 vUv;
  varying float vElevation;

  void main() {
    vec3 cyan = vec3(0.0, 0.96, 0.83);
    vec3 blue = vec3(0.22, 0.74, 0.97);
    vec3 purple = vec3(0.66, 0.33, 0.97);

    float mixFactor = smoothstep(-0.4, 0.6, vElevation);
    vec3 color = mix(cyan, blue, vUv.x + sin(uTime * 0.4) * 0.2);
    color = mix(color, purple, mixFactor);

    float alpha = smoothstep(0.5, 0.0, length(vUv - 0.5)) * (0.16 + mixFactor * 0.22);
    gl_FragColor = vec4(color, alpha);
  }
`;

export default function HeroCanvas() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Detect Mobile / GPU Tier for Adaptive DPR
    const isMobile = window.innerWidth < 768;
    const maxDpr = isMobile ? 1.4 : 2.0;

    // 1. Scene & Camera Setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050508, 0.045);

    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0.4, isMobile ? 9.5 : 7.5);

    // 2. WebGLRenderer with High-Performance Power Preference
    const renderer = new THREE.WebGLRenderer({
      antialias: !isMobile,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // 3. Dynamic Lighting Pipeline
    const ambientLight = new THREE.AmbientLight(0x0a1128, 2.2);
    scene.add(ambientLight);

    const cyanLight = new THREE.PointLight(0x00f5d4, 6, 22);
    cyanLight.position.set(4, 4, 4);
    scene.add(cyanLight);

    const purpleLight = new THREE.PointLight(0xa855f7, 5, 22);
    purpleLight.position.set(-4, -3, 3);
    scene.add(purpleLight);

    const blueLight = new THREE.DirectionalLight(0x38bdf8, 2.5);
    blueLight.position.set(0, 6, -4);
    scene.add(blueLight);

    // 4. Reflective PBR Quantum Core Group
    const coreGroup = new THREE.Group();
    coreGroup.position.set(isMobile ? 0 : 2.1, isMobile ? 0.3 : 0.1, 0);
    scene.add(coreGroup);

    // Inner PBR Crystalline Icosahedron
    const coreGeo = new THREE.IcosahedronGeometry(1.35, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x070d19,
      emissive: 0x002b24,
      emissiveIntensity: 0.5,
      metalness: 0.85,
      roughness: 0.15,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreGroup.add(coreMesh);

    // Outer Glowing Wireframe Cage
    const cageGeo = new THREE.IcosahedronGeometry(1.62, 1);
    const cageMat = new THREE.MeshBasicMaterial({
      color: 0x00f5d4,
      wireframe: true,
      transparent: true,
      opacity: 0.32,
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    coreGroup.add(cageMesh);

    // Gyroscopic Quantum Orbital Rings
    const ring1Geo = new THREE.TorusGeometry(2.2, 0.015, 16, 100);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.45,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 2.6;
    coreGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.65, 0.012, 16, 100);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0xa855f7,
      transparent: true,
      opacity: 0.35,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.y = Math.PI / 3;
    ring2.rotation.x = Math.PI / 5;
    coreGroup.add(ring2);

    // 5. Custom GLSL Compute-Style Ripple Wave Grid
    const waveGeo = new THREE.PlaneGeometry(24, 16, isMobile ? 36 : 64, isMobile ? 24 : 44);
    const waveUniforms = {
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    };
    const waveMat = new THREE.ShaderMaterial({
      vertexShader: WAVE_VERTEX_SHADER,
      fragmentShader: WAVE_FRAGMENT_SHADER,
      uniforms: waveUniforms,
      wireframe: true,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const waveMesh = new THREE.Mesh(waveGeo, waveMat);
    waveMesh.rotation.x = -Math.PI / 2.35;
    waveMesh.position.y = -2.8;
    waveMesh.position.z = -2.0;
    scene.add(waveMesh);

    // 6. Smooth Pointer & Scroll Tracking (Zero React Re-renders)
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let scrollOffset = window.scrollY || 0;

    const handlePointerMove = (clientX, clientY) => {
      pointer.targetX = (clientX / window.innerWidth) * 2 - 1;
      pointer.targetY = -(clientY / window.innerHeight) * 2 + 1;
    };

    const onMouseMove = (e) => handlePointerMove(e.clientX, e.clientY);
    const onTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    };
    const onScroll = () => {
      scrollOffset = window.scrollY || 0;
    };

    let lastWidth = window.innerWidth;
    const onResize = () => {
      // Ignore minor mobile URL bar vertical resizes to prevent stutter
      if (Math.abs(window.innerWidth - lastWidth) < 20 && isMobile) return;
      lastWidth = window.innerWidth;

      const mobileNow = window.innerWidth < 768;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.position.z = mobileNow ? 9.5 : 7.5;
      coreGroup.position.x = mobileNow ? 0 : 2.1;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    // 7. 60FPS Render Loop
    const clock = new THREE.Clock();
    let reqId;

    const animate = () => {
      reqId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Damped pointer interpolation
      pointer.x += (pointer.targetX - pointer.x) * 0.06;
      pointer.y += (pointer.targetY - pointer.y) * 0.06;

      // Update GLSL Uniforms
      waveUniforms.uTime.value = elapsedTime;
      waveUniforms.uPointer.value.set(pointer.x, pointer.y);

      // Animate Quantum Core
      coreMesh.rotation.y = elapsedTime * 0.32 + pointer.x * 0.4;
      coreMesh.rotation.x = elapsedTime * 0.22 - pointer.y * 0.3;
      cageMesh.rotation.y = -elapsedTime * 0.2 + pointer.x * 0.25;
      cageMesh.rotation.z = elapsedTime * 0.15;

      ring1.rotation.z = elapsedTime * 0.45;
      ring1.rotation.x = Math.PI / 2.6 + Math.sin(elapsedTime * 0.6) * 0.2;
      ring2.rotation.z = -elapsedTime * 0.35;
      ring2.rotation.y = Math.PI / 3 + Math.cos(elapsedTime * 0.5) * 0.25;

      // Subtle floating levitation + scroll parallax
      const scrollNormalized = scrollOffset * 0.0012;
      coreGroup.position.y =
        (isMobile ? 0.3 : 0.1) +
        Math.sin(elapsedTime * 1.4) * 0.18 +
        scrollNormalized * 0.4;
      camera.position.y = 0.4 - scrollNormalized * 0.65 + pointer.y * 0.3;
      camera.position.x = pointer.x * 0.45;

      renderer.render(scene, camera);
    };

    animate();

    // 8. Strict Memory & WebGL Resource Cleanup
    return () => {
      cancelAnimationFrame(reqId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);

      coreGeo.dispose();
      coreMat.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      waveGeo.dispose();
      waveMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="w-full h-full relative overflow-hidden select-none"
    />
  );
}