"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

interface CareStudio3DProps {
  activePillarId: string;
}

export default function CareStudio3D({ activePillarId }: CareStudio3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pillarRef = useRef<string>(activePillarId);

  useEffect(() => {
    pillarRef.current = activePillarId;
  }, [activePillarId]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const width = container.clientWidth || 460;
    const height = container.clientHeight || 420;
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 1.8, 5.4);
    camera.lookAt(0, 0.2, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    container.appendChild(renderer.domElement);

    const hemi = new THREE.HemisphereLight(0xfff4e6, 0x292524, 1.35);
    scene.add(hemi);

    const spot = new THREE.SpotLight(0xffe1b8, 3.4);
    spot.position.set(3.5, 6, 4.5);
    scene.add(spot);

    const rim = new THREE.PointLight(0xe86a42, 2.4, 12);
    rim.position.set(-3.5, 2, -2);
    scene.add(rim);

    const diorama = new THREE.Group();
    scene.add(diorama);

    const stageMat = new THREE.MeshStandardMaterial({
      color: 0x292524,
      roughness: 0.3,
      metalness: 0.35,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xe5a93b,
      roughness: 0.22,
      metalness: 0.82,
    });
    const coralMat = new THREE.MeshPhysicalMaterial({
      color: 0xe86a42,
      roughness: 0.32,
      clearcoat: 0.65,
    });
    const sageMat = new THREE.MeshPhysicalMaterial({
      color: 0x3b8b75,
      roughness: 0.32,
      clearcoat: 0.65,
    });

    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(1.7, 1.9, 0.26, 48),
      stageMat
    );
    base.position.y = -0.9;
    diorama.add(base);

    const goldRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.75, 0.04, 14, 64),
      goldMat
    );
    goldRing.rotation.x = Math.PI / 2;
    goldRing.position.y = -0.76;
    diorama.add(goldRing);

    const centerGroup = new THREE.Group();
    diorama.add(centerGroup);

    // 1. Nutrition Capsule + Leaf Orbit
    const nutritionObj = new THREE.Group();
    const jar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.62, 0.68, 1.25, 32),
      coralMat
    );
    const lid = new THREE.Mesh(
      new THREE.CylinderGeometry(0.55, 0.55, 0.22, 32),
      goldMat
    );
    lid.position.y = 0.72;
    const band = new THREE.Mesh(
      new THREE.CylinderGeometry(0.65, 0.66, 0.52, 32),
      new THREE.MeshStandardMaterial({ color: 0xfaf6f0, roughness: 0.5 })
    );
    nutritionObj.add(jar, lid, band);
    centerGroup.add(nutritionObj);

    // 2. Spa Hydro-Microbubble Cluster
    const spaObj = new THREE.Group();
    const tub = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 0.75, 0.65, 36),
      sageMat
    );
    tub.position.y = -0.35;
    spaObj.add(tub);
    const bubbleMat = new THREE.MeshPhysicalMaterial({
      color: 0xdff6ef,
      transparent: true,
      opacity: 0.75,
      roughness: 0.08,
      clearcoat: 1,
    });
    const bubbles: THREE.Mesh[] = [];
    for (let i = 0; i < 10; i++) {
      const b = new THREE.Mesh(
        new THREE.SphereGeometry(0.13 + (i % 3) * 0.06, 20, 20),
        bubbleMat
      );
      b.position.set(
        Math.cos(i * 1.1) * 0.55,
        0.15 + (i % 4) * 0.25,
        Math.sin(i * 1.1) * 0.55
      );
      spaObj.add(b);
      bubbles.push(b);
    }
    centerGroup.add(spaObj);

    // 3. Adoption Golden Paw Medallion
    const adoptionObj = new THREE.Group();
    const medallion = new THREE.Mesh(
      new THREE.CylinderGeometry(0.85, 0.85, 0.16, 40),
      goldMat
    );
    medallion.rotation.x = Math.PI / 2;
    adoptionObj.add(medallion);
    const mainPad = new THREE.Mesh(
      new THREE.SphereGeometry(0.28, 20, 20),
      coralMat
    );
    mainPad.scale.set(1.15, 0.9, 0.55);
    mainPad.position.set(0, -0.1, 0.1);
    adoptionObj.add(mainPad);
    [
      [-0.32, 0.22],
      [-0.11, 0.36],
      [0.11, 0.36],
      [0.32, 0.22],
    ].forEach(([tx, ty]) => {
      const toe = new THREE.Mesh(
        new THREE.SphereGeometry(0.12, 16, 16),
        coralMat
      );
      toe.scale.set(0.9, 1.15, 0.65);
      toe.position.set(tx, ty, 0.1);
      adoptionObj.add(toe);
    });
    centerGroup.add(adoptionObj);

    // Outer orbital rings + orbiting sparkle satellites
    const ringA = new THREE.Mesh(
      new THREE.TorusGeometry(1.42, 0.028, 12, 56),
      goldMat
    );
    ringA.rotation.x = 1.15;
    const ringB = new THREE.Mesh(
      new THREE.TorusGeometry(1.62, 0.022, 12, 56),
      coralMat
    );
    ringB.rotation.y = 0.95;
    diorama.add(ringA, ringB);

    const satellites: THREE.Mesh[] = [];
    for (let i = 0; i < 6; i++) {
      const s = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.085, 0),
        i % 2 === 0 ? goldMat : coralMat
      );
      diorama.add(s);
      satellites.push(s);
    }

    // Drag to orbit diorama
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let userRotY = 0;
    let userRotX = 0;

    const dom = renderer.domElement;
    const down = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      dom.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      userRotY += (e.clientX - lastX) * 0.012;
      userRotX = THREE.MathUtils.clamp(
        userRotX + (e.clientY - lastY) * 0.008,
        -0.4,
        0.4
      );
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

      const active = pillarRef.current;
      nutritionObj.visible = active === "nutrition";
      spaObj.visible = active === "spa";
      adoptionObj.visible = active === "adoption";

      diorama.rotation.y = THREE.MathUtils.lerp(
        diorama.rotation.y,
        userRotY,
        0.1
      );
      diorama.rotation.x = THREE.MathUtils.lerp(
        diorama.rotation.x,
        userRotX,
        0.1
      );

      centerGroup.rotation.y = t * 0.8;
      centerGroup.position.y = Math.sin(t * 2) * 0.14 + 0.15;

      ringA.rotation.z = t * 0.45;
      ringB.rotation.x = t * -0.35;

      satellites.forEach((sat, idx) => {
        const angle = t * 0.95 + idx * ((Math.PI * 2) / satellites.length);
        sat.position.set(
          Math.cos(angle) * 1.65,
          Math.sin(t * 2.2 + idx) * 0.45 + 0.2,
          Math.sin(angle) * 1.65
        );
        sat.rotation.x = t * 1.3;
        sat.rotation.y = t * 1.6;
      });

      bubbles.forEach((b, idx) => {
        b.position.y = 0.1 + ((t * 0.45 + idx * 0.3) % 1.15);
      });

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
  }, []);

  return (
    <div
      ref={containerRef}
      className="h-[340px] w-full cursor-grab active:cursor-grabbing sm:h-[400px]"
      aria-label="3D Care Studio Diorama"
    />
  );
}
