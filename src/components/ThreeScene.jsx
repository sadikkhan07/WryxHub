import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export default function ThreeScene() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0, 7.4);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    mount.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const environment = new RoomEnvironment();
    scene.environment = pmrem.fromScene(environment, 0.04).texture;

    const world = new THREE.Group();
    scene.add(world);

    const knot = new THREE.Mesh(
      new THREE.TorusKnotGeometry(1.48, 0.47, 256, 64, 2, 3),
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#aaa5ff'),
        metalness: 0.36,
        roughness: 0.15,
        clearcoat: 1,
        clearcoatRoughness: 0.1,
        iridescence: 1,
        iridescenceIOR: 1.6,
        iridescenceThicknessMin: 120,
        iridescenceThicknessMax: 520,
        envMapIntensity: 1.5,
      }),
    );
    knot.rotation.set(0.45, -0.4, -0.25);
    world.add(knot);

    const cage = new THREE.Mesh(
      new THREE.IcosahedronGeometry(2.35, 1),
      new THREE.MeshBasicMaterial({
        color: '#6f5bb3',
        wireframe: true,
        transparent: true,
        opacity: 0.09,
      }),
    );
    world.add(cage);

    const orbit = new THREE.Group();
    orbit.rotation.x = 0.8;
    orbit.rotation.y = 0.2;
    world.add(orbit);

    const orbitRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.58, 0.012, 8, 180),
      new THREE.MeshBasicMaterial({ color: '#6f5c9e', transparent: true, opacity: 0.34 }),
    );
    orbit.add(orbitRing);

    const satelliteColors = ['#f4a5d6', '#f1e8dd', '#7662d9'];
    const satellites = [];
    satelliteColors.forEach((color, i) => {
      const moon = new THREE.Mesh(
        new THREE.SphereGeometry(i === 1 ? 0.19 : 0.26, 40, 40),
        new THREE.MeshPhysicalMaterial({
          color,
          metalness: 0.2,
          roughness: 0.18,
          clearcoat: 1,
          envMapIntensity: 1.3,
        }),
      );
      const angle = (i / satelliteColors.length) * Math.PI * 2;
      moon.position.set(Math.cos(angle) * 2.58, Math.sin(angle) * 2.58, 0);
      orbit.add(moon);
      satellites.push(moon);
    });

    const particleCount = 130;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      const radius = 2.9 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const particlesGeometry = new THREE.BufferGeometry();
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(
      particlesGeometry,
      new THREE.PointsMaterial({
        color: '#6d5a9c',
        size: 0.022,
        transparent: true,
        opacity: 0.5,
        sizeAttenuation: true,
      }),
    );
    scene.add(particles);

    scene.add(new THREE.AmbientLight('#fff5ec', 1.5));
    const key = new THREE.DirectionalLight('#ffffff', 4);
    key.position.set(4, 5, 6);
    scene.add(key);
    const pink = new THREE.PointLight('#f39bd7', 35, 16);
    pink.position.set(-4, -2, 3);
    scene.add(pink);
    const violet = new THREE.PointLight('#8d7cff', 30, 16);
    violet.position.set(3, 1, 2);
    scene.add(violet);

    const pointer = { x: 0, y: 0 };
    const onPointerMove = (event) => {
      const rect = mount.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    const onPointerLeave = () => {
      pointer.x = 0;
      pointer.y = 0;
    };
    mount.addEventListener('pointermove', onPointerMove);
    mount.addEventListener('pointerleave', onPointerLeave);

    const resize = () => {
      const { width, height } = mount.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);
    resize();

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const startTime = performance.now();
    let frameId;
    const render = () => {
      const t = (performance.now() - startTime) / 1000;
      if (!reduceMotion) {
        knot.rotation.x = 0.45 + t * 0.11;
        knot.rotation.y = -0.4 + t * 0.17;
        cage.rotation.x = -t * 0.035;
        cage.rotation.y = t * 0.05;
        orbit.rotation.z = t * 0.1;
        particles.rotation.y = -t * 0.018;
        world.position.y = Math.sin(t * 0.7) * 0.09;
        satellites.forEach((moon, i) => {
          moon.scale.setScalar(1 + Math.sin(t * 1.2 + i) * 0.06);
        });
      }
      world.rotation.y += (pointer.x * 0.16 - world.rotation.y) * 0.035;
      world.rotation.x += (-pointer.y * 0.11 - world.rotation.x) * 0.035;
      renderer.render(scene, camera);
      frameId = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      mount.removeEventListener('pointermove', onPointerMove);
      mount.removeEventListener('pointerleave', onPointerLeave);
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      particlesGeometry.dispose();
      environment.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div className="three-scene" ref={mountRef} aria-label="Interactive iridescent 3D sculpture" role="img" />;
}