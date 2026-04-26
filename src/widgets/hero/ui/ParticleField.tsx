import { useRef, useEffect } from 'react';
import * as THREE from 'three';

const PARTICLE_COUNT = 1600;
const SPREAD = 28;

export function ParticleField() {
  const mountRef = useRef<HTMLDivElement>(null);
  const mouse    = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // Global cursor → normalized [-1, 1] from viewport center
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth)  * 2 - 1;
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const scene    = new THREE.Scene();
    const camera   = new THREE.PerspectiveCamera(60, mount.clientWidth / mount.clientHeight, 0.1, 100);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });

    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);
    camera.position.z = 18;

    const positions  = new Float32Array(PARTICLE_COUNT * 3);
    const velocities = new Float32Array(PARTICLE_COUNT * 3);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      positions[i3]     = (Math.random() - 0.5) * SPREAD;
      positions[i3 + 1] = (Math.random() - 0.5) * SPREAD;
      positions[i3 + 2] = (Math.random() - 0.5) * 12;
      velocities[i3]     = (Math.random() - 0.5) * 0.004;
      velocities[i3 + 1] = (Math.random() - 0.5) * 0.004;
    }

    const geometry  = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const geometry2 = geometry.clone();

    const mat1 = new THREE.PointsMaterial({
      color: 0x00d0f5, size: 0.06, transparent: true, opacity: 0.55,
      sizeAttenuation: true, blending: THREE.AdditiveBlending, depthWrite: false,
    });
    const mat2 = new THREE.PointsMaterial({
      color: 0x7c3aed, size: 0.04, transparent: true, opacity: 0.3,
      sizeAttenuation: true, blending: THREE.AdditiveBlending, depthWrite: false,
    });

    const p1 = new THREE.Points(geometry,  mat1);
    const p2 = new THREE.Points(geometry2, mat2);
    scene.add(p1, p2);

    // Cursor → world-space (z=0 plane) via raycaster
    const raycaster   = new THREE.Raycaster();
    const ndc         = new THREE.Vector2();
    const cursorWorld = new THREE.Vector3();
    const zPlane      = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);

    const REPEL_RADIUS    = 3.2;
    const REPEL_RADIUS_SQ = REPEL_RADIUS * REPEL_RADIUS;
    const REPEL_STRENGTH  = 0.08;

    let frameId: number;
    let time = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      time += 0.0008;

      // Project cursor (NDC) onto z=0 plane in world space
      ndc.set(mouse.current.x, -mouse.current.y);
      raycaster.setFromCamera(ndc, camera);
      raycaster.ray.intersectPlane(zPlane, cursorWorld);
      const cx = cursorWorld.x;
      const cy = cursorWorld.y;

      const pos1 = geometry.attributes.position.array  as Float32Array;
      const pos2 = geometry2.attributes.position.array as Float32Array;

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const i3 = i * 3;

        // Cursor repulsion (falloff inside radius)
        const dx = pos1[i3]     - cx;
        const dy = pos1[i3 + 1] - cy;
        const dSq = dx * dx + dy * dy;
        if (dSq < REPEL_RADIUS_SQ && dSq > 0.0001) {
          const d  = Math.sqrt(dSq);
          const f  = (1 - d / REPEL_RADIUS) * REPEL_STRENGTH;
          pos1[i3]     += (dx / d) * f;
          pos1[i3 + 1] += (dy / d) * f;
        }

        pos1[i3]     += velocities[i3];
        pos1[i3 + 1] += velocities[i3 + 1];
        pos2[i3]      = pos1[i3]     + Math.sin(time + i * 0.5) * 0.4;
        pos2[i3 + 1]  = pos1[i3 + 1] + Math.cos(time + i * 0.5) * 0.4;

        if (pos1[i3]     >  SPREAD / 2) pos1[i3]     = -SPREAD / 2;
        if (pos1[i3]     < -SPREAD / 2) pos1[i3]     =  SPREAD / 2;
        if (pos1[i3 + 1] >  SPREAD / 2) pos1[i3 + 1] = -SPREAD / 2;
        if (pos1[i3 + 1] < -SPREAD / 2) pos1[i3 + 1] =  SPREAD / 2;
      }

      geometry.attributes.position.needsUpdate  = true;
      geometry2.attributes.position.needsUpdate = true;

      camera.position.x += (mouse.current.x * 0.5 - camera.position.x) * 0.035;
      camera.position.y += (-mouse.current.y * 0.5 - camera.position.y) * 0.035;
      camera.lookAt(scene.position);

      p1.rotation.z += 0.00015;
      p2.rotation.z -= 0.0001;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!mount) return;
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      renderer.dispose();
      geometry.dispose();
      geometry2.dispose();
      mat1.dispose();
      mat2.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }}
    />
  );
}
