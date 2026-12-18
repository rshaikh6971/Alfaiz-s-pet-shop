"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export default function FloatingBackdrop3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.z = 12;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 1.1);
    scene.add(ambient);
    const dir = new THREE.DirectionalLight(0xfff1dc, 1.4);
    dir.position.set(5, 8, 6);
    scene.add(dir);

    const group = new THREE.Group();
    scene.add(group);

    const palette = [0xe86a42, 0x2f6f5e, 0xe5a93b, 0xd8c3aa];
    const items: {
      mesh: THREE.Mesh;
      baseY: number;
      speed: number;
      phase: number;
      rotX: number;
      rotY: number;
    }[] = [];

    const geometries = [
      new THREE.TorusGeometry(0.36, 0.11, 14, 28),
      new THREE.OctahedronGeometry(0.32, 0),
      new THREE.SphereGeometry(0.24, 18, 18),
      new THREE.CapsuleGeometry(0.14, 0.34, 8, 14),
    ];

    for (let i = 0; i < 14; i++) {
      const mat = new THREE.MeshPhysicalMaterial({
        color: palette[i % palette.length],
        transparent: true,
        opacity: 0.22,
        roughness: 0.25,
        clearcoat: 0.7,
      });
      const geo = geometries[i % geometries.length];
      const mesh = new THREE.Mesh(geo, mat);

      const x = (Math.random() - 0.5) * 18;
      const y = (Math.random() - 0.5) * 11;
      const z = -2 - Math.random() * 6;
      mesh.position.set(x, y, z);
      const scale = 0.65 + Math.random() * 0.75;
      mesh.scale.setScalar(scale);

      group.add(mesh);
      items.push({
        mesh,
        baseY: y,
        speed: 0.4 + Math.random() * 0.6,
        phase: Math.random() * Math.PI * 2,
        rotX: (Math.random() - 0.5) * 0.012,
        rotY: (Math.random() - 0.5) * 0.015,
      });
    }

    let scrollOffset = 0;
    let mouseX = 0;
    let mouseY = 0;

    const onScroll = () => {
      scrollOffset = window.scrollY * 0.0018;
    };
    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.6;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 0.4;
    };
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, mouseX * 0.35, 0.04);
      group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, -mouseY * 0.25 + scrollOffset * 0.2, 0.04);

      items.forEach((item) => {
        item.mesh.position.y =
          item.baseY + Math.sin(t * item.speed + item.phase) * 0.55;
        item.mesh.rotation.x += item.rotX;
        item.mesh.rotation.y += item.rotY;
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      geometries.forEach((g) => g.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="pointer-events-none fixed inset-0 z-0 opacity-85"
      aria-hidden="true"
    />
  );
}
