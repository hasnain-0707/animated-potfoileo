"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

/* Real-time 3D object: dark metallic knot + wireframe shell + orange ember
   particles. Rotates continuously; scroll progress (set by GSAP on
   window.__heroScroll) spins it further and moves the camera in. */
export default function ThreeObject() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // Solid dark core
    const core = new THREE.Mesh(
      new THREE.TorusKnotGeometry(1.15, 0.42, 220, 36),
      new THREE.MeshStandardMaterial({ color: 0x171717, metalness: 0.85, roughness: 0.32 })
    );
    group.add(core);

    // Wireframe shell around it
    const shell = new THREE.Mesh(
      new THREE.IcosahedronGeometry(2.05, 1),
      new THREE.MeshBasicMaterial({ color: 0x8a8a88, wireframe: true, transparent: true, opacity: 0.16 })
    );
    group.add(shell);

    // Orbit rings
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.14 });
    [2.45, 2.8].forEach((r, i) => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.006, 8, 220), ringMat);
      ring.rotation.set(Math.PI / 2.4 + i * 0.35, i * 0.6, 0);
      group.add(ring);
    });

    // Orange ember particles
    const count = 260;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 2 + Math.random() * 2.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.cos(phi) * 0.75;
      pos[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const particles = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({ color: 0xff6a00, size: 0.035, transparent: true, opacity: 0.85 })
    );
    scene.add(particles);

    // Lights: soft white key + orange ember glow
    scene.add(new THREE.AmbientLight(0xffffff, 0.55));
    const key = new THREE.DirectionalLight(0xffffff, 2.4);
    key.position.set(4, 5, 6);
    scene.add(key);
    const ember = new THREE.PointLight(0xff6a00, 26, 12);
    ember.position.set(1.6, 1.2, 2.2);
    scene.add(ember);
    const rim = new THREE.PointLight(0xbfc7ff, 9, 14);
    rim.position.set(-5, -2, 3);
    scene.add(rim);

    const resize = () => {
      const w = mount.clientWidth || 1;
      const h = mount.clientHeight || 1;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    let mx = 0, my = 0;
    const onMouse = (e) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMouse);

    let raf;
    const clock = new THREE.Clock();
    const tick = () => {
      const t = clock.getElapsedTime();
      const scroll = window.__heroScroll || 0; // 0..1 from GSAP pin
      if (!reduced) {
        core.rotation.y = t * 0.22 + scroll * Math.PI * 2.2 + mx * 0.25;
        core.rotation.x = Math.sin(t * 0.3) * 0.28 + scroll * 1.4 + my * 0.18;
        shell.rotation.y = -t * 0.07 - scroll * Math.PI;
        shell.rotation.z = t * 0.04;
        particles.rotation.y = t * 0.045 + scroll * 1.6;
        group.position.y = Math.sin(t * 0.8) * 0.09;
        ember.intensity = 22 + Math.sin(t * 2.4) * 7 + scroll * 30;
      }
      camera.position.z = 7.2 - scroll * 1.7;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("mousemove", onMouse);
      renderer.dispose();
      mount.removeChild(renderer.domElement);
      scene.traverse((o) => {
        o.geometry?.dispose?.();
        if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
      });
    };
  }, []);

  return <div ref={mountRef} className="three-mount" aria-hidden="true" />;
}
