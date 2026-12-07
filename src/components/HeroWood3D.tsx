"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

function createWoodTexture(tone: "walnut" | "teak" | "bark" = "walnut"): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 512, 512);
    if (tone === "bark") {
      grad.addColorStop(0, "#5B3823");
      grad.addColorStop(0.5, "#3E2416");
      grad.addColorStop(1, "#29170D");
    } else if (tone === "teak") {
      grad.addColorStop(0, "#A97145");
      grad.addColorStop(0.5, "#82522D");
      grad.addColorStop(1, "#5B361D");
    } else {
      grad.addColorStop(0, "#6E442B");
      grad.addColorStop(0.5, "#4A2C1B");
      grad.addColorStop(1, "#321D11");
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);

    const lines = tone === "bark" ? 150 : 115;
    for (let i = 0; i < lines; i++) {
      const yBase = (i / lines) * 512;
      ctx.beginPath();
      ctx.strokeStyle =
        i % 3 === 0
          ? "rgba(18, 9, 4, 0.45)"
          : i % 2 === 0
          ? "rgba(196, 134, 82, 0.30)"
          : "rgba(212, 175, 99, 0.14)";
      ctx.lineWidth = tone === "bark" ? (i % 3) + 1.1 : (i % 4) + 0.9;

      for (let x = 0; x <= 512; x += 14) {
        const freq = tone === "bark" ? 0.032 : 0.02;
        const amp = tone === "bark" ? 7 : 11;
        const wave =
          Math.sin((x + i * 19) * freq) * amp +
          Math.cos((x * 0.5 - i * 7) * 0.03) * 4;
        if (x === 0) ctx.moveTo(x, yBase + wave);
        else ctx.lineTo(x, yBase + wave);
      }
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(tone === "bark" ? 2.5 : 0.85, tone === "bark" ? 3.5 : 0.85);
  return texture;
}

/** Creates a carved solid-wood 3D "S" shape for ExtrudeGeometry */
function createCarvedWoodSShape(): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(0.42, 0.52);
  s.bezierCurveTo(0.42, 0.76, 0.22, 0.88, -0.02, 0.88);
  s.bezierCurveTo(-0.34, 0.88, -0.52, 0.68, -0.52, 0.42);
  s.bezierCurveTo(-0.52, 0.14, -0.28, 0.04, 0.04, -0.06);
  s.bezierCurveTo(0.28, -0.14, 0.34, -0.22, 0.34, -0.36);
  s.bezierCurveTo(0.34, -0.52, 0.18, -0.62, -0.04, -0.62);
  s.bezierCurveTo(-0.24, -0.62, -0.36, -0.52, -0.38, -0.34);
  s.lineTo(-0.58, -0.38);
  s.bezierCurveTo(-0.55, -0.68, -0.34, -0.84, -0.02, -0.84);
  s.bezierCurveTo(0.34, -0.84, 0.56, -0.64, 0.56, -0.34);
  s.bezierCurveTo(0.56, -0.06, 0.32, 0.06, 0.0, 0.16);
  s.bezierCurveTo(-0.22, 0.22, -0.3, 0.3, -0.3, 0.42);
  s.bezierCurveTo(-0.3, 0.56, -0.18, 0.66, 0.0, 0.66);
  s.bezierCurveTo(0.16, 0.66, 0.24, 0.58, 0.25, 0.46);
  s.closePath();
  return s;
}

/** Creates a realistic carved 3D botanical wood leaf with natural arch & beveled edges */
function createCarvedWoodLeafGeo(): THREE.BufferGeometry {
  const leaf = new THREE.Shape();
  // Stem base at (0, 0), pointed tip at (0, 0.26)
  leaf.moveTo(0, 0);
  leaf.bezierCurveTo(0.085, 0.055, 0.095, 0.175, 0, 0.26);
  leaf.bezierCurveTo(-0.095, 0.175, -0.085, 0.055, 0, 0);

  const geo = new THREE.ExtrudeGeometry(leaf, {
    depth: 0.014,
    bevelEnabled: true,
    bevelThickness: 0.006,
    bevelSize: 0.006,
    bevelSegments: 2,
    curveSegments: 10,
  });

  // Gently arch the wooden leaf along its length so it catches light like a real leaf
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const bend = Math.sin((y / 0.26) * Math.PI) * 0.032 - (x * x) * 1.4;
    pos.setZ(i, z + bend);
  }
  geo.computeVertexNormals();
  return geo;
}

