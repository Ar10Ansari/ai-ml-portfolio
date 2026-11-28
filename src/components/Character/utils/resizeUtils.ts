import * as THREE from "three";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setCharTimeline, setAllTimeline } from "../../utils/GsapScroll";

export interface HeroCameraConfig {
  y: number;
  z: number;
  zoom: number;
}

/**
 * Returns viewport-appropriate camera framing for the hero 3D character so it stays
 * centered without spanning across side headlines, social icons, or the Resume CTA.
 */
export function getHeroCameraConfig(width: number): HeroCameraConfig {
  if (width >= 1440) {
    return { y: 13.2, z: 34.5, zoom: 1.0 };
  }
  if (width >= 1200) {
    return { y: 13.35, z: 38.5, zoom: 1.0 };
  }
  if (width >= 1025) {
    return { y: 13.35, z: 42.0, zoom: 1.0 };
  }
  if (width >= 768) {
    return { y: 12.3, z: 42.0, zoom: 1.0 };
  }
  return { y: 12.2, z: 45.0, zoom: 1.0 };
}

/** Applies responsive hero camera position, aspect ratio, and zoom. */
export function applyHeroCamera(
  camera: THREE.PerspectiveCamera,
  width: number,
  height: number
) {
  const safeHeight = Math.max(height, 1);
  const { y, z, zoom } = getHeroCameraConfig(width);
  camera.aspect = width / safeHeight;
  camera.position.set(0, y, z);
  camera.zoom = zoom;
  camera.updateProjectionMatrix();
}

export default function handleResize(
  renderer: THREE.WebGLRenderer,
  camera: THREE.PerspectiveCamera,
  canvasDiv: React.RefObject<HTMLDivElement>,
  character: THREE.Object3D
) {
  if (!canvasDiv.current) return;
  const canvas3d = canvasDiv.current.getBoundingClientRect();
  const width = canvas3d.width || window.innerWidth;
  const height = canvas3d.height || window.innerHeight;
  renderer.setSize(width, height);
  applyHeroCamera(camera, width, height);
  const workTrigger = ScrollTrigger.getById("work");
  ScrollTrigger.getAll().forEach((trigger) => {
    if (trigger != workTrigger) {
      trigger.kill();
    }
  });
  setCharTimeline(character, camera);
  setAllTimeline();
}
