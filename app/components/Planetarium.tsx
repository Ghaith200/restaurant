"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const worlds = [
  { radius: 3.7, angle: Math.PI * 1.12, size: 0.92, base: "#315879", accent: "#79baff", type: 0 },
  { radius: 2.35, angle: Math.PI * 0.5, size: 0.78, base: "#77766e", accent: "#cfc7ab", type: 1 },
  { radius: 5.65, angle: Math.PI * 0.12, size: 1.02, base: "#51485f", accent: "#ad91ff", type: 2 },
] as const;

const vertexShader = `
  varying vec2 vUv;
  varying vec3 vNormal;
  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform sampler2D uSurface;
  uniform vec3 uLight;
  uniform vec3 uRim;
  uniform float uSelected;
  varying vec2 vUv;
  varying vec3 vNormal;
  void main() {
    vec3 n = normalize(vNormal);
    vec3 albedo = texture2D(uSurface, vUv).rgb;
    float diffuse = max(dot(n, normalize(uLight)), 0.0);
    float rim = pow(1.0 - max(n.z, 0.0), 2.6);
    float shade = 0.24 + diffuse * 0.9;
    vec3 color = albedo * shade + uRim * rim * (0.25 + uSelected * 0.7);
    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

function createSurfaceTexture(base: string, accent: string, type: number) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Could not create the planetary surface texture.");

  context.fillStyle = base;
  context.fillRect(0, 0, canvas.width, canvas.height);
  const gradient = context.createRadialGradient(170, 80, 8, 250, 128, 300);
  gradient.addColorStop(0, accent);
  gradient.addColorStop(0.35, base);
  gradient.addColorStop(1, "#08090c");
  context.globalAlpha = 0.52;
  context.fillStyle = gradient;
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.globalAlpha = 1;

  if (type === 0) {
    context.strokeStyle = `${accent}88`;
    context.lineWidth = 2;
    for (let x = 16; x < canvas.width; x += 42) {
      for (let y = 16; y < canvas.height; y += 38) {
        context.beginPath();
        context.arc(x, y, 2.5, 0, Math.PI * 2);
        context.moveTo(x, y);
        context.lineTo(x + 16, y + 9);
        context.lineTo(x + 16, y + 26);
        context.stroke();
      }
    }
  } else if (type === 1) {
    context.strokeStyle = `${accent}66`;
    context.lineWidth = 1;
    for (let y = 18; y < canvas.height; y += 30) {
      context.beginPath();
      context.moveTo(0, y);
      context.lineTo(canvas.width, y + Math.sin(y) * 10);
      context.stroke();
    }
    for (let x = 28; x < canvas.width; x += 68) {
      context.fillStyle = `${accent}66`;
      context.fillRect(x, 30 + (x % 60), 10, 10);
    }
  } else {
    context.strokeStyle = `${accent}66`;
    context.lineWidth = 3;
    for (let x = -80; x < canvas.width + 80; x += 64) {
      context.beginPath();
      context.moveTo(x, 0);
      context.lineTo(x + 96, canvas.height);
      context.stroke();
    }
    context.fillStyle = `${accent}88`;
    for (let i = 0; i < 38; i++) {
      const x = (i * 137) % canvas.width;
      const y = (i * 71) % canvas.height;
      context.fillRect(x, y, 3, 3);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  return texture;
}

type PlanetariumProps = {
  activeIndex: number;
  onSelect: (index: number) => void;
};

export default function Planetarium({ activeIndex, onSelect }: PlanetariumProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const selectRef = useRef(onSelect);
  const activeRef = useRef(activeIndex);

  useEffect(() => {
    selectRef.current = onSelect;
    activeRef.current = activeIndex;
  }, [activeIndex, onSelect]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      mount.classList.add("planetarium--fallback");
      return;
    }

    const compact = window.matchMedia("(max-width: 760px)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 0.55, compact ? 17 : 15.5);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, compact ? 1.25 : 1.75));
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.setAttribute("aria-hidden", "true");
    mount.appendChild(renderer.domElement);

    const solarSystem = new THREE.Group();
    scene.add(solarSystem);

    const starGeometry = new THREE.BufferGeometry();
    const starPositions = new Float32Array(900 * 3);
    for (let i = 0; i < starPositions.length; i += 3) {
      starPositions[i] = (Math.random() - 0.5) * 24;
      starPositions[i + 1] = (Math.random() - 0.5) * 12;
      starPositions[i + 2] = -3 - Math.random() * 8;
    }
    starGeometry.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    const starMaterial = new THREE.PointsMaterial({ color: 0xc6cad4, size: 0.025, transparent: true, opacity: 0.74 });
    const stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);

    const core = new THREE.Group();
    const coreMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 24, 24),
      new THREE.MeshBasicMaterial({ color: 0xf2f1ed }),
    );
    const coreGlow = new THREE.Mesh(
      new THREE.SphereGeometry(0.3, 24, 24),
      new THREE.MeshBasicMaterial({ color: 0x648bff, transparent: true, opacity: 0.14, side: THREE.BackSide }),
    );
    core.add(coreMesh, coreGlow);
    solarSystem.add(core);

    const rings: THREE.LineLoop[] = [];
    const planets: THREE.Mesh[] = [];
    const planetMaterials: THREE.ShaderMaterial[] = [];
    const surfaceTextures: THREE.CanvasTexture[] = [];

    worlds.forEach((world, index) => {
      const ringPoints: THREE.Vector3[] = [];
      for (let step = 0; step < 240; step++) {
        const angle = (step / 240) * Math.PI * 2;
        ringPoints.push(new THREE.Vector3(Math.cos(angle) * world.radius, Math.sin(angle) * world.radius * 0.48, -0.5));
      }
      const ringGeometry = new THREE.BufferGeometry().setFromPoints(ringPoints);
      const ringMaterial = new THREE.LineBasicMaterial({
        color: index === activeRef.current ? 0x8e9dbd : 0x555963,
        transparent: true,
        opacity: index === activeRef.current ? 0.4 : 0.18,
      });
      const ring = new THREE.LineLoop(ringGeometry, ringMaterial);
      solarSystem.add(ring);
      rings.push(ring);

      const texture = createSurfaceTexture(world.base, world.accent, world.type);
      surfaceTextures.push(texture);
      const material = new THREE.ShaderMaterial({
        uniforms: {
          uSurface: { value: texture },
          uLight: { value: new THREE.Vector3(-0.55, 0.65, 1) },
          uRim: { value: new THREE.Color(world.accent) },
          uSelected: { value: index === activeRef.current ? 1 : 0 },
        },
        vertexShader,
        fragmentShader,
      });
      planetMaterials.push(material);
      const planet = new THREE.Mesh(new THREE.SphereGeometry(world.size, 56, 48), material);
      planet.userData.teamIndex = index;
      planet.position.set(
        Math.cos(world.angle) * world.radius,
        Math.sin(world.angle) * world.radius * 0.48,
        0,
      );
      solarSystem.add(planet);
      planets.push(planet);

      const atmosphere = new THREE.Mesh(
        new THREE.SphereGeometry(world.size * 1.12, 32, 32),
        new THREE.MeshBasicMaterial({
          color: world.accent,
          transparent: true,
          opacity: index === activeRef.current ? 0.11 : 0.04,
          side: THREE.BackSide,
          depthWrite: false,
        }),
      );
      atmosphere.userData.teamIndex = index;
      planet.add(atmosphere);
    });

    const ambient = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambient);
    const keyLight = new THREE.PointLight(0xffffff, 45, 28);
    keyLight.position.set(-5, 7, 9);
    scene.add(keyLight);

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const onPointerMove = (event: PointerEvent) => {
      const bounds = renderer.domElement.getBoundingClientRect();
      pointer.set(((event.clientX - bounds.left) / bounds.width) * 2 - 1, -((event.clientY - bounds.top) / bounds.height) * 2 + 1);
      raycaster.setFromCamera(pointer, camera);
      renderer.domElement.style.cursor = raycaster.intersectObjects(planets).length ? "pointer" : "grab";
    };
    const onClick = (event: MouseEvent) => {
      const bounds = renderer.domElement.getBoundingClientRect();
      pointer.set(((event.clientX - bounds.left) / bounds.width) * 2 - 1, -((event.clientY - bounds.top) / bounds.height) * 2 + 1);
      raycaster.setFromCamera(pointer, camera);
      const selected = raycaster.intersectObjects(planets)[0]?.object.userData.teamIndex;
      if (typeof selected === "number") selectRef.current(selected);
    };
    renderer.domElement.addEventListener("pointermove", onPointerMove);
    renderer.domElement.addEventListener("click", onClick);

    let width = 0;
    let height = 0;
    const resizeObserver = new ResizeObserver(() => {
      width = mount.clientWidth;
      height = mount.clientHeight;
      if (height === 0 || width === 0) return;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.position.z = Math.max(14.5, 15 / (2 * Math.tan((36 * Math.PI) / 360) * camera.aspect));
      camera.updateProjectionMatrix();
    });
    resizeObserver.observe(mount);

    let frame = 0;
    let previousTime = 0;
    const animate = (time: number) => {
      frame = requestAnimationFrame(animate);
      if (document.hidden || !width || !height) return;
      const delta = Math.min((time - previousTime) / 1000, 0.05);
      previousTime = time;
      const selectedIndex = activeRef.current;

      if (!reduceMotion) {
        solarSystem.rotation.y += delta * 0.018;
        stars.rotation.z += delta * 0.0015;
        planets.forEach((planet, index) => {
          planet.rotation.y += delta * (index === selectedIndex ? 0.18 : 0.1);
          const scale = index === selectedIndex ? 1.08 : 1;
          planet.scale.lerp(new THREE.Vector3(scale, scale, scale), 0.04);
        });
        core.rotation.y += delta * 0.12;
      }

      rings.forEach((ring, index) => {
        const material = ring.material as THREE.LineBasicMaterial;
        material.color.set(index === selectedIndex ? 0xb9c9f2 : 0x555963);
        material.opacity = index === selectedIndex ? 0.4 : 0.18;
        const surface = planetMaterials[index];
        surface.uniforms.uSelected.value += ((index === selectedIndex ? 1 : 0) - surface.uniforms.uSelected.value) * 0.08;
        const atmosphere = planets[index].children[0] as THREE.Mesh;
        (atmosphere.material as THREE.MeshBasicMaterial).opacity += ((index === selectedIndex ? 0.13 : 0.035) - (atmosphere.material as THREE.MeshBasicMaterial).opacity) * 0.08;
      });
      renderer.render(scene, camera);
    };
    frame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("click", onClick);
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.LineLoop || object instanceof THREE.Points) {
          object.geometry.dispose();
          const material = object.material;
          if (Array.isArray(material)) material.forEach((item) => item.dispose());
          else material.dispose();
        }
      });
      surfaceTextures.forEach((texture) => texture.dispose());
      renderer.dispose();
      if (renderer.domElement.parentElement === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="planetarium" aria-hidden="true" />;
}
