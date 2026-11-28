import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import setCharacter from "./utils/character";
import setLighting from "./utils/lighting";
import { useLoading } from "../../context/LoadingProvider";
import handleResize, { applyHeroCamera } from "./utils/resizeUtils";
import {
  handleMouseMove,
  handleTouchEnd,
  handleHeadRotation,
  handleTouchMove,
} from "./utils/mouseUtils";
import setAnimations from "./utils/animationUtils";
import { setProgress } from "../Loading";

const Scene = () => {
  const canvasDiv = useRef<HTMLDivElement | null>(null);
  const hoverDivRef = useRef<HTMLDivElement>(null);
  const { setLoading } = useLoading();

  const [character, setChar] = useState<THREE.Object3D | null>(null);
  useEffect(() => {
    const containerEl = canvasDiv.current;
    if (!containerEl) return;

    let isDisposed = false;
    const rect = containerEl.getBoundingClientRect();
    const container = {
      width: rect.width || window.innerWidth,
      height: rect.height || window.innerHeight,
    };
    const scene = new THREE.Scene();

    const progress = setProgress((value) => setLoading(value));

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
      });
    } catch {
      progress.clear();
      return () => {
        isDisposed = true;
        progress.stop();
      };
    }

    renderer.setSize(container.width, container.height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1;
    containerEl.appendChild(renderer.domElement);

    const camera = new THREE.PerspectiveCamera(
      14.5,
      container.width / Math.max(container.height, 1),
      0.1,
      1000
    );
    applyHeroCamera(camera, container.width, container.height);

    let headBone: THREE.Object3D | null = null;
    let screenLight: THREE.Object3D | null = null;
    let mixer: THREE.AnimationMixer | undefined;
    let loadedCharacter: THREE.Object3D | null = null;
    let animationCleanup: (() => void) | undefined;
    let hoverCleanup: (() => void) | undefined;
    let introTimeout: ReturnType<typeof setTimeout> | undefined;

    const clock = new THREE.Clock();

    const light = setLighting(scene);
    const { loadCharacter } = setCharacter(renderer, scene, camera);

    const onResize = () => {
      if (loadedCharacter) {
        handleResize(renderer, camera, canvasDiv, loadedCharacter);
      }
    };
    window.addEventListener("resize", onResize);

    loadCharacter().then((gltf) => {
      if (isDisposed) return;
      if (gltf) {
        const animations = setAnimations(gltf);
        animationCleanup = animations.cleanup;
        if (hoverDivRef.current) {
          hoverCleanup = animations.hover(gltf, hoverDivRef.current);
        }
        mixer = animations.mixer;
        // Apply initial frame immediately so bind T-pose never flashes on frame 1
        mixer.update(0.016);
        loadedCharacter = gltf.scene;
        setChar(loadedCharacter);
        scene.add(loadedCharacter);
        headBone = loadedCharacter.getObjectByName("spine006") || null;
        screenLight = loadedCharacter.getObjectByName("screenlight") || null;
        progress.loaded().then(() => {
          if (isDisposed) return;
          introTimeout = setTimeout(() => {
            if (isDisposed) return;
            light.turnOnLights();
            animations.startIntro();
          }, 2500);
        });
      } else {
        progress.clear();
      }
    });

    let mouse = { x: 0, y: 0 },
      interpolation = { x: 0.1, y: 0.2 };

    const onMouseMove = (event: MouseEvent) => {
      handleMouseMove(event, (x, y) => (mouse = { x, y }));
    };
    let debounce: ReturnType<typeof setTimeout> | undefined;
    let activeTouchElement: HTMLElement | null = null;
    const onTouchMove = (e: TouchEvent) =>
      handleTouchMove(e, (x, y) => (mouse = { x, y }));

    const onTouchStart = (event: TouchEvent) => {
      const element = event.target as HTMLElement;
      activeTouchElement = element;
      debounce = setTimeout(() => {
        element?.addEventListener("touchmove", onTouchMove);
      }, 200);
    };

    const onTouchEnd = () => {
      handleTouchEnd((x, y, interpolationX, interpolationY) => {
        mouse = { x, y };
        interpolation = { x: interpolationX, y: interpolationY };
      });
    };

    document.addEventListener("mousemove", onMouseMove);
    const landingDiv = document.getElementById("landingDiv");
    if (landingDiv) {
      landingDiv.addEventListener("touchstart", onTouchStart);
      landingDiv.addEventListener("touchend", onTouchEnd);
    }

    let frameId = 0;
    const animate = () => {
      if (isDisposed) return;
      frameId = requestAnimationFrame(animate);
      if (headBone) {
        handleHeadRotation(
          headBone,
          mouse.x,
          mouse.y,
          interpolation.x,
          interpolation.y,
          THREE.MathUtils.lerp
        );
        light.setPointLight(screenLight);
      }
      const delta = clock.getDelta();
      if (mixer) {
        mixer.update(delta);
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(debounce);
      clearTimeout(introTimeout);
      progress.stop();
      hoverCleanup?.();
      animationCleanup?.();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry?.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material?.dispose();
          }
        }
      });
      scene.clear();
      renderer.dispose();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("mousemove", onMouseMove);
      if (activeTouchElement) {
        activeTouchElement.removeEventListener("touchmove", onTouchMove);
      }
      if (containerEl && renderer.domElement.parentNode === containerEl) {
        containerEl.removeChild(renderer.domElement);
      }
      if (landingDiv) {
        landingDiv.removeEventListener("touchstart", onTouchStart);
        landingDiv.removeEventListener("touchend", onTouchEnd);
      }
    };
  }, [setLoading]);

  void character;

  return (
    <>
      <div className="character-container">
        <div className="character-model" ref={canvasDiv}>
          <div className="character-rim"></div>
          <div className="character-hover" ref={hoverDivRef}></div>
        </div>
      </div>
    </>
  );
};

export default Scene;
