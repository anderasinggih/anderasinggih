import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';

interface ChromeStarProps {
  className?: string;
}

export function ChromeStar({ className = 'w-full h-full' }: ChromeStarProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || 650;

    const pixelRatio = Math.min(window.devicePixelRatio, 2.5);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.5);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
      stencil: false,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(pixelRatio);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.6;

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
      1.9,
      1.0,
      0.65
    );
    composer.addPass(bloomPass);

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

      const topGlow = ctx.createRadialGradient(1024, 60, 0, 1024, 60, 520);
      topGlow.addColorStop(0, '#ffffff');
      topGlow.addColorStop(0.15, '#ffffff');
      topGlow.addColorStop(0.45, 'rgba(240, 248, 255, 0.95)');
      topGlow.addColorStop(0.75, 'rgba(200, 225, 255, 0.4)');
      topGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = topGlow;
      ctx.fillRect(0, 0, 2048, 550);

      const flare1 = ctx.createRadialGradient(550, 360, 0, 550, 360, 260);
      flare1.addColorStop(0, '#ffffff');
      flare1.addColorStop(0.25, 'rgba(255, 255, 255, 0.95)');
      flare1.addColorStop(0.65, 'rgba(240, 248, 255, 0.5)');
      flare1.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = flare1;
      ctx.fillRect(290, 100, 520, 520);

      const strip1 = ctx.createLinearGradient(400, 0, 680, 0);
      strip1.addColorStop(0, 'rgba(0,0,0,0)');
      strip1.addColorStop(0.4, 'rgba(255, 255, 255, 0.95)');
      strip1.addColorStop(0.5, '#ffffff');
      strip1.addColorStop(0.6, 'rgba(255, 255, 255, 0.95)');
      strip1.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = strip1;
      ctx.fillRect(400, 80, 280, 860);

      const strip2 = ctx.createLinearGradient(1450, 0, 1720, 0);
      strip2.addColorStop(0, 'rgba(0,0,0,0)');
      strip2.addColorStop(0.5, '#ffffff');
      strip2.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = strip2;
      ctx.fillRect(1450, 120, 270, 800);

      const horizonGlint = ctx.createLinearGradient(0, 480, 0, 540);
      horizonGlint.addColorStop(0, 'rgba(255,255,255,0.85)');
      horizonGlint.addColorStop(0.5, '#ffffff');
      horizonGlint.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = horizonGlint;
      ctx.fillRect(0, 480, 2048, 60);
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
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.24,
      bevelSize: 0.08,
      bevelOffset: 0,
      bevelSegments: 24,
      curveSegments: 64,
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
      envMapIntensity: 3.6,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const updateMeshPosition = () => {
      const aspect = width / height;
      const visibleHeight = 2 * Math.tan((camera.fov * Math.PI / 180) / 2) * camera.position.z;
      const visibleWidth = visibleHeight * aspect;

      const isDesktop = width >= 1024;
      const starX = isDesktop ? visibleWidth * 0.24 : 0;
      const starY = isDesktop ? 0 : -visibleHeight * 0.18;
      const starScale = isDesktop ? 1.08 : Math.min(0.9, width / 520);

      mesh.position.set(starX, starY, 0);
      mesh.scale.set(starScale, starScale, starScale);
    };

    updateMeshPosition();

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 5.0);
    keyLight.position.set(5, 5, 4);
    scene.add(keyLight);

    const glintLight = new THREE.DirectionalLight(0xffffff, 4.2);
    glintLight.position.set(-3, 4, 5);
    scene.add(glintLight);

    const fillLight = new THREE.DirectionalLight(0xedf2f7, 2.0);
    fillLight.position.set(-5, -4, 3);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0xffffff, 3.5, 20);
    rimLight.position.set(0, 0, -4.5);
    scene.add(rimLight);

    let targetRotationX = 0;
    let targetRotationY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      const normX = (event.clientX / window.innerWidth - 0.5) * 2;
      const normY = (event.clientY / window.innerHeight - 0.5) * 2;

      targetRotationY = normX * 1.5;
      targetRotationX = normY * 1.3;

      glintLight.position.set(normX * 8, -normY * 6 + 2, 5);
    };

    window.addEventListener('mousemove', handleMouseMove);

    const clock = new THREE.Clock();
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      mesh.rotation.y += (targetRotationY - mesh.rotation.y) * 0.07;
      mesh.rotation.x += (targetRotationX - mesh.rotation.x) * 0.07;

      const currentY = mesh.position.y;
      mesh.rotation.z = Math.sin(elapsedTime * 0.7) * 0.06;

      composer.render();
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || 650;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height);
      composer.setSize(width, height);
      bloomPass.resolution.set(width * pixelRatio, height * pixelRatio);

      updateMeshPosition();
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
    <div className={`relative flex items-center justify-center select-none overflow-visible ${className}`}>
      <div ref={containerRef} className="h-full w-full pointer-events-none" />
      <div className="absolute right-[5%] lg:right-[12%] top-1/2 -translate-y-1/2 pointer-events-none w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.12)_0%,rgba(200,220,255,0.04)_35%,rgba(0,0,0,0)_70%)] blur-2xl -z-10" />
    </div>
  );
}
