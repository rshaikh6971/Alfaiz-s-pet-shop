"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Sparkles, RotateCw, Heart, Cookie, Hand } from "lucide-react";

export type PetPreset = "dog" | "cat" | "bunny";

interface PetHero3DProps {
  preset: PetPreset;
  onPresetChange: (preset: PetPreset) => void;
}

interface FloatingParticle {
  mesh: THREE.Object3D;
  vx: number;
  vy: number;
  vz: number;
  rotSpeed: number;
  life: number;
}

export default function PetHero3D({ preset, onPresetChange }: PetHero3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const presetRef = useRef<PetPreset>(preset);
  const actionRef = useRef<{
    jumpVelocity: number;
    jumpY: number;
    spinBoost: number;
    boopPulse: number;
    waveTimer: number;
    spawnTreats: boolean;
    spawnHearts: boolean;
  }>({
    jumpVelocity: 0,
    jumpY: 0,
    spinBoost: 0,
    boopPulse: 0,
    waveTimer: 0,
    spawnTreats: false,
    spawnHearts: false,
  });

  const [interactionHint, setInteractionHint] = useState(
    "Drag to orbit 360° • Click pet to boop & wave"
  );
  const [boopCount, setBoopCount] = useState(0);

  useEffect(() => {
    presetRef.current = preset;
  }, [preset]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 520;
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 1.32, 6.25);
    camera.lookAt(0, 0.28, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.14;
    container.appendChild(renderer.domElement);

    // Studio 3-point lighting
    const hemiLight = new THREE.HemisphereLight(0xfff8ee, 0xd8c3aa, 1.3);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff3e0, 2.2);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe86a42, 1.5);
    rimLight.position.set(-5, 3, -4);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0x2f6f5e, 1.15, 14);
    fillLight.position.set(3.5, -0.5, 2.5);
    scene.add(fillLight);

    // Root stage group for user drag-orbit
    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    // Sculpted circular studio pedestal
    const pedestalGroup = new THREE.Group();
    pedestalGroup.position.y = -1.28;
    stageGroup.add(pedestalGroup);

    const baseMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(1.8, 2.0, 0.24, 48),
      new THREE.MeshStandardMaterial({
        color: 0xf2eae0,
        roughness: 0.35,
        metalness: 0.05,
      })
    );
    pedestalGroup.add(baseMesh);

    const rimRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.85, 0.045, 16, 64),
      new THREE.MeshStandardMaterial({
        color: 0xe5a93b,
        roughness: 0.25,
        metalness: 0.78,
      })
    );
    rimRing.rotation.x = Math.PI / 2;
    rimRing.position.y = 0.11;
    pedestalGroup.add(rimRing);

    const shadowDisc = new THREE.Mesh(
      new THREE.CircleGeometry(1.38, 32),
      new THREE.MeshBasicMaterial({
        color: 0x3b2c22,
        transparent: true,
        opacity: 0.16,
      })
    );
    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.position.y = 0.125;
    pedestalGroup.add(shadowDisc);

    // Pet Group
    const petRoot = new THREE.Group();
    petRoot.position.y = -0.1;
    stageGroup.add(petRoot);

    const animatedParts: {
      tail?: THREE.Object3D;
      head?: THREE.Object3D;
      leftEar?: THREE.Object3D;
      rightEar?: THREE.Object3D;
      leftArm?: THREE.Object3D;
      rightArm?: THREE.Object3D;
      leftLeg?: THREE.Object3D;
      rightLeg?: THREE.Object3D;
      eyes?: THREE.Object3D[];
      prop?: THREE.Object3D;
    } = {};

    const createRoundedMaterial = (color: number, roughness = 0.55) =>
      new THREE.MeshPhysicalMaterial({
        color,
        roughness,
        metalness: 0.04,
        clearcoat: 0.2,
        clearcoatRoughness: 0.45,
      });

    const eyeMat = new THREE.MeshPhysicalMaterial({
      color: 0x161412,
      roughness: 0.08,
      clearcoat: 1.0,
    });
    const eyeHighlightMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const noseMat = new THREE.MeshStandardMaterial({ color: 0x2a1f1b, roughness: 0.3 });
    const pinkMat = new THREE.MeshStandardMaterial({ color: 0xf4a59b, roughness: 0.6 });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xebb144,
      roughness: 0.22,
      metalness: 0.85,
    });

    const buildEye = (x: number, y: number, z: number, scale = 1) => {
      const g = new THREE.Group();
      g.position.set(x, y, z);
      const ball = new THREE.Mesh(
        new THREE.SphereGeometry(0.085 * scale, 18, 18),
        eyeMat
      );
      const glint = new THREE.Mesh(
        new THREE.SphereGeometry(0.028 * scale, 10, 10),
        eyeHighlightMat
      );
      glint.position.set(0.025 * scale, 0.03 * scale, 0.07 * scale);
      g.add(ball, glint);
      return g;
    };

    // Sculpted 3D Arm + Hand (Paw with sculpted fingers & pink paw pad)
    const buildArmWithHand = (
      side: -1 | 1,
      armMat: THREE.Material,
      handMat: THREE.Material,
      armLength = 0.46,
      armRadius = 0.125
    ) => {
      const shoulderPivot = new THREE.Group();
      shoulderPivot.position.set(side * 0.49, -0.22, 0.14);

      const upperArm = new THREE.Mesh(
        new THREE.CapsuleGeometry(armRadius, armLength, 12, 16),
        armMat
      );
      upperArm.position.set(side * 0.08, -armLength * 0.46, 0.06);
      upperArm.rotation.z = side * 0.22;
      upperArm.rotation.x = -0.28;
      shoulderPivot.add(upperArm);

      // Articulated Paw Hand at wrist
      const handGroup = new THREE.Group();
      handGroup.position.set(side * 0.14, -armLength * 0.92, 0.18);

      const palm = new THREE.Mesh(
        new THREE.SphereGeometry(armRadius * 1.28, 18, 18),
        handMat
      );
      palm.scale.set(1.05, 0.85, 1.28);
      handGroup.add(palm);

      // Three sculpted paw fingers/toes
      [-0.075, 0, 0.075].forEach((tx, i) => {
        const finger = new THREE.Mesh(
          new THREE.SphereGeometry(armRadius * 0.46, 12, 12),
          handMat
        );
        finger.position.set(tx, -0.02, armRadius * 1.18 + (i === 1 ? 0.03 : 0));
        handGroup.add(finger);
      });

      // Pink bean pad on palm underside/front
      const pad = new THREE.Mesh(
        new THREE.SphereGeometry(armRadius * 0.62, 12, 12),
        pinkMat
      );
      pad.scale.set(1, 0.5, 0.85);
      pad.position.set(0, -armRadius * 0.58, 0.04);
      handGroup.add(pad);

      shoulderPivot.add(handGroup);
      return shoulderPivot;
    };

    const buildHindLeg = (
      side: -1 | 1,
      legMat: THREE.Material,
      pawMat: THREE.Material,
      scale = 1
    ) => {
      const hip = new THREE.Group();
      hip.position.set(side * 0.42 * scale, -0.68, -0.24);

      const thigh = new THREE.Mesh(
        new THREE.SphereGeometry(0.24 * scale, 18, 18),
        legMat
      );
      thigh.scale.set(0.85, 1.18, 1.1);
      hip.add(thigh);

      const foot = new THREE.Mesh(
        new THREE.SphereGeometry(0.18 * scale, 18, 18),
        pawMat
      );
      foot.scale.set(0.95, 0.62, 1.45);
      foot.position.set(0, -0.28, 0.16);
      hip.add(foot);

      return hip;
    };

    const clearGroup = (group: THREE.Group) => {
      while (group.children.length > 0) {
        const child = group.children[0];
        group.remove(child);
        child.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            obj.geometry.dispose();
          }
        });
      }
    };

    const buildPetModel = (kind: PetPreset) => {
      clearGroup(petRoot);
      animatedParts.tail = undefined;
      animatedParts.head = undefined;
      animatedParts.leftEar = undefined;
      animatedParts.rightEar = undefined;
      animatedParts.leftArm = undefined;
      animatedParts.rightArm = undefined;
      animatedParts.leftLeg = undefined;
      animatedParts.rightLeg = undefined;
      animatedParts.eyes = [];
      animatedParts.prop = undefined;

      if (kind === "dog") {
        const furMat = createRoundedMaterial(0xd98445, 0.6);
        const creamFurMat = createRoundedMaterial(0xfbf3e6, 0.65);
        const collarMat = createRoundedMaterial(0xe86a42, 0.36);

        const torso = new THREE.Mesh(
          new THREE.CapsuleGeometry(0.52, 0.52, 16, 24),
          furMat
        );
        torso.position.set(0, -0.45, -0.05);
        torso.rotation.x = 0.14;
        petRoot.add(torso);

        const chest = new THREE.Mesh(
          new THREE.SphereGeometry(0.42, 24, 24),
          creamFurMat
        );
        chest.scale.set(0.95, 1.15, 0.72);
        chest.position.set(0, -0.38, 0.25);
        petRoot.add(chest);

        // Articulated Front Arms & Paw Hands
        const leftArm = buildArmWithHand(-1, furMat, creamFurMat, 0.48, 0.125);
        const rightArm = buildArmWithHand(1, furMat, creamFurMat, 0.48, 0.125);
        petRoot.add(leftArm, rightArm);
        animatedParts.leftArm = leftArm;
        animatedParts.rightArm = rightArm;

        // Articulated Hind Legs & Paws
        const leftLeg = buildHindLeg(-1, furMat, creamFurMat, 1);
        const rightLeg = buildHindLeg(1, furMat, creamFurMat, 1);
        petRoot.add(leftLeg, rightLeg);
        animatedParts.leftLeg = leftLeg;
        animatedParts.rightLeg = rightLeg;

        // Collar & Gold Bell
        const collar = new THREE.Mesh(
          new THREE.TorusGeometry(0.45, 0.08, 16, 36),
          collarMat
        );
        collar.rotation.x = Math.PI / 2 + 0.15;
        collar.position.set(0, -0.02, 0.06);
        petRoot.add(collar);

        const bell = new THREE.Mesh(new THREE.SphereGeometry(0.1, 18, 18), goldMat);
        bell.position.set(0, -0.1, 0.52);
        petRoot.add(bell);

        // Head
        const headGroup = new THREE.Group();
        headGroup.position.set(0, 0.45, 0.14);
        petRoot.add(headGroup);
        animatedParts.head = headGroup;

        const skull = new THREE.Mesh(
          new THREE.SphereGeometry(0.58, 28, 28),
          furMat
        );
        skull.scale.set(1.06, 0.96, 1.0);
        headGroup.add(skull);

        const muzzle = new THREE.Mesh(
          new THREE.SphereGeometry(0.3, 24, 24),
          creamFurMat
        );
        muzzle.scale.set(1.15, 0.85, 1.05);
        muzzle.position.set(0, -0.14, 0.44);
        headGroup.add(muzzle);

        const nose = new THREE.Mesh(
          new THREE.SphereGeometry(0.09, 16, 16),
          noseMat
        );
        nose.scale.set(1.25, 0.9, 0.9);
        nose.position.set(0, -0.04, 0.72);
        headGroup.add(nose);

        const tongue = new THREE.Mesh(
          new THREE.CapsuleGeometry(0.055, 0.09, 8, 12),
          pinkMat
        );
        tongue.position.set(0, -0.27, 0.62);
        tongue.rotation.x = 0.35;
        headGroup.add(tongue);

        const leftEye = buildEye(-0.22, 0.09, 0.5);
        const rightEye = buildEye(0.22, 0.09, 0.5);
        headGroup.add(leftEye, rightEye);
        animatedParts.eyes = [leftEye, rightEye];

        const earGeo = new THREE.ConeGeometry(0.2, 0.44, 16);
        const leftEar = new THREE.Group();
        leftEar.position.set(-0.36, 0.48, 0.02);
        leftEar.rotation.z = 0.32;
        leftEar.rotation.x = 0.12;
        const lOuter = new THREE.Mesh(earGeo, furMat);
        const lInner = new THREE.Mesh(
          new THREE.ConeGeometry(0.11, 0.28, 12),
          pinkMat
        );
        lInner.position.set(0, -0.02, 0.06);
        leftEar.add(lOuter, lInner);

        const rightEar = leftEar.clone();
        rightEar.position.set(0.36, 0.48, 0.02);
        rightEar.rotation.z = -0.32;
        headGroup.add(leftEar, rightEar);
        animatedParts.leftEar = leftEar;
        animatedParts.rightEar = rightEar;

        const tailPivot = new THREE.Group();
        tailPivot.position.set(0, -0.58, -0.52);
        const tailMesh = new THREE.Mesh(
          new THREE.TorusGeometry(0.26, 0.11, 14, 24, Math.PI * 1.25),
          creamFurMat
        );
        tailMesh.rotation.y = Math.PI / 2;
        tailMesh.position.set(0, 0.22, -0.1);
        tailPivot.add(tailMesh);
        petRoot.add(tailPivot);
        animatedParts.tail = tailPivot;

        // Floating 3D Bone
        const bone = new THREE.Group();
        bone.position.set(1.42, 0.38, 0.25);
        const boneMat = createRoundedMaterial(0xfaf3e8, 0.35);
        const shaft = new THREE.Mesh(
          new THREE.CylinderGeometry(0.08, 0.08, 0.44, 14),
          boneMat
        );
        shaft.rotation.z = Math.PI / 2;
        bone.add(shaft);
        [
          [-0.22, 0.07],
          [-0.22, -0.07],
          [0.22, 0.07],
          [0.22, -0.07],
        ].forEach(([kx, ky]) => {
          const knob = new THREE.Mesh(
            new THREE.SphereGeometry(0.095, 14, 14),
            boneMat
          );
          knob.position.set(kx, ky, 0);
          bone.add(knob);
        });
        petRoot.add(bone);
        animatedParts.prop = bone;
      } else if (kind === "cat") {
        const furMat = createRoundedMaterial(0x8e99a4, 0.55);
        const creamFurMat = createRoundedMaterial(0xf7f2eb, 0.6);
        const collarMat = createRoundedMaterial(0x2f6f5e, 0.35);

        const torso = new THREE.Mesh(
          new THREE.CapsuleGeometry(0.45, 0.54, 16, 24),
          furMat
        );
        torso.position.set(0, -0.46, -0.04);
        torso.rotation.x = 0.08;
        petRoot.add(torso);

        const chest = new THREE.Mesh(
          new THREE.SphereGeometry(0.35, 22, 22),
          creamFurMat
        );
        chest.scale.set(0.9, 1.15, 0.72);
        chest.position.set(0, -0.38, 0.22);
        petRoot.add(chest);

        // Articulated Front Arms & Mitten Paw Hands
        const leftArm = buildArmWithHand(-1, furMat, creamFurMat, 0.46, 0.11);
        leftArm.position.x = -0.42;
        const rightArm = buildArmWithHand(1, furMat, creamFurMat, 0.46, 0.11);
        rightArm.position.x = 0.42;
        petRoot.add(leftArm, rightArm);
        animatedParts.leftArm = leftArm;
        animatedParts.rightArm = rightArm;

        // Articulated Hind Legs
        const leftLeg = buildHindLeg(-1, furMat, creamFurMat, 0.9);
        const rightLeg = buildHindLeg(1, furMat, creamFurMat, 0.9);
        petRoot.add(leftLeg, rightLeg);
        animatedParts.leftLeg = leftLeg;
        animatedParts.rightLeg = rightLeg;

        const collar = new THREE.Mesh(
          new THREE.TorusGeometry(0.4, 0.07, 14, 32),
          collarMat
        );
        collar.rotation.x = Math.PI / 2 + 0.1;
        collar.position.set(0, -0.02, 0.04);
        petRoot.add(collar);

        const bell = new THREE.Mesh(new THREE.SphereGeometry(0.095, 16, 16), goldMat);
        bell.position.set(0, -0.08, 0.45);
        petRoot.add(bell);

        const headGroup = new THREE.Group();
        headGroup.position.set(0, 0.42, 0.1);
        petRoot.add(headGroup);
        animatedParts.head = headGroup;

        const skull = new THREE.Mesh(
          new THREE.SphereGeometry(0.54, 28, 28),
          furMat
        );
        skull.scale.set(1.12, 0.94, 0.98);
        headGroup.add(skull);

        const muzzle = new THREE.Mesh(
          new THREE.SphereGeometry(0.24, 20, 20),
          creamFurMat
        );
        muzzle.scale.set(1.2, 0.85, 0.9);
        muzzle.position.set(0, -0.13, 0.42);
        headGroup.add(muzzle);

        const nose = new THREE.Mesh(
          new THREE.ConeGeometry(0.07, 0.08, 3),
          pinkMat
        );
        nose.rotation.x = Math.PI;
        nose.position.set(0, -0.04, 0.62);
        headGroup.add(nose);

        const leftEye = buildEye(-0.21, 0.07, 0.48, 1.15);
        const rightEye = buildEye(0.21, 0.07, 0.48, 1.15);
        headGroup.add(leftEye, rightEye);
        animatedParts.eyes = [leftEye, rightEye];

        const whiskerMat = new THREE.MeshStandardMaterial({ color: 0xfefcf9 });
        [-1, 1].forEach((side) => {
          [-0.04, 0.03].forEach((wy) => {
            const w = new THREE.Mesh(
              new THREE.CylinderGeometry(0.009, 0.009, 0.36, 8),
              whiskerMat
            );
            w.rotation.z = Math.PI / 2 + side * wy * 2.5;
            w.position.set(side * 0.42, -0.1 + wy, 0.45);
            headGroup.add(w);
          });
        });

        const leftEar = new THREE.Group();
        leftEar.position.set(-0.36, 0.44, 0.02);
        leftEar.rotation.z = 0.28;
        const lOuter = new THREE.Mesh(new THREE.ConeGeometry(0.21, 0.42, 4), furMat);
        lOuter.rotation.y = Math.PI / 4;
        const lInner = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.28, 4), pinkMat);
        lInner.rotation.y = Math.PI / 4;
        lInner.position.set(0, -0.02, 0.06);
        leftEar.add(lOuter, lInner);

        const rightEar = leftEar.clone();
        rightEar.position.set(0.36, 0.44, 0.02);
        rightEar.rotation.z = -0.28;
        headGroup.add(leftEar, rightEar);
        animatedParts.leftEar = leftEar;
        animatedParts.rightEar = rightEar;

        const tailPivot = new THREE.Group();
        tailPivot.position.set(0, -0.68, -0.45);
        const tailCurve = new THREE.Mesh(
          new THREE.CapsuleGeometry(0.085, 0.72, 10, 14),
          furMat
        );
        tailCurve.position.set(0, 0.35, -0.18);
        tailCurve.rotation.x = -0.45;
        tailPivot.add(tailCurve);
        petRoot.add(tailPivot);
        animatedParts.tail = tailPivot;

        // Floating Yarn Ball
        const yarn = new THREE.Group();
        yarn.position.set(-1.38, 0.32, 0.25);
        const yarnMat = createRoundedMaterial(0xe86a42, 0.75);
        const yarnSphere = new THREE.Mesh(
          new THREE.SphereGeometry(0.24, 24, 24),
          yarnMat
        );
        const wrap1 = new THREE.Mesh(
          new THREE.TorusGeometry(0.23, 0.032, 10, 28),
          goldMat
        );
        wrap1.rotation.x = 0.6;
        const wrap2 = new THREE.Mesh(
          new THREE.TorusGeometry(0.23, 0.032, 10, 28),
          yarnMat
        );
        wrap2.rotation.y = 0.9;
        yarn.add(yarnSphere, wrap1, wrap2);
        petRoot.add(yarn);
        animatedParts.prop = yarn;
      } else {
        // Lop Bunny with articulated front arms & big bunny hind feet
        const furMat = createRoundedMaterial(0xf1e6d8, 0.68);
        const bellyMat = createRoundedMaterial(0xffffff, 0.72);
        const ribbonMat = createRoundedMaterial(0xe5a93b, 0.38);

        const torso = new THREE.Mesh(
          new THREE.SphereGeometry(0.52, 26, 26),
          furMat
        );
        torso.scale.set(0.95, 1.15, 0.98);
        torso.position.set(0, -0.45, -0.05);
        petRoot.add(torso);

        const belly = new THREE.Mesh(
          new THREE.SphereGeometry(0.37, 22, 22),
          bellyMat
        );
        belly.scale.set(0.88, 1.05, 0.72);
        belly.position.set(0, -0.44, 0.25);
        petRoot.add(belly);

        // Articulated Bunny Arms & Paw Hands
        const leftArm = buildArmWithHand(-1, furMat, bellyMat, 0.42, 0.115);
        leftArm.position.x = -0.44;
        const rightArm = buildArmWithHand(1, furMat, bellyMat, 0.42, 0.115);
        rightArm.position.x = 0.44;
        petRoot.add(leftArm, rightArm);
        animatedParts.leftArm = leftArm;
        animatedParts.rightArm = rightArm;

        // Big Bunny Hind Legs & Thumper Feet
        const leftLeg = buildHindLeg(-1, furMat, bellyMat, 1.08);
        const rightLeg = buildHindLeg(1, furMat, bellyMat, 1.08);
        petRoot.add(leftLeg, rightLeg);
        animatedParts.leftLeg = leftLeg;
        animatedParts.rightLeg = rightLeg;

        const ribbon = new THREE.Mesh(
          new THREE.TorusGeometry(0.41, 0.065, 14, 32),
          ribbonMat
        );
        ribbon.rotation.x = Math.PI / 2 + 0.08;
        ribbon.position.set(0, -0.02, 0.05);
        petRoot.add(ribbon);

        const headGroup = new THREE.Group();
        headGroup.position.set(0, 0.4, 0.12);
        petRoot.add(headGroup);
        animatedParts.head = headGroup;

        const skull = new THREE.Mesh(
          new THREE.SphereGeometry(0.52, 28, 28),
          furMat
        );
        skull.scale.set(1.08, 0.96, 1.0);
        headGroup.add(skull);

        const cheeks = new THREE.Mesh(
          new THREE.SphereGeometry(0.26, 20, 20),
          bellyMat
        );
        cheeks.scale.set(1.25, 0.82, 0.9);
        cheeks.position.set(0, -0.14, 0.4);
        headGroup.add(cheeks);

        const nose = new THREE.Mesh(
          new THREE.SphereGeometry(0.068, 14, 14),
          pinkMat
        );
        nose.scale.set(1.3, 0.9, 0.85);
        nose.position.set(0, -0.05, 0.58);
        headGroup.add(nose);

        const leftEye = buildEye(-0.22, 0.08, 0.46, 1.08);
        const rightEye = buildEye(0.22, 0.08, 0.46, 1.08);
        headGroup.add(leftEye, rightEye);
        animatedParts.eyes = [leftEye, rightEye];

        const earGeo = new THREE.CapsuleGeometry(0.13, 0.52, 12, 16);
        const leftEar = new THREE.Group();
        leftEar.position.set(-0.46, 0.28, -0.02);
        leftEar.rotation.z = 0.42;
        const lEarMesh = new THREE.Mesh(earGeo, furMat);
        lEarMesh.position.set(-0.08, -0.24, 0);
        leftEar.add(lEarMesh);

        const rightEar = new THREE.Group();
        rightEar.position.set(0.46, 0.28, -0.02);
        rightEar.rotation.z = -0.42;
        const rEarMesh = new THREE.Mesh(earGeo, furMat);
        rEarMesh.position.set(0.08, -0.24, 0);
        rightEar.add(rEarMesh);
        headGroup.add(leftEar, rightEar);
        animatedParts.leftEar = leftEar;
        animatedParts.rightEar = rightEar;

        const tailPivot = new THREE.Group();
        tailPivot.position.set(0, -0.68, -0.56);
        const puff = new THREE.Mesh(
          new THREE.SphereGeometry(0.2, 18, 18),
          bellyMat
        );
        tailPivot.add(puff);
        petRoot.add(tailPivot);
        animatedParts.tail = tailPivot;

        const carrot = new THREE.Group();
        carrot.position.set(1.4, 0.3, 0.22);
        carrot.rotation.z = -0.45;
        const carrotBody = new THREE.Mesh(
          new THREE.ConeGeometry(0.15, 0.56, 16),
          createRoundedMaterial(0xe86a42, 0.45)
        );
        carrotBody.rotation.x = Math.PI;
        const leaves = new THREE.Mesh(
          new THREE.ConeGeometry(0.14, 0.24, 8),
          createRoundedMaterial(0x2f6f5e, 0.55)
        );
        leaves.position.y = 0.34;
        carrot.add(carrotBody, leaves);
        petRoot.add(carrot);
        animatedParts.prop = carrot;
      }
    };

    buildPetModel(presetRef.current);

    // Orbiting 3D ambient gems & rings
    const orbitGroup = new THREE.Group();
    stageGroup.add(orbitGroup);

    const gemMat1 = new THREE.MeshPhysicalMaterial({
      color: 0xe86a42,
      roughness: 0.2,
      metalness: 0.1,
      clearcoat: 1,
    });
    const gemMat2 = new THREE.MeshPhysicalMaterial({
      color: 0x2f6f5e,
      roughness: 0.22,
      metalness: 0.15,
      clearcoat: 0.9,
    });
    const gemMat3 = new THREE.MeshStandardMaterial({
      color: 0xe5a93b,
      roughness: 0.25,
      metalness: 0.75,
    });

    const floatingOrbs: {
      mesh: THREE.Mesh;
      radius: number;
      speed: number;
      offset: number;
      yBase: number;
    }[] = [];
    [
      { geo: new THREE.OctahedronGeometry(0.14, 0), mat: gemMat1, r: 2.1, s: 0.65, o: 0, y: 0.85 },
      { geo: new THREE.TorusGeometry(0.14, 0.045, 12, 24), mat: gemMat3, r: 2.25, s: -0.5, o: 2.1, y: -0.2 },
      { geo: new THREE.IcosahedronGeometry(0.12, 0), mat: gemMat2, r: 1.95, s: 0.78, o: 4.2, y: 1.15 },
    ].forEach((cfg) => {
      const m = new THREE.Mesh(cfg.geo, cfg.mat);
      orbitGroup.add(m);
      floatingOrbs.push({
        mesh: m,
        radius: cfg.r,
        speed: cfg.s,
        offset: cfg.o,
        yBase: cfg.y,
      });
    });

    // Heart shape for boop burst
    const heartShape = new THREE.Shape();
    heartShape.moveTo(0, 0.06);
    heartShape.bezierCurveTo(0, 0.14, -0.14, 0.14, -0.14, 0.02);
    heartShape.bezierCurveTo(-0.14, -0.09, 0, -0.16, 0, -0.22);
    heartShape.bezierCurveTo(0, -0.16, 0.14, -0.09, 0.14, 0.02);
    heartShape.bezierCurveTo(0.14, 0.14, 0, 0.14, 0, 0.06);
    const heartGeo = new THREE.ExtrudeGeometry(heartShape, {
      depth: 0.04,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 2,
    });

    const particles: FloatingParticle[] = [];
    const treatGeo = new THREE.DodecahedronGeometry(0.09, 0);

    const spawnBurst = (isHearts: boolean) => {
      const count = isHearts ? 8 : 16;
      for (let i = 0; i < count; i++) {
        const mat = isHearts
          ? gemMat1
          : i % 2 === 0
          ? gemMat3
          : gemMat2;
        const m = new THREE.Mesh(isHearts ? heartGeo : treatGeo, mat);
        m.position.set(
          (Math.random() - 0.5) * 0.7,
          isHearts ? 0.95 : 1.35,
          (Math.random() - 0.5) * 0.6
        );
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.025 + Math.random() * 0.045;
        scene.add(m);
        particles.push({
          mesh: m,
          vx: Math.cos(angle) * speed,
          vy: (isHearts ? 0.045 : 0.065) + Math.random() * 0.045,
          vz: Math.sin(angle) * speed,
          rotSpeed: (Math.random() - 0.5) * 0.14,
          life: 1,
        });
      }
    };

    // Pointer interaction
    let isDragging = false;
    let pointerDownPos = { x: 0, y: 0 };
    let lastPointer = { x: 0, y: 0 };
    let targetRotY = -0.22;
    let targetRotX = 0.08;
    let currentRotY = -0.22;
    let currentRotX = 0.08;
    let hoverParallaxX = 0;
    let hoverParallaxY = 0;

    const dom = renderer.domElement;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      pointerDownPos = { x: e.clientX, y: e.clientY };
      lastPointer = { x: e.clientX, y: e.clientY };
      dom.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = dom.getBoundingClientRect();
      hoverParallaxX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.34;
      hoverParallaxY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.18;

      if (!isDragging) return;
      const dx = e.clientX - lastPointer.x;
      const dy = e.clientY - lastPointer.y;
      targetRotY += dx * 0.011;
      targetRotX = THREE.MathUtils.clamp(targetRotX + dy * 0.006, -0.35, 0.45);
      lastPointer = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      try {
        dom.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
      const dist = Math.hypot(
        e.clientX - pointerDownPos.x,
        e.clientY - pointerDownPos.y
      );
      if (dist < 6) {
        actionRef.current.jumpVelocity = 0.14;
        actionRef.current.boopPulse = 1;
        actionRef.current.waveTimer = 1.6;
        actionRef.current.spawnHearts = true;
        setBoopCount((c) => c + 1);
        setInteractionHint("Happy paw wave! Drag anywhere to spin 360°");
      }
    };

    dom.addEventListener("pointerdown", onPointerDown);
    dom.addEventListener("pointermove", onPointerMove);
    dom.addEventListener("pointerup", onPointerUp);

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

    let activeModelKind = presetRef.current;
    let switchPop = 1;
    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, clock.getDelta());
      const t = clock.elapsedTime;

      if (activeModelKind !== presetRef.current) {
        activeModelKind = presetRef.current;
        buildPetModel(activeModelKind);
        switchPop = 0.2;
        actionRef.current.waveTimer = 1.2;
      }

      if (switchPop < 1) {
        switchPop = Math.min(1, switchPop + 0.085);
      }

      if (actionRef.current.spawnTreats) {
        actionRef.current.spawnTreats = false;
        spawnBurst(false);
      }
      if (actionRef.current.spawnHearts) {
        actionRef.current.spawnHearts = false;
        spawnBurst(true);
      }

      if (actionRef.current.spinBoost > 0.001) {
        targetRotY += actionRef.current.spinBoost;
        actionRef.current.spinBoost *= 0.92;
      } else if (!isDragging) {
        targetRotY += 0.0024;
      }

      if (actionRef.current.jumpY > 0 || actionRef.current.jumpVelocity > 0) {
        actionRef.current.jumpY += actionRef.current.jumpVelocity;
        actionRef.current.jumpVelocity -= 0.0095;
        if (actionRef.current.jumpY <= 0) {
          actionRef.current.jumpY = 0;
          actionRef.current.jumpVelocity = 0;
        }
      }

      actionRef.current.boopPulse *= 0.9;
      if (actionRef.current.waveTimer > 0) {
        actionRef.current.waveTimer = Math.max(
          0,
          actionRef.current.waveTimer - dt
        );
      }

      currentRotY = THREE.MathUtils.lerp(
        currentRotY,
        targetRotY + hoverParallaxX,
        0.09
      );
      currentRotX = THREE.MathUtils.lerp(
        currentRotX,
        targetRotX + hoverParallaxY,
        0.09
      );
      stageGroup.rotation.y = currentRotY;
      stageGroup.rotation.x = currentRotX;

      const breath = Math.sin(t * 2.4) * 0.025;
      const popScale = THREE.MathUtils.lerp(0.65, 1, switchPop);
      const squash = 1 + actionRef.current.boopPulse * 0.1;
      petRoot.scale.set(
        popScale * squash,
        popScale * (1 - actionRef.current.boopPulse * 0.06),
        popScale * squash
      );
      petRoot.position.y = -0.1 + actionRef.current.jumpY + breath;

      const shadowScale = Math.max(0.55, 1 - actionRef.current.jumpY * 0.45);
      shadowDisc.scale.set(shadowScale, shadowScale, 1);

      // Animate arms & hands!
      const isWaving = actionRef.current.waveTimer > 0;
      const jumpLift = Math.min(1, actionRef.current.jumpY * 1.4);

      if (animatedParts.leftArm) {
        animatedParts.leftArm.rotation.x =
          Math.sin(t * 2.4) * 0.08 - jumpLift * 0.85;
        animatedParts.leftArm.rotation.z =
          -0.04 + Math.sin(t * 1.8) * 0.04 - jumpLift * 0.35;
      }
      if (animatedParts.rightArm) {
        if (isWaving) {
          animatedParts.rightArm.rotation.x = -1.75;
          animatedParts.rightArm.rotation.z = 0.45 + Math.sin(t * 13) * 0.38;
        } else {
          animatedParts.rightArm.rotation.x =
            THREE.MathUtils.lerp(
              animatedParts.rightArm.rotation.x,
              Math.cos(t * 2.4) * 0.08 - jumpLift * 0.85,
              0.16
            );
          animatedParts.rightArm.rotation.z = THREE.MathUtils.lerp(
            animatedParts.rightArm.rotation.z,
            0.04 - Math.sin(t * 1.8) * 0.04 + jumpLift * 0.35,
            0.16
          );
        }
      }

      // Hind legs kick playfully during jump
      if (animatedParts.leftLeg && animatedParts.rightLeg) {
        animatedParts.leftLeg.rotation.x = jumpLift * 0.45;
        animatedParts.rightLeg.rotation.x = jumpLift * 0.35;
      }

      if (animatedParts.head) {
        animatedParts.head.rotation.z =
          Math.sin(t * 1.4) * 0.06 + (isWaving ? -0.1 : 0);
        animatedParts.head.rotation.y = Math.sin(t * 0.9) * 0.1;
      }
      if (animatedParts.tail) {
        animatedParts.tail.rotation.z = Math.sin(t * 8.2) * 0.3;
      }
      if (animatedParts.leftEar && animatedParts.rightEar) {
        const earWiggle = Math.sin(t * 3.1) * 0.08;
        animatedParts.leftEar.rotation.x = 0.1 + earWiggle;
        animatedParts.rightEar.rotation.x = 0.1 - earWiggle;
      }
      const blinkWave = Math.sin(t * 1.15);
      const eyeScaleY = blinkWave > 0.985 ? 0.12 : 1;
      animatedParts.eyes?.forEach((eye) => {
        eye.scale.y = THREE.MathUtils.lerp(eye.scale.y, eyeScaleY, 0.45);
      });

      if (animatedParts.prop) {
        animatedParts.prop.position.y = 0.35 + Math.sin(t * 2.3) * 0.16;
        animatedParts.prop.rotation.y = t * 1.1;
        animatedParts.prop.rotation.z = Math.sin(t * 1.7) * 0.25;
      }

      floatingOrbs.forEach((orb) => {
        const a = t * orb.speed + orb.offset;
        orb.mesh.position.set(
          Math.cos(a) * orb.radius,
          orb.yBase + Math.sin(t * 1.8 + orb.offset) * 0.22,
          Math.sin(a) * orb.radius
        );
        orb.mesh.rotation.x = t * 0.9;
        orb.mesh.rotation.y = t * 1.2;
      });

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.mesh.position.x += p.vx;
        p.mesh.position.y += p.vy;
        p.mesh.position.z += p.vz;
        p.vy -= 0.0024;
        p.mesh.rotation.x += p.rotSpeed;
        p.mesh.rotation.y += p.rotSpeed;
        p.life -= 0.015;
        p.mesh.scale.setScalar(Math.max(0.01, p.life));
        if (p.life <= 0) {
          scene.remove(p.mesh);
          particles.splice(i, 1);
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      dom.removeEventListener("pointerdown", onPointerDown);
      dom.removeEventListener("pointermove", onPointerMove);
      dom.removeEventListener("pointerup", onPointerUp);
      clearGroup(petRoot);
      heartGeo.dispose();
      treatGeo.dispose();
      particles.forEach((p) => scene.remove(p.mesh));
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, []);

  const triggerJump = () => {
    actionRef.current.jumpVelocity = 0.15;
    actionRef.current.boopPulse = 1;
    actionRef.current.spawnHearts = true;
    setBoopCount((c) => c + 1);
  };

  const triggerWave = () => {
    actionRef.current.waveTimer = 2.0;
    actionRef.current.spawnHearts = true;
    setInteractionHint("Waving hello with paw hands!");
  };

  const triggerSpin = () => {
    actionRef.current.spinBoost = 0.36;
  };

  const triggerTreats = () => {
    actionRef.current.spawnTreats = true;
    actionRef.current.jumpVelocity = 0.12;
  };

  const petTabs: { id: PetPreset; label: string; breed: string }[] = [
    { id: "dog", label: "Sunny", breed: "Shiba Pup" },
    { id: "cat", label: "Mochi", breed: "Shorthair" },
    { id: "bunny", label: "Pippin", breed: "Holland Lop" },
  ];

  return (
    <div className="relative flex flex-col items-center">
      <div className="pointer-events-none absolute inset-4 rounded-[2.5rem] bg-gradient-to-br from-coral/15 via-amber/10 to-sage/15 blur-2xl" />

      <div className="relative w-full overflow-hidden rounded-[2.25rem] border border-ink/10 bg-gradient-to-b from-white/85 via-linen/60 to-linen/95 shadow-[0_30px_80px_-20px_rgba(28,25,23,0.16)] backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/8 px-5 py-3.5">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-2.5 w-2.5 animate-pulse rounded-full bg-sage" />
            <span className="text-xs font-semibold tracking-wider text-ink/75 uppercase">
              Live 3D Companion Stage
            </span>
          </div>
          <div className="flex items-center gap-2">
            {boopCount > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-coral/15 px-2.5 py-0.5 text-xs font-semibold text-coral-dark">
                <Heart className="h-3 w-3 fill-current" /> {boopCount} Boops
              </span>
            )}
            <span className="rounded-full bg-white/80 px-2.5 py-0.5 text-[11px] font-medium text-ink/65">
              WebGL 60fps
            </span>
          </div>
        </div>

        <div
          ref={containerRef}
          className="h-[410px] w-full cursor-grab active:cursor-grabbing sm:h-[460px]"
          aria-label="Interactive 3D pet companion canvas"
        />

        {/* Floating Companion Selector Pills */}
        <div className="pointer-events-none absolute top-16 left-4 flex flex-col gap-2">
          {petTabs.map((tab) => {
            const active = preset === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onPresetChange(tab.id)}
                className={`pointer-events-auto flex items-center gap-2 rounded-2xl border px-3 py-2 text-left transition-all duration-200 ${
                  active
                    ? "scale-105 border-ink bg-ink text-cream shadow-lg"
                    : "border-ink/10 bg-white/85 text-ink hover:border-coral/50 hover:bg-white"
                }`}
              >
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    tab.id === "dog"
                      ? "bg-coral"
                      : tab.id === "cat"
                      ? "bg-sage"
                      : "bg-amber"
                  }`}
                />
                <div>
                  <div className="text-xs font-bold leading-none">
                    {tab.label}
                  </div>
                  <div
                    className={`mt-0.5 text-[10px] ${
                      active ? "text-cream/70" : "text-ink/55"
                    }`}
                  >
                    {tab.breed}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom 3D Interactive Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-ink/8 bg-white/70 px-5 py-3.5 backdrop-blur-sm">
          <p className="text-xs font-medium text-ink/65">{interactionHint}</p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={triggerWave}
              className="inline-flex items-center gap-1.5 rounded-full border border-ink/12 bg-white px-3 py-1.5 text-xs font-semibold text-ink transition hover:-translate-y-0.5 hover:border-amber hover:text-ink"
            >
              <Hand className="h-3.5 w-3.5 text-amber" />
              Wave Paw
            </button>
            <button
              type="button"
              onClick={triggerJump}
              className="inline-flex items-center gap-1.5 rounded-full border border-ink/12 bg-white px-3 py-1.5 text-xs font-semibold text-ink transition hover:-translate-y-0.5 hover:border-coral hover:text-coral"
            >
              <Sparkles className="h-3.5 w-3.5 text-coral" />
              Jump
            </button>
            <button
              type="button"
              onClick={triggerSpin}
              className="inline-flex items-center gap-1.5 rounded-full border border-ink/12 bg-white px-3 py-1.5 text-xs font-semibold text-ink transition hover:-translate-y-0.5 hover:border-sage hover:text-sage"
            >
              <RotateCw className="h-3.5 w-3.5 text-sage" />
              360° Spin
            </button>
            <button
              type="button"
              onClick={triggerTreats}
              className="inline-flex items-center gap-1.5 rounded-full bg-coral px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-coral-dark"
            >
              <Cookie className="h-3.5 w-3.5" />
              Treats
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
