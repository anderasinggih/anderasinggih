import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';

interface ChromeStarProps {
  className?: string;
}

export function ChromeStar({ className = 'h-72 w-72 sm:h-96 sm:w-96' }: ChromeStarProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 380;
    const height = container.clientHeight || 380;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.45;

    container.appendChild(renderer.domElement);

    const composer = new EffectComposer(renderer);
    const renderPass = new RenderPass(scene, camera);
    composer.addPass(renderPass);

    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      1.4,
      0.45,
      0.78
    );
    composer.addPass(bloomPass);

    const envCanvas = document.createElement('canvas');
    envCanvas.width = 1024;
    envCanvas.height = 512;
    const ctx = envCanvas.getContext('2d');
    if (ctx) {
      const bgGrad = ctx.createLinearGradient(0, 0, 0, 512);
      bgGrad.addColorStop(0, '#0a0a0f');
      bgGrad.addColorStop(0.48, '#030303');
      bgGrad.addColorStop(0.52, '#000000');
      bgGrad.addColorStop(1, '#050505');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, 1024, 512);

      const topGlow = ctx.createRadialGradient(512, 30, 0, 512, 30, 240);
      topGlow.addColorStop(0, '#ffffff');
      topGlow.addColorStop(0.2, '#ffffff');
      topGlow.addColorStop(0.5, 'rgba(240, 248, 255, 0.9)');
      topGlow.addColorStop(0.8, 'rgba(200, 220, 255, 0.4)');
      topGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = topGlow;
      ctx.fillRect(0, 0, 1024, 260);

      const flare1 = ctx.createRadialGradient(280, 180, 0, 280, 180, 120);
      flare1.addColorStop(0, '#ffffff');
      flare1.addColorStop(0.3, 'rgba(255, 255, 255, 0.95)');
      flare1.addColorStop(0.7, 'rgba(240, 248, 255, 0.4)');
      flare1.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = flare1;
      ctx.fillRect(160, 60, 240, 240);

      const strip1 = ctx.createLinearGradient(220, 0, 340, 0);
      strip1.addColorStop(0, 'rgba(0,0,0,0)');
      strip1.addColorStop(0.4, 'rgba(255, 255, 255, 0.95)');
      strip1.addColorStop(0.5, '#ffffff');
      strip1.addColorStop(0.6, 'rgba(255, 255, 255, 0.95)');
      strip1.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = strip1;
      ctx.fillRect(220, 40, 120, 430);

      const strip2 = ctx.createLinearGradient(720, 0, 840, 0);
      strip2.addColorStop(0, 'rgba(0,0,0,0)');
      strip2.addColorStop(0.5, '#ffffff');
      strip2.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = strip2;
      ctx.fillRect(720, 60, 120, 400);

      const horizonGlint = ctx.createLinearGradient(0, 240, 0, 270);
      horizonGlint.addColorStop(0, 'rgba(255,255,255,0.85)');
      horizonGlint.addColorStop(0.5, '#ffffff');
      horizonGlint.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = horizonGlint;
      ctx.fillRect(0, 240, 1024, 30);
    }

    const envTexture = new THREE.CanvasTexture(envCanvas);
    envTexture.mapping = THREE.EquirectangularReflectionMapping;
    scene.environment = envTexture;

    const shape = new THREE.Shape();
    const tip1R = 2.45;
    const tip2R = 1.55;
    const waistR = 0.38;

    const angles = [
      { r: waistR, a: 0 },
      { r: tip1R, a: Math.PI * 0.26 },
      { r: waistR, a: Math.PI * 0.5 },
      { r: tip2R, a: Math.PI * 0.74 },
      { r: waistR, a: Math.PI * 1.0 },
      { r: tip1R, a: Math.PI * 1.26 },
      { r: waistR, a: Math.PI * 1.5 },
      { r: tip2R, a: Math.PI * 1.74 },
    ];

    const nodes = angles.map((item) => ({
      x: Math.cos(item.a) * item.r,
      y: Math.sin(item.a) * item.r,
    }));

    shape.moveTo(nodes[0].x, nodes[0].y);

    for (let i = 0; i < nodes.length; i++) {
      const next = nodes[(i + 1) % nodes.length];
      const midAngle = (angles[i].a + angles[(i + 1) % angles.length].a) / 2;
      const cx = Math.cos(midAngle) * (waistR * 1.15);
      const cy = Math.sin(midAngle) * (waistR * 1.15);
      shape.quadraticCurveTo(cx, cy, next.x, next.y);
    }

    const extrudeSettings = {
      steps: 2,
      depth: 0.12,
      bevelEnabled: true,
      bevelThickness: 0.22,
      bevelSize: 0.08,
      bevelOffset: 0,
      bevelSegments: 16,
    };

    const geometry = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    geometry.center();
    geometry.computeVertexNormals();

    const material = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 1.0,
      roughness: 0.02,
      clearcoat: 1.0,
      clearcoatRoughness: 0.01,
      reflectivity: 1.0,
      envMapIntensity: 3.2,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 4.5);
    keyLight.position.set(5, 5, 4);
    scene.add(keyLight);

    const glintLight = new THREE.DirectionalLight(0xffffff, 3.5);
    glintLight.position.set(-3, 4, 5);
    scene.add(glintLight);

    const fillLight = new THREE.DirectionalLight(0xedf2f7, 1.8);
    fillLight.position.set(-5, -4, 3);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0xffffff, 3.0, 15);
    rimLight.position.set(0, 0, -4.5);
    scene.add(rimLight);

    let targetRotationX = 0;
    let targetRotationY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const normX = (event.clientX - centerX) / (window.innerWidth / 2);
      const normY = (event.clientY - centerY) / (window.innerHeight / 2);

      targetRotationY = normX * 1.5;
      targetRotationX = normY * 1.3;

      glintLight.position.set(normX * 6, -normY * 4 + 2, 5);
    };

    window.addEventListener('mousemove', handleMouseMove);

    const clock = new THREE.Clock();
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      mesh.rotation.y += (targetRotationY - mesh.rotation.y) * 0.07;
      mesh.rotation.x += (targetRotationX - mesh.rotation.x) * 0.07;

      mesh.position.y = Math.sin(elapsedTime * 1.5) * 0.08;
      mesh.rotation.z = Math.sin(elapsedTime * 0.7) * 0.06;

      composer.render();
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
      composer.setSize(newWidth, newHeight);
      bloomPass.resolution.set(newWidth, newHeight);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }

      geometry.dispose();
      material.dispose();
      envTexture.dispose();
      renderer.dispose();
      composer.dispose();
    };
  }, []);

  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      <div ref={containerRef} className="h-full w-full cursor-grab active:cursor-grabbing" />
    </div>
  );
}
