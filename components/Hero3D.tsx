"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

// Scène 3D : noyau lumineux, anneaux orbitaux, nuage de particules. Réagit à la souris et au scroll.
export default function Hero3D() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
    camera.position.z = 7;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.5, 1),
      new THREE.MeshStandardMaterial({ color: 0x8b5cff, emissive: 0x3a1fa8, metalness: 0.9, roughness: 0.2, flatShading: true })
    );
    group.add(core);

    const wire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.95, 2),
      new THREE.MeshBasicMaterial({ color: 0x22e6ff, wireframe: true, transparent: true, opacity: 0.35 })
    );
    group.add(wire);

    const rings: THREE.Mesh[] = [];
    [2.6, 3.2, 3.8].forEach((r, i) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(r, 0.012, 8, 160),
        new THREE.MeshBasicMaterial({ color: [0x22e6ff, 0xff2bd6, 0xb6ff3b][i] })
      );
      ring.rotation.x = Math.PI / 2 + i * 0.5;
      ring.rotation.y = i * 0.6;
      group.add(ring);
      rings.push(ring);
    });

    // Petits satellites sur les anneaux
    const sats: THREE.Mesh[] = [];
    for (let i = 0; i < 3; i++) {
      const s = new THREE.Mesh(
        new THREE.SphereGeometry(0.09, 16, 16),
        new THREE.MeshBasicMaterial({ color: [0x22e6ff, 0xff2bd6, 0xb6ff3b][i] })
      );
      rings[i].add(s);
      sats.push(s);
    }

    const N = 900;
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const r = 6 + Math.random() * 14;
      const t = Math.random() * Math.PI * 2;
      const p = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(p) * Math.cos(t);
      pos[i * 3 + 1] = r * Math.sin(p) * Math.sin(t);
      pos[i * 3 + 2] = r * Math.cos(p) - 4;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const stars = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.045, transparent: true, opacity: 0.8 }));
    scene.add(stars);

    scene.add(new THREE.AmbientLight(0xffffff, 0.5));
    const l1 = new THREE.PointLight(0x22e6ff, 90, 30);
    l1.position.set(5, 4, 5);
    const l2 = new THREE.PointLight(0xff2bd6, 90, 30);
    l2.position.set(-5, -3, 4);
    scene.add(l1, l2);

    const resize = () => {
      const w = mount.clientWidth, h = mount.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      // Sur mobile, on recule la caméra et on centre l'objet
      camera.position.z = w < 640 ? 10 : 7;
      group.position.x = w < 900 ? 0 : 2.2;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);

    let mx = 0, my = 0, scrollY = 0;
    const onMouse = (e: MouseEvent) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onScroll = () => { scrollY = window.scrollY; };
    window.addEventListener("mousemove", onMouse);
    window.addEventListener("scroll", onScroll, { passive: true });

    const clock = new THREE.Clock();
    let raf = 0;
    const tick = () => {
      const t = clock.getElapsedTime();
      if (!reduce) {
        core.rotation.x = t * 0.25;
        core.rotation.y = t * 0.35;
        wire.rotation.y = -t * 0.15;
        rings.forEach((r, i) => (r.rotation.z = t * (0.2 + i * 0.12)));
        sats.forEach((s, i) => {
          const a = t * (0.9 + i * 0.4) + i * 2;
          const R = [2.6, 3.2, 3.8][i];
          s.position.set(Math.cos(a) * R, Math.sin(a) * R, 0);
        });
        stars.rotation.y = t * 0.02;
        const pulse = 1 + Math.sin(t * 1.6) * 0.04;
        core.scale.setScalar(pulse);
      }
      group.rotation.y += (mx * 0.5 - group.rotation.y) * 0.05;
      group.rotation.x += (my * 0.3 - group.rotation.x) * 0.05;
      group.position.y = Math.sin(t) * 0.12 - scrollY * 0.0025;
      camera.position.x += (mx * 0.4 - camera.position.x) * 0.04;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("scroll", onScroll);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose?.();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
        else mat?.dispose?.();
      });
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0" aria-hidden />;
}
