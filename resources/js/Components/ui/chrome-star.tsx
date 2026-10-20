import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';

interface ChromeStarProps {
  className?: string;
  enableScrollParallax?: boolean;
  autoRotateSpeed?: number;
  interactive?: boolean;
  loadingMode?: boolean;
  isExiting?: boolean;
}

export function ChromeStar({
  className = 'w-full max-w-[540px] lg:max-w-[580px] aspect-square',
  enableScrollParallax = true,
  autoRotateSpeed = 0.0025,
  interactive = true,
  loadingMode = false,
  isExiting = false,
}: ChromeStarProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isExitingRef = useRef(isExiting);

  useEffect(() => {
    isExitingRef.current = isExiting;
  }, [isExiting]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let width = container.clientWidth || 520;
    let height = container.clientHeight || 520;

    const pixelRatio = Math.min(window.devicePixelRatio, 2.5);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0, 8.8);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
      stencil: false,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(pixelRatio);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;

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
      0.15,
      0.14,
      0.94
    );
    composer.addPass(bloomPass);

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

      const topGlow = ctx.createRadialGradient(1024, 60, 0, 1024, 60, 480);
      topGlow.addColorStop(0, '#ffffff');
      topGlow.addColorStop(0.2, '#ffffff');
      topGlow.addColorStop(0.5, 'rgba(240, 248, 255, 0.85)');
      topGlow.addColorStop(0.8, 'rgba(180, 210, 255, 0.3)');
      topGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = topGlow;
      ctx.fillRect(0, 0, 2048, 520);

      const flare1 = ctx.createRadialGradient(550, 360, 0, 550, 360, 220);
      flare1.addColorStop(0, '#ffffff');
      flare1.addColorStop(0.35, '#ffffff');
      flare1.addColorStop(0.7, 'rgba(230, 240, 255, 0.5)');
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
      color: 0xdde3ed,
      metalness: 1.0,
      roughness: 0.032,
      clearcoat: 1.0,
      clearcoatRoughness: 0.018,
      reflectivity: 1.0,
      envMapIntensity: 1.85,
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.scale.set(0.85, 0.85, 0.85);
    scene.add(mesh);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.5);
    keyLight.position.set(4, 5, 4);
    scene.add(keyLight);

    const glintLight = new THREE.DirectionalLight(0xffffff, 1.6);
    glintLight.position.set(-2, 3, 5);
    scene.add(glintLight);

    const fillLight = new THREE.DirectionalLight(0xa0b4c8, 1.0);
    fillLight.position.set(-4, -3, 2);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0xffffff, 2.0, 15);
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

    let targetScrollY = window.scrollY;
    let smoothScrollY = window.scrollY;

    let currentAmplitude = 0;
    let prevYAngle = 0;

    const onScroll = () => {
      targetScrollY = window.scrollY;
    };

    if (enableScrollParallax) {
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    const onPointerDown = (e: PointerEvent) => {
      if (!interactive) return;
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
      if (!interactive) return;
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
      if (!interactive) return;
      isPointerDown = false;
      try {
        container.releasePointerCapture(e.pointerId);
      } catch {}
    };

    if (interactive) {
      container.addEventListener('pointerdown', onPointerDown);
      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerup', onPointerUp);
      window.addEventListener('pointercancel', onPointerUp);
    }

    const clock = new THREE.Clock();
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      if (loadingMode) {
        const targetAmplitude = isExitingRef.current ? 0.0 : Math.PI * 1.15;
        currentAmplitude += (targetAmplitude - currentAmplitude) * 0.07;

        const cycleTime = elapsedTime * 2.8;
        const rawSine = Math.sin(cycleTime);
        const easedSine = Math.sign(rawSine) * Math.pow(Math.abs(rawSine), 0.72);

        const targetY = easedSine * currentAmplitude;
        const angularVelocity = targetY - prevYAngle;
        prevYAngle = targetY;

        mesh.rotation.y = targetY;
        mesh.rotation.x = 0;
        mesh.rotation.z = THREE.MathUtils.clamp(-angularVelocity * 0.85, -0.16, 0.16);
        mesh.position.y = Math.abs(angularVelocity) * 0.18;

        glintLight.position.set(
          THREE.MathUtils.clamp(angularVelocity * 14, -5, 5),
          3,
          5
        );

        composer.render();
        return;
      }

      let inertiaTiltX = 0;
      let inertiaTiltZ = 0;

      if (enableScrollParallax) {
        const scrollDelta = targetScrollY - smoothScrollY;
        smoothScrollY += scrollDelta * 0.06;

        const lagDiff = targetScrollY - smoothScrollY;
        const lagY = lagDiff * 0.32;
        const parallaxY = smoothScrollY * 0.1;
        const totalOffsetY = THREE.MathUtils.clamp(parallaxY + lagY, -140, 240);

        if (wrapperRef.current) {
          wrapperRef.current.style.transform = `translate3d(0px, ${totalOffsetY}px, 0px)`;
        }

        inertiaTiltX = THREE.MathUtils.clamp(lagDiff * 0.0016, -0.32, 0.32);
        inertiaTiltZ = THREE.MathUtils.clamp(-lagDiff * 0.0007, -0.14, 0.14);
      }

      if (!isPointerDown) {
        rotationY += velocityX;
        rotationX += velocityY;

        velocityX *= 0.94;
        velocityY *= 0.94;

        if (Math.abs(velocityX) < 0.0004 && Math.abs(velocityY) < 0.0004) {
          rotationY += autoRotateSpeed;
        }
      }

      mesh.rotation.y = rotationY + hoverTargetY;
      mesh.rotation.x = rotationX + hoverTargetX + inertiaTiltX;
      mesh.rotation.z = Math.sin(elapsedTime * 0.7) * 0.04 + inertiaTiltZ;

      mesh.position.y = Math.sin(elapsedTime * 1.5) * 0.04;

      composer.render();
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth || 440;
      height = container.clientHeight || 440;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height);
      composer.setSize(width, height);
      bloomPass.resolution.set(width * pixelRatio, height * pixelRatio);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    return () => {
      if (enableScrollParallax) {
        window.removeEventListener('scroll', onScroll);
      }
      if (interactive) {
        container.removeEventListener('pointerdown', onPointerDown);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);
        window.removeEventListener('pointercancel', onPointerUp);
      }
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
  }, [enableScrollParallax, autoRotateSpeed, interactive, loadingMode]);

  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      <div ref={wrapperRef} className="h-full w-full will-change-transform">
        <div
          ref={containerRef}
          className={`h-full w-full touch-none [mask-image:radial-gradient(circle_at_center,black_50%,transparent_88%)] ${
            interactive ? 'cursor-grab active:cursor-grabbing' : 'cursor-default pointer-events-none'
          }`}
        />
      </div>
    </div>
  );
}
