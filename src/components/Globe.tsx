import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

// Visakhapatnam, India
const LAT = 17.6868, LON = 83.2185, R = 1.5;
const MAPS_URL = "https://maps.app.goo.gl/A2FBqt9rDBGdgMPE9";
// True when the browser can create a WebGL context (some privacy modes and old devices cannot).
function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

// Converts latitude/longitude into a 3D point on the globe.
const toVec = (lat: number, lon: number, r: number) => {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
};

// A slowly swaying wireframe globe. Clicking the pin opens Visakhapatnam in Google Maps.
export default function Globe() {
  const box = useRef<HTMLDivElement>(null);
  const [supported] = useState(hasWebGL);

  useEffect(() => {
    if (!supported) return;
    const el = box.current!;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 4.2;
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.appendChild(renderer.domElement);

    const globe = new THREE.Group();
    scene.add(globe);
    globe.add(
      new THREE.Mesh(
        new THREE.SphereGeometry(R, 32, 24),
        new THREE.MeshBasicMaterial({ color: 0x22d3ee, wireframe: true, transparent: true, opacity: 0.28 })
      )
    );
    const pin = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 16), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    pin.position.copy(toVec(LAT, LON, R));
    globe.add(pin);

    // Turn the globe so the pin faces the camera, then sway gently around that.
    const base = Math.atan2(pin.position.z, pin.position.x) - Math.PI / 2;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Click detection: does a ray from the mouse through the screen hit the pin?
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    const overPin = (e: { clientX: number; clientY: number }) => {
      const r = renderer.domElement.getBoundingClientRect();
      mouse.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      raycaster.setFromCamera(mouse, camera);
      return raycaster.intersectObject(pin).length > 0;
    };
    const onMove = (e: PointerEvent) => {
      renderer.domElement.style.cursor = overPin(e) ? "pointer" : "default";
    };
    const onClick = (e: MouseEvent) => {
      if (overPin(e)) window.open(MAPS_URL, "_blank", "noopener,noreferrer");
    };
    renderer.domElement.addEventListener("pointermove", onMove);
    renderer.domElement.addEventListener("click", onClick);

    const resize = () => {
      const s = el.clientWidth;
      renderer.setSize(s, s);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();

    const t0 = performance.now();
    let raf = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      const t = (performance.now() - t0) / 1000;
      globe.rotation.y = base + (calm ? 0 : Math.sin(t * 0.5) * 0.7);
      pin.scale.setScalar(1 + (calm ? 0 : 0.3 * Math.sin(t * 3)));
      renderer.render(scene, camera);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      renderer.dispose();
      el.removeChild(renderer.domElement);
    };
  }, [supported]);

  if (!supported)
    return (
      <a className="btn btn-outline" href={MAPS_URL} target="_blank" rel="noopener noreferrer">
        Open Visakhapatnam in Google Maps
      </a>
    );

  return <div ref={box} className="globe" role="img" aria-label="Globe with a pin on Visakhapatnam, India. Click the pin to open Google Maps." />;
}