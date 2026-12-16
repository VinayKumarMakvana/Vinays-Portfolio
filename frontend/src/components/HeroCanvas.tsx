"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Centered sculptural Three.js WebGL backdrop:
 * Minimal concentric brushed-gold & espresso architectural halo rings inspired by sunlit gallery arches.
 * Zero square particle dust, 60fps responsive parallax, clean unmount disposal.
 */
export function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      40,
      Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.z = 8.2;

    const group = new THREE.Group();
    const syncScale = () => {
      const desktop = window.innerWidth >= 1024;
      group.position.set(0, desktop ? 0.55 : 0.25, 0);
      group.scale.setScalar(desktop ? 1 : 0.68);
    };
    syncScale();
    scene.add(group);

    // 1. Primary Brushed Gold Sculptural Sunburst Torus
    const goldRingGeo = new THREE.TorusGeometry(2.35, 0.016, 16, 140);
    const goldRingMat = new THREE.MeshBasicMaterial({
      color: 0xc48f36,
      transparent: true,
      opacity: 0.24,
    });
    const goldRing = new THREE.Mesh(goldRingGeo, goldRingMat);
    goldRing.rotation.x = Math.PI * 0.36;
    goldRing.rotation.y = Math.PI * 0.08;
    group.add(goldRing);

    // 2. Secondary Fine Espresso Umber Ring
    const umberRingGeo = new THREE.TorusGeometry(2.95, 0.009, 12, 140);
    const umberRingMat = new THREE.MeshBasicMaterial({
      color: 0x231f1d,
      transparent: true,
      opacity: 0.14,
    });
    const umberRing = new THREE.Mesh(umberRingGeo, umberRingMat);
    umberRing.rotation.x = -Math.PI * 0.28;
    umberRing.rotation.z = Math.PI * 0.14;
    group.add(umberRing);

    // 3. Delicate Inner Warm Brass Halo
    const innerRingGeo = new THREE.TorusGeometry(1.65, 0.01, 12, 120);
    const innerRingMat = new THREE.MeshBasicMaterial({
      color: 0x9c6d22,
      transparent: true,
      opacity: 0.16,
    });
    const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
    innerRing.rotation.y = Math.PI * 0.25;
    group.add(innerRing);

    let targetX = 0;
    let targetY = 0;
    let smoothX = 0;
    let smoothY = 0;

    const onMouseMove = (e: MouseEvent) => {
      targetX = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      targetY = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    };

    const onResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      syncScale();
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const startTime = performance.now();

    const animate = () => {
      const t = (performance.now() - startTime) / 1000;
      smoothX += (targetX - smoothX) * 0.035;
      smoothY += (targetY - smoothY) * 0.035;

      goldRing.rotation.z = t * 0.08 + smoothX * 0.18;
      goldRing.rotation.x = Math.PI * 0.36 + smoothY * 0.14;

      umberRing.rotation.z = -t * 0.06 - smoothX * 0.12;
      umberRing.rotation.y = smoothX * 0.16;

      innerRing.rotation.x = t * 0.1 + smoothY * 0.15;
      innerRing.rotation.y = Math.PI * 0.25 - smoothX * 0.2;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      goldRingGeo.dispose();
      goldRingMat.dispose();
      umberRingGeo.dispose();
      umberRingMat.dispose();
      innerRingGeo.dispose();
      innerRingMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-90"
    />
  );
}
