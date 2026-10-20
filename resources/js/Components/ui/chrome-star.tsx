import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ChromeStarProps {
  className?: string;
}

export function ChromeStar({ className = 'w-full max-w-[440px] sm:max-w-[460px] aspect-square' }: ChromeStarProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let width = container.clientWidth || 440;
    let height = container.clientHeight || 440;

    const pixelRatio = Math.min(window.devicePixelRatio, 2.0);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0, 8.5);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
      stencil: false,
    });
    renderer.setClearColor(0x000000, 0);
    renderer.setSize(width, height);
    renderer.setPixelRatio(pixelRatio);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;

    renderer.domElement.style.position = 'relative';
    renderer.domElement.style.zIndex = '1';
    renderer.domElement.style.display = 'block';

    container.appendChild(renderer.domElement);

    const envCanvas = document.createElement('canvas');
    envCanvas.width = 2048;
    envCanvas.height = 1024;
    const ctx = envCanvas.getContext('2d');
    if (ctx) {
      const bgGrad = ctx.createLinearGradient(0, 0, 0, 1024);
      bgGrad.addColorStop(0, '#0a0d14');
      bgGrad.addColorStop(0.48, '#030303');
      bgGrad.addColorStop(0.52, '#000000');
      bgGrad.addColorStop(1, '#050505');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, 2048, 1024);

      const topGlow = ctx.createRadialGradient(1024, 60, 0, 1024, 60, 520);
      topGlow.addColorStop(0, '#ffffff');
      topGlow.addColorStop(0.25, '#ffffff');
      topGlow.addColorStop(0.55, 'rgba(240, 248, 255, 0.95)');
      topGlow.addColorStop(0.85, 'rgba(180, 215, 255, 0.35)');
      topGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = topGlow;
      ctx.fillRect(0, 0, 2048, 560);

      const flare1 = ctx.createRadialGradient(550, 340, 0, 550, 340, 260);
      flare1.addColorStop(0, '#ffffff');
      flare1.addColorStop(0.4, '#ffffff');
      flare1.addColorStop(0.75, 'rgba(235, 245, 255, 0.6)');
      flare1.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = flare1;
      ctx.fillRect(290, 80, 520, 520);

      const strip1 = ctx.createLinearGradient(400, 0, 640, 0);
      strip1.addColorStop(0, 'rgba(0,0,0,0)');
      strip1.addColorStop(0.35, 'rgba(255, 255, 255, 0.98)');
      strip1.addColorStop(0.5, '#ffffff');
      strip1.addColorStop(0.65, 'rgba(255, 255, 255, 0.98)');
      strip1.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = strip1;
      ctx.fillRect(400, 40, 240, 940);

      const strip2 = ctx.createLinearGradient(1480, 0, 1720, 0);
      strip2.addColorStop(0, 'rgba(0,0,0,0)');
      strip2.addColorStop(0.5, '#ffffff');
      strip2.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = strip2;
      ctx.fillRect(1480, 80, 240, 880);

      const horizonGlint = ctx.createLinearGradient(0, 480, 0, 540);
      horizonGlint.addColorStop(0, 'rgba(255,255,255,0.9)');
      horizonGlint.addColorStop(0.5, '#ffffff');
      horizonGlint.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = horizonGlint;
      ctx.fillRect(0, 480, 2048, 60);
    }

    const envTexture = new THREE.CanvasTexture(envCanvas);
    envTexture.mapping = THREE.EquirectangularReflectionMapping;
    scene.environment = envTexture;

    const flareCanvas = document.createElement('canvas');
    flareCanvas.width = 512;
    flareCanvas.height = 512;
    const fCtx = flareCanvas.getContext('2d');
    if (fCtx) {
      const cx = 256;
      const cy = 256;

      const coreGlow = fCtx.createRadialGradient(cx, cy, 0, cx, cy, 220);
      coreGlow.addColorStop(0, '#ffffff');
      coreGlow.addColorStop(0.1, 'rgba(255, 255, 255, 1)');
      coreGlow.addColorStop(0.3, 'rgba(230, 245, 255, 0.65)');
      coreGlow.addColorStop(0.65, 'rgba(170, 210, 255, 0.18)');
      coreGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      fCtx.fillStyle = coreGlow;
      fCtx.fillRect(0, 0, 512, 512);

      const hStreak = fCtx.createLinearGradient(0, cy, 512, cy);
      hStreak.addColorStop(0, 'rgba(0,0,0,0)');
      hStreak.addColorStop(0.3, 'rgba(210, 235, 255, 0.25)');
      hStreak.addColorStop(0.48, 'rgba(255, 255, 255, 0.98)');
      hStreak.addColorStop(0.5, '#ffffff');
      hStreak.addColorStop(0.52, 'rgba(255, 255, 255, 0.98)');
      hStreak.addColorStop(0.7, 'rgba(210, 235, 255, 0.25)');
      hStreak.addColorStop(1, 'rgba(0,0,0,0)');
      fCtx.fillStyle = hStreak;
      fCtx.fillRect(0, cy - 8, 512, 16);

      const vStreak = fCtx.createLinearGradient(cx, 0, cx, 512);
      vStreak.addColorStop(0, 'rgba(0,0,0,0)');
      vStreak.addColorStop(0.32, 'rgba(210, 235, 255, 0.25)');
      vStreak.addColorStop(0.48, 'rgba(255, 255, 255, 0.98)');
      vStreak.addColorStop(0.5, '#ffffff');
      vStreak.addColorStop(0.52, 'rgba(255, 255, 255, 0.98)');
      vStreak.addColorStop(0.68, 'rgba(210, 235, 255, 0.25)');
      vStreak.addColorStop(1, 'rgba(0,0,0,0)');
      fCtx.fillStyle = vStreak;
      fCtx.fillRect(cx - 8, 0, 16, 512);

      fCtx.save();
      fCtx.translate(cx, cy);
      fCtx.rotate(Math.PI / 4);
      const dStreak = fCtx.createLinearGradient(-240, 0, 240, 0);
      dStreak.addColorStop(0, 'rgba(0,0,0,0)');
      dStreak.addColorStop(0.5, 'rgba(255, 255, 255, 0.85)');
      dStreak.addColorStop(1, 'rgba(0,0,0,0)');
      fCtx.fillStyle = dStreak;
      fCtx.fillRect(-240, -5, 480, 10);

      fCtx.rotate(Math.PI / 2);
      fCtx.fillRect(-240, -5, 480, 10);
      fCtx.restore();
    }
    const flareTexture = new THREE.CanvasTexture(flareCanvas);

    const shape = new THREE.Shape();
    const tip1R = 2.85;
    const tip2R = 1.35;
    const waistR = 0.44;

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
      const cx = Math.cos(midAngle) * (waistR * 0.70);
      const cy = Math.sin(midAngle) * (waistR * 0.70);
      shape.quadraticCurveTo(cx, cy, next.x, next.y);
    }

    const extrudeSettings = {
      steps: 1,
      depth: 0.01,
      bevelEnabled: true,
      bevelThickness: 0.34,
      bevelSize: 0.07,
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
      roughness: 0.005,
      clearcoat: 1.0,
      clearcoatRoughness: 0.005,
      reflectivity: 1.0,
      envMapIntensity: 3.2,
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.scale.set(0.72, 0.72, 0.72);
    scene.add(mesh);

    const centerFlareMaterial = new THREE.SpriteMaterial({
      map: flareTexture,
      blending: THREE.AdditiveBlending,
      transparent: true,
      depthWrite: false,
      opacity: 0.85,
    });
    const centerFlare = new THREE.Sprite(centerFlareMaterial);
    centerFlare.scale.set(3.4, 3.4, 1.0);
    centerFlare.position.set(0, 0, 0.3);
    mesh.add(centerFlare);

    const tipFlares = [
      { r: tip1R, a: Math.PI * 0.25, baseScale: 1.5 },
      { r: tip2R, a: Math.PI * 0.75, baseScale: 1.1 },
      { r: tip1R, a: Math.PI * 1.25, baseScale: 1.5 },
      { r: tip2R, a: Math.PI * 1.75, baseScale: 1.1 },
    ].map((item) => {
      const tipMat = new THREE.SpriteMaterial({
        map: flareTexture,
        blending: THREE.AdditiveBlending,
        transparent: true,
        depthWrite: false,
        opacity: 0.7,
      });
      const tipSprite = new THREE.Sprite(tipMat);
      tipSprite.scale.set(item.baseScale, item.baseScale, 1.0);
      tipSprite.position.set(Math.cos(item.a) * item.r, Math.sin(item.a) * item.r, 0.25);
      mesh.add(tipSprite);
      return { sprite: tipSprite, baseScale: item.baseScale };
    });

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 4.2);
    keyLight.position.set(4, 5, 4);
    scene.add(keyLight);

    const glintLight = new THREE.DirectionalLight(0xffffff, 3.2);
    glintLight.position.set(-2, 3, 5);
    scene.add(glintLight);

    const fillLight = new THREE.DirectionalLight(0xb0c4de, 1.6);
    fillLight.position.set(-4, -3, 2);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0xffffff, 3.5, 18);
    rimLight.position.set(0, 0, -4.0);
    scene.add(rimLight);

    let isPointerDown = false;
    let previousPointerX = 0;
    let previousPointerY = 0;
    let velocityX = 0;
    let velocityY = 0;
    let rotationX = 0;
    let rotationY = 0;

    let hoverTargetX = 0;
    let hoverTargetY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isPointerDown = true;
      previousPointerX = e.clientX;
      previousPointerY = e.clientY;
      velocityX = 0;
      velocityY = 0;
      try {
        container.setPointerCapture(e.pointerId);
      } catch {}
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const normX = (e.clientX - centerX) / (window.innerWidth / 2);
      const normY = (e.clientY - centerY) / (window.innerHeight / 2);

      glintLight.position.set(normX * 6, -normY * 4 + 2, 5);

      if (isPointerDown) {
        const deltaX = e.clientX - previousPointerX;
        const deltaY = e.clientY - previousPointerY;

        velocityX = deltaX * 0.009;
        velocityY = deltaY * 0.009;

        rotationY += velocityX;
        rotationX += velocityY;

        previousPointerX = e.clientX;
        previousPointerY = e.clientY;
      } else {
        hoverTargetY = normX * 0.45;
        hoverTargetX = normY * 0.35;
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      isPointerDown = false;
      try {
        container.releasePointerCapture(e.pointerId);
      } catch {}
    };

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);

    const clock = new THREE.Clock();
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      if (!isPointerDown) {
        rotationY += velocityX;
        rotationX += velocityY;

        velocityX *= 0.94;
        velocityY *= 0.94;

        if (Math.abs(velocityX) < 0.0004 && Math.abs(velocityY) < 0.0004) {
          rotationY += 0.0025;
        }
      }

      mesh.rotation.y = rotationY + hoverTargetY;
      mesh.rotation.x = rotationX + hoverTargetX;

      mesh.position.y = Math.sin(elapsedTime * 1.5) * 0.04;
      mesh.rotation.z = Math.sin(elapsedTime * 0.7) * 0.04;

      const pulse = 1.0 + Math.sin(elapsedTime * 2.2) * 0.12;
      centerFlare.scale.set(3.4 * pulse, 3.4 * pulse, 1.0);
      centerFlareMaterial.opacity = 0.72 + Math.sin(elapsedTime * 2.8) * 0.18;

      tipFlares.forEach((item, idx) => {
        const glint = Math.sin(elapsedTime * 3.2 + idx * 1.57 + mesh.rotation.y * 2.5);
        const intensity = Math.max(0.15, Math.pow((glint + 1) / 2, 3));
        item.sprite.material.opacity = intensity * 0.95;
        item.sprite.scale.set(item.baseScale * (0.8 + intensity * 0.7), item.baseScale * (0.8 + intensity * 0.7), 1.0);
      });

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
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }

      geometry.dispose();
      material.dispose();
      envTexture.dispose();
      flareTexture.dispose();
      centerFlareMaterial.dispose();
      tipFlares.forEach((item) => item.sprite.material.dispose());
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative isolate flex items-center justify-center select-none cursor-grab active:cursor-grabbing touch-none ${className}`}
    >
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <div className="w-[90%] h-[90%] rounded-full bg-[radial-gradient(circle,_rgba(255,255,255,0.22)_0%,_rgba(215,235,255,0.1)_35%,_rgba(150,190,255,0.03)_60%,_transparent_75%)] blur-2xl animate-pulse" style={{ animationDuration: '4s' }} />
        <div className="w-[140%] h-[140%] rounded-full bg-[radial-gradient(circle,_rgba(190,220,255,0.08)_0%,_transparent_70%)] blur-3xl" />
        <div className="w-[150%] h-[1.5px] bg-gradient-to-r from-transparent via-white/30 to-transparent blur-sm rotate-12" />
        <div className="w-[150%] h-[1.5px] bg-gradient-to-r from-transparent via-white/30 to-transparent blur-sm -rotate-12" />
      </div>
    </div>
  );
}
