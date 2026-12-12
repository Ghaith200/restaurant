"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import logo from "../assets/images/logo.jpg";

const worlds = [
  { radius: 1.65, angle: 2.72, size: 0.37, color: "#315879", accent: "#79baff", type: 0, speed: 0.12 },
  { radius: 2.45, angle: 0.22, size: 0.43, color: "#77766e", accent: "#cfc7ab", type: 1, speed: -0.075 },
  { radius: 3.2, angle: 4.74, size: 0.39, color: "#51485f", accent: "#ad91ff", type: 2, speed: 0.052 },
] as const;

function createWorldTexture(base: string, accent: string, type: number) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Could not create the hero planet texture.");

  context.fillStyle = base;
  context.fillRect(0, 0, canvas.width, canvas.height);
  const gradient = context.createRadialGradient(68, 34, 3, 126, 64, 170);
  gradient.addColorStop(0, accent);
  gradient.addColorStop(0.35, base);
  gradient.addColorStop(1, "#08090c");
  context.fillStyle = gradient;
  context.fillRect(0, 0, canvas.width, canvas.height);

  if (type === 0) {
    context.strokeStyle = `${accent}aa`;
    context.lineWidth = 1.4;
    for (let x = 8; x < canvas.width; x += 24) {
      for (let y = 8; y < canvas.height; y += 22) {
        context.beginPath();
        context.arc(x, y, 1.5, 0, Math.PI * 2);
        context.moveTo(x, y);
        context.lineTo(x + 9, y + 6);
        context.lineTo(x + 9, y + 14);
        context.stroke();
      }
    }
  } else if (type === 1) {
    context.strokeStyle = `${accent}88`;
    context.lineWidth = 2;
    for (let y = 12; y < canvas.height; y += 16) {
      context.beginPath();
      context.moveTo(0, y);
      context.lineTo(canvas.width, y + Math.sin(y) * 5);
      context.stroke();
    }
  } else {
    context.strokeStyle = `${accent}88`;
    context.lineWidth = 2;
    for (let x = -30; x < canvas.width + 30; x += 30) {
      context.beginPath();
      context.moveTo(x, 0);
      context.lineTo(x + 48, canvas.height);
      context.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createEmblemTexture(image: HTMLImageElement) {
  const canvas = document.createElement("canvas");
  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) throw new Error("Could not prepare the MADAR emblem texture.");

  context.drawImage(image, 0, 0);
  const pixels = context.getImageData(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < pixels.data.length; i += 4) {
    const luminance = pixels.data[i] * 0.2126 + pixels.data[i + 1] * 0.7152 + pixels.data[i + 2] * 0.0722;
    pixels.data[i] = 255;
    pixels.data[i + 1] = 255;
    pixels.data[i + 2] = 255;
    pixels.data[i + 3] = Math.round(255 * THREE.MathUtils.smoothstep(luminance, 58, 190));
  }
  context.putImageData(pixels, 0, 0);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export default function HomeHeroVisualization() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      mount.classList.add("webgl-fallback");
      return;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(max-width: 760px)").matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.25 : 1.75));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.set(0, 0, mobile ? 16 : 18.5);

    const starCount = mobile ? 700 : 2100;
    const positions = new Float32Array(starCount * 3);
    const colors = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const radius = 8 + Math.random() * 26;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi) - 8;
      const brightness = 0.6 + Math.random() * 0.4;
      colors[i * 3] = brightness;
      colors[i * 3 + 1] = brightness;
      colors[i * 3 + 2] = brightness;
    }
    const starGeometry = new THREE.BufferGeometry();
    starGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    starGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const stars = new THREE.Points(
      starGeometry,
      new THREE.PointsMaterial({ size: mobile ? 0.018 : 0.024, vertexColors: true, transparent: true, opacity: 0.8 }),
    );
    scene.add(stars);

    const universe = new THREE.Group();
    universe.position.set(mobile ? 0 : 5.35, mobile ? 2.8 : 0.1, 0);
    universe.scale.setScalar(mobile ? 0.68 : 1.08);
    scene.add(universe);

    const centerGlow = new THREE.Mesh(
      new THREE.SphereGeometry(0.46, 32, 32),
      new THREE.MeshBasicMaterial({ color: 0x648bff, transparent: true, opacity: 0.09, side: THREE.BackSide }),
    );
    const centerCore = new THREE.Mesh(
      new THREE.SphereGeometry(0.16, 24, 24),
      new THREE.MeshBasicMaterial({ color: 0xf2f1ed }),
    );
    universe.add(centerGlow, centerCore);

    const logoImage = new Image();
    let emblemTexture: THREE.CanvasTexture | undefined;
    let imageDisposed = false;
    logoImage.onload = () => {
      if (imageDisposed) return;
      emblemTexture = createEmblemTexture(logoImage);
      const emblemMaterial = new THREE.MeshBasicMaterial({
        map: emblemTexture,
        transparent: true,
        opacity: 0.98,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const emblem = new THREE.Mesh(new THREE.PlaneGeometry(1.34, 1.34), emblemMaterial);
      emblem.position.z = 0.5;
      universe.add(emblem);
    };
    logoImage.src = logo.src;

    const orbitRings: THREE.LineLoop[] = [];
    const planets: THREE.Mesh[] = [];
    const textures: THREE.CanvasTexture[] = [];
    worlds.forEach((world, index) => {
      const points: THREE.Vector3[] = [];
      for (let step = 0; step < 240; step++) {
        const angle = (step / 240) * Math.PI * 2;
        points.push(new THREE.Vector3(Math.cos(angle) * world.radius, Math.sin(angle) * world.radius, 0));
      }
      const orbit = new THREE.LineLoop(
        new THREE.BufferGeometry().setFromPoints(points),
        new THREE.LineBasicMaterial({
          color: index === 1 ? 0x9ca5b8 : 0x737986,
          transparent: true,
          opacity: index === 2 ? 0.19 : 0.27,
        }),
      );
      universe.add(orbit);
      orbitRings.push(orbit);

      const texture = createWorldTexture(world.color, world.accent, world.type);
      textures.push(texture);
      const material = new THREE.MeshStandardMaterial({
        map: texture,
        roughness: 0.78,
        metalness: 0.16,
        emissive: new THREE.Color(world.accent),
        emissiveIntensity: 0.055,
      });
      const planet = new THREE.Mesh(new THREE.SphereGeometry(world.size, 40, 32), material);
      planet.userData.orbit = world;
      planet.userData.phase = world.angle;
      planet.position.set(Math.cos(world.angle) * world.radius, Math.sin(world.angle) * world.radius, 0.12 + index * 0.03);
      universe.add(planet);
      planets.push(planet);

      const atmosphere = new THREE.Mesh(
        new THREE.SphereGeometry(world.size * 1.13, 28, 24),
        new THREE.MeshBasicMaterial({
          color: world.accent,
          transparent: true,
          opacity: 0.08,
          side: THREE.BackSide,
          depthWrite: false,
        }),
      );
      planet.add(atmosphere);
    });

    const accentRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.77, 0.006, 6, 120),
      new THREE.MeshBasicMaterial({ color: 0xa8a9ae, transparent: true, opacity: 0.34 }),
    );
    accentRing.position.z = 0.2;
    universe.add(accentRing);

    scene.add(new THREE.AmbientLight(0xffffff, 0.38));
    const keyLight = new THREE.PointLight(0xf2f1ed, 36, 20);
    keyLight.position.set(-4, 5, 8);
    scene.add(keyLight);
    const accentLight = new THREE.PointLight(0x648bff, 18, 14);
    accentLight.position.set(4, -2, 4);
    scene.add(accentLight);

    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (event: PointerEvent) => {
      pointerX = (event.clientX / window.innerWidth - 0.5) * 0.16;
      pointerY = (event.clientY / window.innerHeight - 0.5) * 0.11;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let frame = 0;
    let visible = true;
    const onVisibility = () => { visible = !document.hidden; };
    document.addEventListener("visibilitychange", onVisibility);

    const resize = () => {
      const width = mount.clientWidth;
      const height = mount.clientHeight;
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.25 : 1.75));
    };
    window.addEventListener("resize", resize);
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);

    let previousTime = 0;
    const animate = (time: number) => {
      frame = requestAnimationFrame(animate);
      if (!visible) return;
      const delta = Math.min((time - previousTime) / 1000, 0.05);
      previousTime = time;
      if (!reduceMotion) {
        planets.forEach((planet) => {
          const world = planet.userData.orbit as (typeof worlds)[number];
          planet.userData.phase += delta * world.speed;
          planet.position.x = Math.cos(planet.userData.phase) * world.radius;
          planet.position.y = Math.sin(planet.userData.phase) * world.radius;
          planet.rotation.y += delta * 0.14;
          planet.rotation.x += delta * 0.025;
        });
        stars.rotation.z += delta * 0.001;
        accentRing.rotation.z -= delta * 0.025;
        camera.position.x += (pointerX - camera.position.x) * 0.015;
        camera.position.y += (pointerY - camera.position.y) * 0.015;
      }
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };
    frame = requestAnimationFrame(animate);

    return () => {
      imageDisposed = true;
      logoImage.onload = null;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibility);
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.LineLoop || object instanceof THREE.Points) {
          object.geometry.dispose();
          const material = object.material;
          if (Array.isArray(material)) material.forEach((item) => item.dispose());
          else material.dispose();
        }
      });
      textures.forEach((texture) => texture.dispose());
      emblemTexture?.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="hero-canvas" aria-hidden="true" />;
}