export default function HeroWood3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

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

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 480;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.45;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 1.32, 7.2);
    camera.lookAt(0, 0.15, 0);

    // Big Warm Studio & Tree Spotlight Lighting
    const hemiLight = new THREE.HemisphereLight(0xfff8ec, 0x2b1d14, 1.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4de, 3.4);
    keyLight.position.set(5, 7, 6);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xf4efe5, 1.8);
    fillLight.position.set(-6, 3, 5);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xd4af63, 2.8);
    rimLight.position.set(-4, 4.5, -5);
    scene.add(rimLight);

    // Dedicated Big Warm Tree Spotlight & Canopy Glow
    const treeBigLight = new THREE.PointLight(0xffe09e, 3.8, 14);
    treeBigLight.position.set(0.9, 1.15, 2.9);
    scene.add(treeBigLight);

    const treeBackGlow = new THREE.PointLight(0xd4af63, 3.0, 12);
    treeBackGlow.position.set(0.6, 0.85, -2.2);
    scene.add(treeBackGlow);

    const underFill = new THREE.PointLight(0xc6a15b, 1.6, 12);
    underFill.position.set(0, -2.0, 2.6);
    scene.add(underFill);

    // Materials
    const walnutTex = createWoodTexture("walnut");
    const teakTex = createWoodTexture("teak");
    const barkTex = createWoodTexture("bark");

    const walnutMat = new THREE.MeshStandardMaterial({
      map: walnutTex,
      roughness: 0.36,
      metalness: 0.08,
    });

    const carvedWoodSMat = new THREE.MeshStandardMaterial({
      map: teakTex,
      color: 0xdca772,
      roughness: 0.32,
      metalness: 0.08,
    });

    const treeBarkWoodMat = new THREE.MeshStandardMaterial({
      map: barkTex,
      color: 0xb67b4f,
      roughness: 0.44,
      metalness: 0.06,
    });

    const leafWoodMats = [
      new THREE.MeshStandardMaterial({ map: teakTex, color: 0xd69d66, roughness: 0.32, metalness: 0.08, side: THREE.DoubleSide }),
      new THREE.MeshStandardMaterial({ map: walnutTex, color: 0xb67a48, roughness: 0.36, metalness: 0.08, side: THREE.DoubleSide }),
      new THREE.MeshStandardMaterial({ map: teakTex, color: 0xe2b17a, roughness: 0.28, metalness: 0.12, side: THREE.DoubleSide }),
    ];

    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xdfba6c,
      roughness: 0.18,
      metalness: 0.94,
    });

    const sculptureGroup = new THREE.Group();
    scene.add(sculptureGroup);

    const disposables: Array<{ dispose: () => void }> = [
      walnutTex,
      teakTex,
      barkTex,
      walnutMat,
      carvedWoodSMat,
      treeBarkWoodMat,
      goldMat,
      ...leafWoodMats,
    ];

    // 1. Hand-Turned Wooden Pedestal Base
    const basePoints = [
      new THREE.Vector2(0.0, -1.25),
      new THREE.Vector2(1.52, -1.25),
      new THREE.Vector2(1.58, -1.16),
      new THREE.Vector2(1.44, -1.04),
      new THREE.Vector2(1.24, -0.96),
      new THREE.Vector2(1.28, -0.78),
      new THREE.Vector2(0.0, -0.78),
    ];
    const baseGeo = new THREE.LatheGeometry(basePoints, 64);
    disposables.push(baseGeo);
    const baseMesh = new THREE.Mesh(baseGeo, walnutMat);
    sculptureGroup.add(baseMesh);

    // 2. Tamil-Inspired Fluted Timber Columns around Pedestal
    const fluteCount = 24;
    const fluteGeo = new THREE.CylinderGeometry(0.058, 0.058, 0.32, 16);
    disposables.push(fluteGeo);
    for (let i = 0; i < fluteCount; i++) {
      const angle = (i / fluteCount) * Math.PI * 2;
      const flute = new THREE.Mesh(fluteGeo, carvedWoodSMat);
      flute.position.set(
        Math.cos(angle) * 1.3,
        -0.96,
        Math.sin(angle) * 1.3
      );
      sculptureGroup.add(flute);
    }

    // 3. Carved Wooden Root Plinth under the Real 3D Wood Tree
    const moundGeo = new THREE.SphereGeometry(0.46, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2);
    disposables.push(moundGeo);
    const moundMesh = new THREE.Mesh(moundGeo, walnutMat);
    moundMesh.scale.set(1.15, 0.32, 1.15);
    moundMesh.position.set(0.56, -0.78, -0.04);
    sculptureGroup.add(moundMesh);

    // 4. Real 3D Carved Solid-Wood "S" Letter
    const sGroup = new THREE.Group();
    const sShape = createCarvedWoodSShape();
    const sExtrudeGeo = new THREE.ExtrudeGeometry(sShape, {
      depth: 0.28,
      bevelEnabled: true,
      bevelSegments: 5,
      steps: 2,
      bevelSize: 0.036,
      bevelThickness: 0.045,
      curveSegments: 32,
    });
    sExtrudeGeo.center();
    disposables.push(sExtrudeGeo);

    const sMesh = new THREE.Mesh(sExtrudeGeo, carvedWoodSMat);
    sGroup.add(sMesh);
    sGroup.position.set(-0.46, 0.16, 0.06);
    sculptureGroup.add(sGroup);

    // 5. Realistic 3D Wood Tree with Gold Inlaid Lines + Individual Carved Wood Leaves
    const treeGroup = new THREE.Group();

    const addWoodBranch = (
      points: THREE.Vector3[],
      rStart: number,
      rEnd: number,
      withGoldLine = false
    ) => {
      const curve = new THREE.CatmullRomCurve3(points);
      const segments = 24;
      const radialSegments = 14;
      const frames = curve.computeFrenetFrames(segments, false);
      const geo = new THREE.CylinderGeometry(rEnd, rStart, 1, radialSegments, segments);
      const pos = geo.attributes.position;

      for (let i = 0; i < pos.count; i++) {
        const yNorm = pos.getY(i) + 0.5;
        const idx = Math.min(segments, Math.round(yNorm * segments));
        const center = curve.getPointAt(yNorm);
        const angle = Math.atan2(pos.getZ(i), pos.getX(i));
        const rLocal = Math.hypot(pos.getX(i), pos.getZ(i));
        const N = frames.normals[idx];
        const B = frames.binormals[idx];
        const nx = center.x + rLocal * (Math.cos(angle) * N.x + Math.sin(angle) * B.x);
        const ny = center.y + rLocal * (Math.cos(angle) * N.y + Math.sin(angle) * B.y);
        const nz = center.z + rLocal * (Math.cos(angle) * N.z + Math.sin(angle) * B.z);
        pos.setXYZ(i, nx, ny, nz);
      }
      geo.computeVertexNormals();
      disposables.push(geo);
      const mesh = new THREE.Mesh(geo, treeBarkWoodMat);
      treeGroup.add(mesh);

      if (withGoldLine) {
        const goldPts = points.map((p, idx) => {
          const t = idx / (points.length - 1);
          const rOffset = rStart * (1 - t) + rEnd * t;
          return new THREE.Vector3(p.x, p.y, p.z + rOffset * 0.96);
        });
        const goldCurve = new THREE.CatmullRomCurve3(goldPts);
        const goldLineGeo = new THREE.TubeGeometry(goldCurve, 32, 0.012, 8, false);
        disposables.push(goldLineGeo);
        treeGroup.add(new THREE.Mesh(goldLineGeo, goldMat));

        const goldPtsBack = points.map((p, idx) => {
          const t = idx / (points.length - 1);
          const rOffset = rStart * (1 - t) + rEnd * t;
          return new THREE.Vector3(p.x + rOffset * 0.72, p.y, p.z - rOffset * 0.65);
        });
        const goldCurveBack = new THREE.CatmullRomCurve3(goldPtsBack);
        const goldBackGeo = new THREE.TubeGeometry(goldCurveBack, 32, 0.01, 8, false);
        disposables.push(goldBackGeo);
        treeGroup.add(new THREE.Mesh(goldBackGeo, goldMat));
      }
    };

    // Main curved 3D wood trunk with gold inlaid lines
    addWoodBranch(
      [
        new THREE.Vector3(0, -0.76, 0),
        new THREE.Vector3(-0.04, -0.35, 0.03),
        new THREE.Vector3(0.05, 0.05, -0.02),
        new THREE.Vector3(0.02, 0.42, 0.01),
      ],
      0.165,
      0.068,
      true
    );

    // Flared wooden roots
    const rootAngles = [0.2, 1.6, 3.0, 4.4, 5.5];
    rootAngles.forEach((ang, idx) => {
      const rx = Math.cos(ang);
      const rz = Math.sin(ang);
      addWoodBranch(
        [
          new THREE.Vector3(rx * 0.08, -0.56, rz * 0.08),
          new THREE.Vector3(rx * 0.22, -0.72, rz * 0.22),
          new THREE.Vector3(rx * (0.35 + (idx % 2) * 0.06), -0.78, rz * (0.35 + (idx % 2) * 0.06)),
        ],
        0.055,
        0.015,
        idx % 2 === 0
      );
    });

    // Sweeping carved wooden boughs & twigs
    const boughs: Array<{ pts: THREE.Vector3[]; r0: number; r1: number; gold: boolean }> = [
      {
        pts: [
          new THREE.Vector3(-0.01, 0.02, 0.0),
          new THREE.Vector3(-0.24, 0.24, 0.1),
          new THREE.Vector3(-0.46, 0.46, 0.16),
        ],
        r0: 0.072,
        r1: 0.022,
        gold: true,
      },
      {
        pts: [
          new THREE.Vector3(0.03, 0.1, -0.01),
          new THREE.Vector3(0.28, 0.34, -0.1),
          new THREE.Vector3(0.5, 0.56, -0.14),
        ],
        r0: 0.068,
        r1: 0.02,
        gold: true,
      },
      {
        pts: [
          new THREE.Vector3(0.03, 0.24, 0.01),
          new THREE.Vector3(0.18, 0.48, 0.22),
          new THREE.Vector3(0.32, 0.68, 0.34),
        ],
        r0: 0.055,
        r1: 0.018,
        gold: true,
      },
      {
        pts: [
          new THREE.Vector3(0.02, 0.28, -0.01),
          new THREE.Vector3(-0.18, 0.54, -0.2),
          new THREE.Vector3(-0.34, 0.74, -0.3),
        ],
        r0: 0.054,
        r1: 0.018,
        gold: false,
      },
      {
        pts: [
          new THREE.Vector3(0.02, 0.38, 0.01),
          new THREE.Vector3(0.05, 0.66, 0.04),
          new THREE.Vector3(0.0, 0.92, 0.0),
        ],
        r0: 0.058,
        r1: 0.016,
        gold: true,
      },
    ];
    boughs.forEach((b) => addWoodBranch(b.pts, b.r0, b.r1, b.gold));

    // Real 3D Carved Wood Leaves Clustered Around Every Branch Tip
    const leafGeo = createCarvedWoodLeafGeo();
    disposables.push(leafGeo);

    const branchTips: Array<[number, number, number, number]> = [
      // [x, y, z, leafCount]
      [0.0, 0.96, 0.0, 26],
      [-0.48, 0.50, 0.18, 22],
      [0.52, 0.58, -0.14, 22],
      [0.34, 0.70, 0.34, 20],
      [-0.36, 0.76, -0.30, 20],
      [-0.22, 0.74, 0.12, 16],
      [0.24, 0.76, -0.08, 16],
      [0.08, 0.68, 0.22, 14],
    ];

    const foliageGroup = new THREE.Group();
    const dummy = new THREE.Object3D();

    // Distribute individual carved wood leaves into 3 natural wood-tone InstancedMeshes
    const leavesByMat: Array<Array<{ pos: THREE.Vector3; rot: THREE.Euler; scale: number }>> = [
      [],
      [],
      [],
    ];

    let seed = 1;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    branchTips.forEach(([tx, ty, tz, count]) => {
      for (let i = 0; i < count; i++) {
        const theta = rand() * Math.PI * 2;
        const phi = rand() * Math.PI * 0.78;
        const dist = 0.04 + rand() * 0.26;

        const lx = tx + Math.sin(phi) * Math.cos(theta) * dist;
        const ly = ty + Math.cos(phi) * dist * 0.72;
        const lz = tz + Math.sin(phi) * Math.sin(theta) * dist;

        const matIdx = i % 3;
        leavesByMat[matIdx].push({
          pos: new THREE.Vector3(lx, ly, lz),
          rot: new THREE.Euler(
            0.35 + rand() * 1.15,
            theta + (rand() - 0.5) * 0.8,
            (rand() - 0.5) * 0.9
          ),
          scale: 0.78 + rand() * 0.55,
        });
      }
    });

    leavesByMat.forEach((items, matIdx) => {
      const inst = new THREE.InstancedMesh(leafGeo, leafWoodMats[matIdx], items.length);
      items.forEach((item, idx) => {
        dummy.position.copy(item.pos);
        dummy.rotation.copy(item.rot);
        dummy.scale.setScalar(item.scale);
        dummy.updateMatrix();
        inst.setMatrixAt(idx, dummy.matrix);
      });
      inst.instanceMatrix.needsUpdate = true;
      foliageGroup.add(inst);
    });

    // Subtle Antique-Gold Leaf Veins / Accent Leaves scattered in the canopy
    const goldLeafCount = 18;
    const goldInst = new THREE.InstancedMesh(leafGeo, goldMat, goldLeafCount);
    for (let i = 0; i < goldLeafCount; i++) {
      const tip = branchTips[i % branchTips.length];
      const ang = (i / goldLeafCount) * Math.PI * 2;
      dummy.position.set(
        tip[0] + Math.cos(ang) * 0.16,
        tip[1] + 0.06 + (i % 3) * 0.05,
        tip[2] + Math.sin(ang) * 0.16
      );
      dummy.rotation.set(0.65, ang, 0.25);
      dummy.scale.setScalar(0.82);
      dummy.updateMatrix();
      goldInst.setMatrixAt(i, dummy.matrix);
    }
    goldInst.instanceMatrix.needsUpdate = true;
    foliageGroup.add(goldInst);

    treeGroup.add(foliageGroup);
    treeGroup.position.set(0.56, 0.0, -0.04);
    sculptureGroup.add(treeGroup);

    // 6. 3 Rolling 3D Antique-Gold Circle Rings Encircling the Whole Centerpiece
    const ringsGroup = new THREE.Group();
    ringsGroup.position.set(0, 0.08, 0);

    const ring1Geo = new THREE.TorusGeometry(1.75, 0.026, 20, 96);
    const ring2Geo = new THREE.TorusGeometry(1.94, 0.022, 20, 96);
    const ring3Geo = new THREE.TorusGeometry(2.12, 0.018, 20, 96);
    disposables.push(ring1Geo, ring2Geo, ring3Geo);

    const goldRing1 = new THREE.Mesh(ring1Geo, goldMat);
    const goldRing2 = new THREE.Mesh(ring2Geo, goldMat);
    const goldRing3 = new THREE.Mesh(ring3Geo, goldMat);

    goldRing1.rotation.set(Math.PI / 3.2, 0.3, 0);
    goldRing2.rotation.set(-Math.PI / 3.5, -0.4, Math.PI / 6);
    goldRing3.rotation.set(Math.PI / 2.2, 0.7, -Math.PI / 4);

    ringsGroup.add(goldRing1, goldRing2, goldRing3);
    sculptureGroup.add(ringsGroup);

    // Interactive Pointer & Drag Orbit
    let targetRotX = 0.08;
    let targetRotY = 0;
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (isDragging) {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        targetRotY += dx * 0.01;
        targetRotX = Math.max(-0.4, Math.min(0.5, targetRotX + dy * 0.008));
        prevX = e.clientX;
        prevY = e.clientY;
      } else {
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        targetRotX = 0.08 + ny * 0.24;
        targetRotY = nx * 0.42;
      }
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    container.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 480;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    // Animation Loop
    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (!isDragging) {
        sculptureGroup.rotation.y +=
          (targetRotY + t * 0.14 - sculptureGroup.rotation.y) * 0.05;
      } else {
        sculptureGroup.rotation.y +=
          (targetRotY - sculptureGroup.rotation.y) * 0.1;
      }
      sculptureGroup.rotation.x +=
        (targetRotX - sculptureGroup.rotation.x) * 0.06;

      // Subtle breathing levitation on carved S & gentle breeze sway on wood leaves
      sGroup.position.y = 0.16 + Math.sin(t * 1.4) * 0.035;
      foliageGroup.rotation.z = Math.sin(t * 1.1) * 0.016;
      foliageGroup.rotation.x = Math.cos(t * 0.9) * 0.012;

      // Smooth 3D rolling motion of the 3 antique-gold circle rings
      goldRing1.rotation.z = t * 0.45;
      goldRing1.rotation.x = Math.PI / 3.2 + Math.sin(t * 0.4) * 0.15;

      goldRing2.rotation.y = -t * 0.36;
      goldRing2.rotation.z = Math.PI / 6 + t * 0.28;

      goldRing3.rotation.x = Math.PI / 2.2 + t * 0.32;
      goldRing3.rotation.y = 0.7 - t * 0.24;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      container.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", handleResize);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative w-full h-[400px] sm:h-[480px] lg:h-[540px] flex items-center justify-center cursor-grab active:cursor-grabbing select-none">
      <div
        aria-hidden="true"
        className="absolute w-80 h-80 sm:w-[460px] sm:h-[460px] rounded-full bg-gold/30 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute translate-x-10 -translate-y-6 w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-ivory/20 blur-2xl pointer-events-none"
      />
      <div ref={containerRef} className="w-full h-full relative z-10" />
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
        <span className="px-3.5 py-1.5 rounded-full bg-charcoal/75 backdrop-blur-md border border-gold/30 text-[10px] uppercase tracking-[0.22em] text-ivory/80 whitespace-nowrap">
          SEMVORA 3D · Drag to Rotate
        </span>
      </div>
    </div>
  );
}
