"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { Model3DKind } from "@/data/petShopData";

interface ProductPreview3DProps {
  kind: Model3DKind;
  colorHex: string;
  accentHex: string;
  studioWarm?: boolean;
  className?: string;
}

export default function ProductPreview3D({
  kind,
  colorHex,
  accentHex,
  studioWarm = false,
  className = "h-72 w-full",
}: ProductPreview3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const width = container.clientWidth || 380;
    const height = container.clientHeight || 300;
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 1.15, 4.4);
    camera.lookAt(0, 0.1, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = studioWarm ? 1.2 : 1.05;
    container.appendChild(renderer.domElement);

    const hemi = new THREE.HemisphereLight(
      studioWarm ? 0xffe4c4 : 0xffffff,
      0x8b7b6b,
      1.3
    );
    scene.add(hemi);

    const key = new THREE.DirectionalLight(studioWarm ? 0xffcb8e : 0xfff8f0, 2.2);
    key.position.set(4, 5, 4);
    scene.add(key);

    const rim = new THREE.DirectionalLight(0xe86a42, 1.1);
    rim.position.set(-4, 2, -3);
    scene.add(rim);

    const root = new THREE.Group();
    scene.add(root);

    const mainMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(colorHex),
      roughness: 0.36,
      metalness: 0.08,
      clearcoat: 0.35,
    });
    const accentMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(accentHex),
      roughness: 0.24,
      metalness: 0.65,
    });
    const creamMat = new THREE.MeshStandardMaterial({
      color: 0xfaf6f0,
      roughness: 0.55,
    });

    if (kind === "collar") {
      const band = new THREE.Mesh(
        new THREE.TorusGeometry(0.92, 0.18, 20, 48),
        mainMat
      );
      band.rotation.x = Math.PI / 2 - 0.25;
      band.scale.set(1, 1, 1.45);
      root.add(band);

      const buckle = new THREE.Mesh(
        new THREE.BoxGeometry(0.28, 0.38, 0.12),
        accentMat
      );
      buckle.position.set(0, 0.2, 0.94);
      root.add(buckle);

      const bell = new THREE.Mesh(new THREE.SphereGeometry(0.2, 22, 22), accentMat);
      bell.position.set(0, -0.32, 0.98);
      root.add(bell);
    } else if (kind === "bowl") {
      const base = new THREE.Mesh(
        new THREE.CylinderGeometry(0.85, 0.98, 0.38, 40),
        new THREE.MeshStandardMaterial({ color: 0x6b4f3b, roughness: 0.6 })
      );
      base.position.y = -0.35;
      root.add(base);

      const bowl = new THREE.Mesh(
        new THREE.CylinderGeometry(0.95, 0.68, 0.52, 40),
        mainMat
      );
      bowl.rotation.x = 0.24;
      bowl.position.y = 0.12;
      root.add(bowl);

      const innerRim = new THREE.Mesh(
        new THREE.TorusGeometry(0.88, 0.06, 14, 40),
        accentMat
      );
      innerRim.rotation.x = Math.PI / 2 + 0.24;
      innerRim.position.set(0, 0.36, 0.06);
      root.add(innerRim);
    } else if (kind === "bed") {
      const cushion = new THREE.Mesh(
        new THREE.CylinderGeometry(1.05, 1.12, 0.3, 40),
        mainMat
      );
      cushion.position.y = -0.25;
      root.add(cushion);

      const bolster = new THREE.Mesh(
        new THREE.TorusGeometry(1.02, 0.25, 18, 44, Math.PI * 1.6),
        mainMat
      );
      bolster.rotation.x = Math.PI / 2;
      bolster.rotation.z = 0.6;
      bolster.position.y = -0.02;
      root.add(bolster);

      const pillow = new THREE.Mesh(
        new THREE.BoxGeometry(0.55, 0.2, 0.42),
        accentMat
      );
      pillow.position.set(0.2, -0.02, 0.15);
      pillow.rotation.y = 0.3;
      root.add(pillow);
    } else if (kind === "nutrition") {
      const bottle = new THREE.Mesh(
        new THREE.CylinderGeometry(0.52, 0.55, 1.35, 32),
        mainMat
      );
      bottle.position.y = -0.15;
      root.add(bottle);

      const label = new THREE.Mesh(
        new THREE.CylinderGeometry(0.535, 0.535, 0.72, 32),
        creamMat
      );
      label.position.y = -0.15;
      root.add(label);

      const neck = new THREE.Mesh(
        new THREE.CylinderGeometry(0.2, 0.26, 0.3, 24),
        accentMat
      );
      neck.position.y = 0.65;
      root.add(neck);

      const pump = new THREE.Mesh(
        new THREE.BoxGeometry(0.45, 0.12, 0.14),
        accentMat
      );
      pump.position.set(0.14, 0.85, 0);
      root.add(pump);
    } else if (kind === "toy") {
      const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.74, 32, 32), mainMat);
      root.add(sphere);

      const ring1 = new THREE.Mesh(
        new THREE.TorusGeometry(0.76, 0.08, 16, 36),
        accentMat
      );
      ring1.rotation.x = 0.7;
      const ring2 = new THREE.Mesh(
        new THREE.TorusGeometry(0.76, 0.08, 16, 36),
        creamMat
      );
      ring2.rotation.y = 0.9;
      root.add(ring1, ring2);
    } else {
      // grooming kit
      const bottle = new THREE.Mesh(
        new THREE.CylinderGeometry(0.42, 0.44, 1.25, 28),
        mainMat
      );
      bottle.position.set(-0.4, -0.12, 0);
      root.add(bottle);

      const cap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.2, 0.28, 20),
        accentMat
      );
      cap.position.set(-0.4, 0.62, 0);
      root.add(cap);

      const brushHead = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.32, 0.35, 12, 18),
        new THREE.MeshStandardMaterial({ color: 0xd9b382, roughness: 0.45 })
      );
      brushHead.rotation.x = Math.PI / 2;
      brushHead.scale.set(1, 1, 0.4);
      brushHead.position.set(0.55, 0.05, 0.15);
      root.add(brushHead);

      const handle = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.1, 0.65, 14),
        new THREE.MeshStandardMaterial({ color: 0xd9b382, roughness: 0.45 })
      );
      handle.position.set(0.55, -0.5, 0.15);
      root.add(handle);
    }

    // Orbit ring underneath
    const orbit = new THREE.Mesh(
      new THREE.TorusGeometry(1.35, 0.025, 10, 48),
      accentMat
    );
    orbit.rotation.x = Math.PI / 2;
    orbit.position.y = -0.85;
    root.add(orbit);

    // Drag to rotate
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let rotY = 0.4;
    let rotX = 0.15;

    const dom = renderer.domElement;
    const down = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      dom.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      rotY += (e.clientX - lastX) * 0.014;
      rotX = THREE.MathUtils.clamp(rotX + (e.clientY - lastY) * 0.009, -0.6, 0.6);
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const up = (e: PointerEvent) => {
      dragging = false;
      try {
        dom.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    };

    dom.addEventListener("pointerdown", down);
    dom.addEventListener("pointermove", move);
    dom.addEventListener("pointerup", up);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      }
    });
    resizeObserver.observe(container);

    const clock = new THREE.Clock();
    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      if (!dragging) rotY += 0.008;
      root.rotation.y = THREE.MathUtils.lerp(root.rotation.y, rotY, 0.12);
      root.rotation.x = THREE.MathUtils.lerp(root.rotation.x, rotX, 0.12);
      root.position.y = Math.sin(t * 2.1) * 0.06;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      dom.removeEventListener("pointerdown", down);
      dom.removeEventListener("pointermove", move);
      dom.removeEventListener("pointerup", up);
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, [kind, colorHex, accentHex, studioWarm]);

  return (
    <div
      ref={containerRef}
      className={`${className} cursor-grab active:cursor-grabbing`}
      aria-label="3D product preview"
    />
  );
}
