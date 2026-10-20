import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface ChromeStarProps {
  className?: string;
}

export function ChromeStar({ className = 'w-full max-w-[460px] sm:max-w-[500px] aspect-square' }: ChromeStarProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [glintOpacity, setGlintOpacity] = useState(0.85);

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
      premultipliedAlpha: false,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(pixelRatio);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;

    container.appendChild(renderer.domElement);

    const envCanvas = document.createElement('canvas');
    envCanvas.width = 2048;
    envCanvas.height = 1024;
    const ctx = envCanvas.getContext('2d');
    if (ctx) {
      const bgGrad = ctx.createLinearGradient(0, 0, 0, 1024);
      bgGrad.addColorStop(0, '#0c0e14');
      bgGrad.addColorStop(0.48, '#040404');
      bgGrad.addColorStop(0.52, '#000000');
      bgGrad.addColorStop(1, '#060606');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, 2048, 1024);

      const topGlow = ctx.createRadialGradient(1024, 60, 0, 1024, 60, 480);
      topGlow.addColorStop(0, '#ffffff');
      topGlow.addColorStop(0.2, '#ffffff');
      topGlow.addColorStop(0.5, 'rgba(240, 248, 255, 0.85)');
      topGlow.addColorStop(0.8, 'rgba(180, 205, 240, 0.25)');
      topGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = topGlow;
      ctx.fillRect(0, 0, 2048, 520);

      const flare1 = ctx.createRadialGradient(550, 360, 0, 550, 360, 220);
      flare1.addColorStop(0, '#ffffff');
      flare1.addColorStop(0.35, '#ffffff');
      flare1.addColorStop(0.7, 'rgba(230, 240, 255, 0.4)');
      flare1.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = flare1;
      ctx.fillRect(330, 140, 440, 440);

      const strip1 = ctx.createLinearGradient(400, 0, 640, 0);
      strip1.addColorStop(0, 'rgba(0,0,0,0)');
      strip1.addColorStop(0.4, 'rgba(255, 255, 255, 0.95)');
      strip1.addColorStop(0.5, '#ffffff');
      strip1.addColorStop(0.6, 'rgba(255, 255, 255, 0.95)');
      strip1.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = strip1;
      ctx.fillRect(400, 80, 240, 860);

      const strip2 = ctx.createLinearGradient(1480, 0, 1700, 0);
      strip2.addColorStop(0, 'rgba(0,0,0,0)');
      strip2.addColorStop(0.5, '#ffffff');
      strip2.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = strip2;
      ctx.fillRect(1480, 120, 220, 800);

      const horizonGlint = ctx.createLinearGradient(0, 480, 0, 540);
      horizonGlint.addColorStop(0, 'rgba(255,255,255,0.7)');
      horizonGlint.addColorStop(0.5, '#ffffff');
      horizonGlint.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = horizonGlint;
      ctx.fillRect(0, 480, 2048, 60);
    }

    const envTexture = new THREE.CanvasTexture(envCanvas);
    envTexture.mapping = THREE.EquirectangularReflectionMapping;
    scene.environment = envTexture;

    const shape = new THREE.Shape();
    const tip1R = 2.7;
    const tip2R = 1.65;
    const waistR = 0.34;

    const angles = [
      { r: waistR, a: 0 },
      { r: tip1R, a: Math.PI * 0.25 },
      { r: waistR, a: Math.PI * 0.5 },
      { r: tip2R, a: Math.PI * 0.75 },
      { r: waistR, a: Math.PI * 1.0 },
      { r: tip1R, a: Math.PI * 1.25 },
      { r: waistR, a: Math.PI * 1.5 },
      { r: tip2R, a: Math.PI * 1.75 },
    ];

    const nodes = angles.map((item) => ({
      x: Math.cos(item.a) * item.r,
      y: Math.sin(item.a) * item.r,
    }));

    shape.moveTo(nodes[0].x, nodes[0].y);

    for (let i = 0; i < nodes.length; i++) {
      const next = nodes[(i + 1) % nodes.length];
      const midAngle = (angles[i].a + angles[(i + 1) % angles.length].a) / 2;
      const cx = Math.cos(midAngle) * (waistR * 0.48);
      const cy = Math.sin(midAngle) * (waistR * 0.48);
      shape.quadraticCurveTo(cx, cy, next.x, next.y);
    }

    const extrudeSettings = {
      steps: 1,
      depth: 0.005,
      bevelEnabled: true,
      bevelThickness: 0.32,
      bevelSize: 0.05,
      bevelOffset: 0,
      bevelSegments: 24,
      curveSegments: 64,
    };

    const geometry = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    geometry.center();
    geometry.computeVertexNormals();

    const material = new THREE.MeshPhysicalMaterial({
      color: 0xd8dae2,
      metalness: 1.0,
      roughness: 0.035,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      reflectivity: 1.0,
      envMapIntensity: 2.4,
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.scale.set(0.72, 0.72, 0.72);
    scene.add(mesh);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 3.2);
    keyLight.position.set(4, 5, 4);
    scene.add(keyLight);

    const glintLight = new THREE.DirectionalLight(0xffffff, 2.5);
    glintLight.position.set(-2, 3, 5);
    scene.add(glintLight);

    const fillLight = new THREE.DirectionalLight(0x8fa3b8, 1.2);
    fillLight.position.set(-4, -3, 2);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0xffffff, 2.8, 15);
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

      const dist = Math.sqrt(normX * normX + normY * normY);
      setGlintOpacity(Math.min(1.0, 0.7 + (1 - Math.min(dist, 1)) * 0.3));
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

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth || 460;
      height = container.clientHeight || 460;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height);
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
    };
  }, []);

  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      <div ref={containerRef} className="h-full w-full cursor-grab active:cursor-grabbing" />

      <div
        style={{ opacity: glintOpacity }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-300"
      >
        <div className="absolute h-1 w-48 sm:w-64 bg-gradient-to-r from-transparent via-white/80 to-transparent blur-[1px] mix-blend-screen" />
        <div className="absolute h-48 sm:h-64 w-1 bg-gradient-to-b from-transparent via-white/80 to-transparent blur-[1px] mix-blend-screen" />
        <div className="absolute h-40 sm:h-52 w-40 sm:w-52 rounded-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.45)_0%,rgba(210,230,255,0.15)_35%,rgba(0,0,0,0)_70%)] blur-md mix-blend-screen" />
      </div>
    </div>
  );
}
