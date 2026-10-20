import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';

interface ChromeStarProps {
  className?: string;
}

export function ChromeStar({ className = 'w-full max-w-[460px] sm:max-w-[500px] aspect-square' }: ChromeStarProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let width = container.clientWidth || 460;
    let height = container.clientHeight || 460;

    const pixelRatio = Math.min(window.devicePixelRatio, 2.5);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.5);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
      stencil: false,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(pixelRatio);
    renderer.setClearColor(0x000000, 1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    renderer.domElement.className = 'w-full h-full mix-blend-screen pointer-events-auto';

    container.appendChild(renderer.domElement);

    const renderTarget = new THREE.WebGLRenderTarget(
      width * pixelRatio,
      height * pixelRatio,
      {
        samples: 8,
        type: THREE.HalfFloatType,
        format: THREE.RGBAFormat,
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
      }
    );

    const composer = new EffectComposer(renderer, renderTarget);
    composer.setPixelRatio(pixelRatio);
    composer.setSize(width, height);

    const renderPass = new RenderPass(scene, camera);
    composer.addPass(renderPass);

    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width * pixelRatio, height * pixelRatio),
      1.15,
      0.65,
      0.68
    );
    composer.addPass(bloomPass);

    const envCanvas = document.createElement('canvas');
    envCanvas.width = 2048;
    envCanvas.height = 1024;
    const ctx = envCanvas.getContext('2d');
    if (ctx) {
      const bgGrad = ctx.createLinearGradient(0, 0, 0, 1024);
      bgGrad.addColorStop(0, '#5a6272');
      bgGrad.addColorStop(0.32, '#8e97a8');
      bgGrad.addColorStop(0.48, '#e8ecf4');
      bgGrad.addColorStop(0.51, '#1b1d24');
      bgGrad.addColorStop(0.72, '#2b2f3a');
      bgGrad.addColorStop(1, '#111317');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, 2048, 1024);

      const topBox = ctx.createLinearGradient(0, 0, 0, 380);
      topBox.addColorStop(0, '#ffffff');
      topBox.addColorStop(0.2, '#ffffff');
      topBox.addColorStop(0.7, 'rgba(255, 255, 255, 0.95)');
      topBox.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = topBox;
      ctx.fillRect(350, 0, 1348, 380);

      const flare1 = ctx.createRadialGradient(600, 360, 0, 600, 360, 260);
      flare1.addColorStop(0, '#ffffff');
      flare1.addColorStop(0.35, '#ffffff');
      flare1.addColorStop(0.75, 'rgba(240, 248, 255, 0.5)');
      flare1.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = flare1;
      ctx.fillRect(340, 100, 520, 520);

      const strip1 = ctx.createLinearGradient(420, 0, 680, 0);
      strip1.addColorStop(0, 'rgba(255,255,255,0)');
      strip1.addColorStop(0.35, 'rgba(255, 255, 255, 0.95)');
      strip1.addColorStop(0.5, '#ffffff');
      strip1.addColorStop(0.65, 'rgba(255, 255, 255, 0.95)');
      strip1.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = strip1;
      ctx.fillRect(420, 60, 260, 880);

      const strip2 = ctx.createLinearGradient(1400, 0, 1660, 0);
      strip2.addColorStop(0, 'rgba(255,255,255,0)');
      strip2.addColorStop(0.5, '#ffffff');
      strip2.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = strip2;
      ctx.fillRect(1400, 80, 260, 840);

      const horizonGlint = ctx.createLinearGradient(0, 480, 0, 530);
      horizonGlint.addColorStop(0, 'rgba(255,255,255,0.7)');
      horizonGlint.addColorStop(0.5, '#ffffff');
      horizonGlint.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = horizonGlint;
      ctx.fillRect(0, 480, 2048, 50);
    }

    const envTexture = new THREE.CanvasTexture(envCanvas);
    envTexture.mapping = THREE.EquirectangularReflectionMapping;
    scene.environment = envTexture;

    const shape = new THREE.Shape();
    const pts = [
      { r: 0.38, a: Math.PI * (70 / 180) },
      { r: 3.5, a: Math.PI * (45 / 180) },
      { r: 0.32, a: Math.PI * (345 / 180) },
      { r: 1.1, a: Math.PI * (285 / 180) },
      { r: 0.38, a: Math.PI * (250 / 180) },
      { r: 3.7, a: Math.PI * (225 / 180) },
      { r: 0.32, a: Math.PI * (165 / 180) },
      { r: 1.1, a: Math.PI * (105 / 180) },
    ];

    const nodes = pts.map((p) => ({
      x: Math.cos(p.a) * p.r,
      y: Math.sin(p.a) * p.r,
    }));

    shape.moveTo(nodes[0].x, nodes[0].y);

    for (let i = 0; i < nodes.length; i++) {
      const next = nodes[(i + 1) % nodes.length];
      const midA = (pts[i].a + pts[(i + 1) % pts.length].a) / 2;
      const ctrlR = 0.28;
      const cx = Math.cos(midA) * ctrlR;
      const cy = Math.sin(midA) * ctrlR;
      shape.quadraticCurveTo(cx, cy, next.x, next.y);
    }

    const extrudeSettings = {
      steps: 1,
      depth: 0.02,
      bevelEnabled: true,
      bevelThickness: 0.26,
      bevelSize: 0.06,
      bevelSegments: 20,
      curveSegments: 64,
    };

    const geometry = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    geometry.center();
    geometry.computeVertexNormals();

    const material = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 1.0,
      roughness: 0.035,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      reflectivity: 1.0,
      envMapIntensity: 2.8,
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.scale.set(0.68, 0.68, 0.68);
    scene.add(mesh);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 3.8);
    keyLight.position.set(4, 5, 4);
    scene.add(keyLight);

    const glintLight = new THREE.DirectionalLight(0xffffff, 3.0);
    glintLight.position.set(-2, 3, 5);
    scene.add(glintLight);

    const fillLight = new THREE.DirectionalLight(0x8fa3b8, 1.6);
    fillLight.position.set(-4, -3, 2);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0xffffff, 2.5, 15);
    rimLight.position.set(0, 0, -4.0);
    scene.add(rimLight);

    let targetRotationX = 0;
    let targetRotationY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const normX = (event.clientX - centerX) / (window.innerWidth / 2);
      const normY = (event.clientY - centerY) / (window.innerHeight / 2);

      targetRotationY = normX * 1.3;
      targetRotationX = normY * 1.1;

      glintLight.position.set(normX * 6, -normY * 4 + 2, 5);
    };

    window.addEventListener('mousemove', handleMouseMove);

    const clock = new THREE.Clock();
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      mesh.rotation.y += (targetRotationY - mesh.rotation.y) * 0.06;
      mesh.rotation.x += (targetRotationX - mesh.rotation.x) * 0.06;

      mesh.position.y = Math.sin(elapsedTime * 1.5) * 0.04;
      mesh.rotation.z = Math.sin(elapsedTime * 0.7) * 0.04;

      composer.render();
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth || 460;
      height = container.clientHeight || 460;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height);
      composer.setSize(width, height);
      bloomPass.resolution.set(width * pixelRatio, height * pixelRatio);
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
      renderTarget.dispose();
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
