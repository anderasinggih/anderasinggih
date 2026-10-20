import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ChromeStarProps {
  className?: string;
}

export function ChromeStar({ className = 'w-full max-w-[440px] sm:max-w-[480px] aspect-square' }: ChromeStarProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let width = container.clientWidth || 440;
    let height = container.clientHeight || 440;

    const pixelRatio = Math.min(window.devicePixelRatio, 2.5);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.6);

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
      topBox.addColorStop(0.7, 'rgba(255, 255, 255, 0.9)');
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
    const rTipLong = 2.45;
    const rTipShort = 1.95;
    const rWaist = 0.65;

    const pts = [
      { r: rWaist, a: 0 },
      { r: rTipLong, a: Math.PI * 0.25 },
      { r: rWaist, a: Math.PI * 0.5 },
      { r: rTipShort, a: Math.PI * 0.75 },
      { r: rWaist, a: Math.PI * 1.0 },
      { r: rTipLong, a: Math.PI * 1.25 },
      { r: rWaist, a: Math.PI * 1.5 },
      { r: rTipShort, a: Math.PI * 1.75 },
    ];

    const nodes = pts.map((p) => ({
      x: Math.cos(p.a) * p.r,
      y: Math.sin(p.a) * p.r,
    }));

    shape.moveTo(nodes[0].x, nodes[0].y);

    for (let i = 0; i < nodes.length; i++) {
      const next = nodes[(i + 1) % nodes.length];
      const midA = (pts[i].a + pts[(i + 1) % pts.length].a) / 2;
      const ctrlR = rWaist * 0.82;
      const cx = Math.cos(midA) * ctrlR;
      const cy = Math.sin(midA) * ctrlR;
      shape.quadraticCurveTo(cx, cy, next.x, next.y);
    }

    const extrudeSettings = {
      steps: 1,
      depth: 0.03,
      bevelEnabled: true,
      bevelThickness: 0.28,
      bevelSize: 0.08,
      bevelOffset: 0,
      bevelSegments: 20,
      curveSegments: 64,
    };

    const geometry = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    geometry.center();
    geometry.computeVertexNormals();

    const material = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0.98,
      roughness: 0.07,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      reflectivity: 1.0,
      envMapIntensity: 2.6,
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.scale.set(0.72, 0.72, 0.72);
    scene.add(mesh);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 3.4);
    keyLight.position.set(4, 5, 4);
    scene.add(keyLight);

    const glintLight = new THREE.DirectionalLight(0xffffff, 2.8);
    glintLight.position.set(-2, 3, 5);
    scene.add(glintLight);

    const fillLight = new THREE.DirectionalLight(0x8fa3b8, 1.4);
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

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth || 440;
      height = container.clientHeight || 440;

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
    </div>
  );
}
