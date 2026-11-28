import * as THREE from "three";
import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { EffectComposer, N8AO } from "@react-three/postprocessing";
import {
  BallCollider,
  Physics,
  RigidBody,
  CylinderCollider,
  RapierRigidBody,
} from "@react-three/rapier";

type TechItem = {
  name: string;
  url?: string;
  accent?: string;
  shortLabel?: string;
};

const techDetails: TechItem[] = [
  { name: "Python", url: "/images/python.webp" },
  { name: "Generative AI", accent: "#7c3aed", shortLabel: "GenAI" },
  { name: "LangChain", accent: "#1c3c3c", shortLabel: "LangChain" },
  { name: "LangGraph", accent: "#2563eb", shortLabel: "LangGraph" },
  { name: "RAG", accent: "#8b5cf6", shortLabel: "RAG" },
  { name: "LLMs & APIs", accent: "#0f172a", shortLabel: "LLMs" },
  { name: "Prompt Engineering", accent: "#9333ea", shortLabel: "Prompts" },
  { name: "NLP & NLTK", accent: "#059669", shortLabel: "NLP" },
  { name: "TypeScript", url: "/images/typescript.webp" },
  { name: "JavaScript", url: "/images/javascript.webp" },
  { name: "React", url: "/images/react2.webp" },
  { name: "Node.js", url: "/images/node2.webp" },
  { name: "NestJS", accent: "#e0234e", shortLabel: "NestJS" },
  { name: "PostgreSQL", accent: "#336791", shortLabel: "Postgres" },
  { name: "Supabase", accent: "#10b981", shortLabel: "Supabase" },
  { name: "Prisma ORM", accent: "#1e293b", shortLabel: "Prisma" },
  { name: "SQL", url: "/images/sql.webp" },
  { name: "Tailwind CSS", accent: "#0284c7", shortLabel: "Tailwind" },
  { name: "AWS S3", accent: "#d97706", shortLabel: "AWS S3" },
  { name: "Cloudflare R2", accent: "#ea580c", shortLabel: "R2" },
];

function createCanvasTexture(label: string, accent: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw identical twin badge panels at 256 and 768 to match equirectangular webp textures
    const centers = [256, 768];
    centers.forEach((cx) => {
      const cy = 256;
      const boxW = 300;
      const boxH = 190;
      const radius = 34;

      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.roundRect(cx - boxW / 2, cy - boxH / 2, boxW, boxH, radius);
      ctx.fill();

      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const fontSize = label.length > 8 ? 46 : label.length > 5 ? 54 : 64;
      ctx.font = `700 ${fontSize}px Geist, Inter, system-ui, sans-serif`;
      ctx.fillText(label, cx, cy);
    });
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

const sphereGeometry = new THREE.SphereGeometry(1, 28, 28);

// Shared mouse state for document-level tracking
const mouseState = { x: 0, y: 0 };

type SphereProps = {
  vec?: THREE.Vector3;
  targetCenter?: THREE.Vector3;
  scale: number;
  r?: typeof THREE.MathUtils.randFloatSpread;
  material: THREE.MeshPhysicalMaterial;
  isActive: boolean;
  techName: string;
};

function SphereGeo({
  vec = new THREE.Vector3(),
  targetCenter = new THREE.Vector3(0, -1.2, 0),
  scale,
  r = THREE.MathUtils.randFloatSpread,
  material,
  isActive,
  techName,
}: SphereProps) {
  const api = useRef<RapierRigidBody | null>(null);

  useFrame((_state, delta) => {
    if (!isActive || !api.current) return;
    delta = Math.min(0.1, delta);
    const pos = api.current.translation();
    const impulse = vec
      .set(pos.x - targetCenter.x, pos.y - targetCenter.y, pos.z - targetCenter.z)
      .normalize()
      .multiply(
        new THREE.Vector3(
          -25 * delta * scale,
          -75 * delta * scale,
          -25 * delta * scale
        )
      );

    api.current.applyImpulse(impulse, true);
  });

  return (
    <RigidBody
      linearDamping={0.75}
      angularDamping={0.15}
      friction={0.2}
      restitution={0.2}
      position={[r(20), r(20) - 25, r(20) - 10]}
      ref={api}
      colliders={false}
    >
      <BallCollider args={[scale * 1.15]} />
      <CylinderCollider
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, 0, 1.2 * scale]}
        args={[0.15 * scale, 0.275 * scale]}
      />
      <mesh
        castShadow
        receiveShadow
        scale={scale}
        geometry={sphereGeometry}
        material={material}
        rotation={[0.3, 1, 1]}
        userData={{ techName }}
      />
    </RigidBody>
  );
}

type PointerProps = {
  vec?: THREE.Vector3;
  isActive: boolean;
};

function Pointer({ vec = new THREE.Vector3(), isActive }: PointerProps) {
  const ref = useRef<RapierRigidBody>(null);
  const { viewport, size } = useThree();

  useFrame(() => {
    if (!isActive) return;
    const ndcX = (mouseState.x / size.width) * 2 - 1;
    const ndcY = -(mouseState.y / size.height) * 2 + 1;
    const targetVec = vec.lerp(
      new THREE.Vector3(
        (ndcX * viewport.width) / 2,
        (ndcY * viewport.height) / 2,
        0
      ),
      0.1
    );
    ref.current?.setNextKinematicTranslation(targetVec);
  });

  return (
    <RigidBody
      position={[100, 100, 100]}
      type="kinematicPosition"
      colliders={false}
      ref={ref}
    >
      <BallCollider args={[1.5]} />
    </RigidBody>
  );
}

function RaycasterManager({
  subtitleRef,
  isActive,
}: {
  subtitleRef: React.RefObject<HTMLParagraphElement | null>;
  isActive: boolean;
}) {
  const { raycaster, camera, scene, size } = useThree();
  const lastHovered = useRef<string | null>(null);

  useFrame(() => {
    if (!isActive) {
      if (lastHovered.current !== null) {
        lastHovered.current = null;
        if (subtitleRef.current) {
          subtitleRef.current.innerText = "Move your mouse to interact with my stack";
          subtitleRef.current.style.color = "rgba(234, 229, 236, 0.6)";
        }
      }
      return;
    }

    const ndcX = (mouseState.x / size.width) * 2 - 1;
    const ndcY = -(mouseState.y / size.height) * 2 + 1;

    raycaster.setFromCamera(new THREE.Vector2(ndcX, ndcY), camera);
    const intersects = raycaster.intersectObjects(scene.children, true);

    const intersectedSphere = intersects.find(
      (intersect) =>
        intersect.object.userData && intersect.object.userData.techName
    );

    const currentHovered = intersectedSphere
      ? intersectedSphere.object.userData.techName
      : null;

    if (currentHovered !== lastHovered.current) {
      lastHovered.current = currentHovered;
      if (subtitleRef.current) {
        if (currentHovered) {
          subtitleRef.current.innerText = `Exploring: ${currentHovered}`;
          subtitleRef.current.style.color = "#c2a4ff";
        } else {
          subtitleRef.current.innerText = "Move your mouse to interact with my stack";
          subtitleRef.current.style.color = "rgba(234, 229, 236, 0.6)";
        }
      }
    }
  });

  return null;
}

const TechStack = () => {
  const [isActive, setIsActive] = useState(false);
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!canvasContainerRef.current) return;
      const rect = canvasContainerRef.current.getBoundingClientRect();
      mouseState.x = e.clientX - rect.left;
      mouseState.y = e.clientY - rect.top;
    };
    document.addEventListener("mousemove", handleMouseMove);

    const handleScroll = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      const workEl = document.getElementById("work");
      if (!workEl) {
        if (canvasContainerRef.current) {
          const top = canvasContainerRef.current.getBoundingClientRect().top;
          setIsActive(top < window.innerHeight * 0.9);
        }
        return;
      }
      const threshold = workEl.getBoundingClientRect().top;
      setIsActive(scrollY > threshold);
    };

    handleScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsActive(true);
        }
      },
      { threshold: 0.05 }
    );
    if (canvasContainerRef.current) {
      observer.observe(canvasContainerRef.current);
    }

    document.querySelectorAll(".header a").forEach((elem) => {
      const element = elem as HTMLAnchorElement;
      element.addEventListener("click", () => {
        const interval = setInterval(() => {
          handleScroll();
        }, 10);
        setTimeout(() => {
          clearInterval(interval);
        }, 1000);
      });
    });

    window.addEventListener("scroll", handleScroll);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const spheres = useMemo(() => {
    const isMobile = typeof window !== "undefined" && window.innerWidth < 900;
    const baseCount = techDetails.length;
    const multiplier = isMobile ? 1 : 2;
    const numSpheres = baseCount * multiplier;

    return [...Array(numSpheres)].map((_, i) => ({
      scale:
        [0.4, 0.5, 0.6, 0.7, 0.8][i % 5] *
        (isMobile ? 0.7 : 0.9),
      techIndex: i % baseCount,
    }));
  }, []);

  const textures = useMemo(() => {
    const loader = new THREE.TextureLoader();
    return techDetails.map((tech) =>
      tech.url
        ? loader.load(tech.url)
        : createCanvasTexture(tech.shortLabel || tech.name, tech.accent || "#7c3aed")
    );
  }, []);

  const materials = useMemo(() => {
    return textures.map(
      (texture) =>
        new THREE.MeshPhysicalMaterial({
          map: texture,
          emissive: "#ffffff",
          emissiveMap: texture,
          emissiveIntensity: 0.15,
          metalness: 0.1,
          roughness: 0.15,
          clearcoat: 1.0,
          clearcoatRoughness: 0.1,
        })
    );
  }, [textures]);

  useEffect(() => {
    return () => {
      textures.forEach((t) => t.dispose());
      materials.forEach((m) => m.dispose());
    };
  }, [textures, materials]);

  return (
    <div className="techstack" id="skills" ref={canvasContainerRef}>
      <div className="techstack-header">
        <h2>My Techstack</h2>
        <p className="techstack-subtitle" ref={subtitleRef}>
          Move your mouse to interact with my stack
        </p>
      </div>

      <Canvas
        shadows
        gl={{ alpha: true, stencil: false, depth: false, antialias: false }}
        camera={{ position: [0, 0, 20], fov: 32.5, near: 1, far: 100 }}
        onCreated={(state) => (state.gl.toneMappingExposure = 1.5)}
        className="tech-canvas"
        style={{
          pointerEvents: "none",
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: -1,
        }}
      >
        <ambientLight intensity={1} />
        <spotLight
          position={[20, 20, 25]}
          penumbra={1}
          angle={0.2}
          color="white"
          castShadow
          shadow-mapSize={[512, 512]}
        />
        <directionalLight position={[0, 5, -4]} intensity={2} />
        <Physics gravity={[0, 0, 0]}>
          <Pointer isActive={isActive} />
          <RaycasterManager subtitleRef={subtitleRef} isActive={isActive} />
          {spheres.map((props, i) => (
            <SphereGeo
              key={i}
              scale={props.scale}
              material={materials[props.techIndex]}
              isActive={isActive}
              techName={techDetails[props.techIndex].name}
            />
          ))}
        </Physics>
        <Environment
          files="/models/char_enviorment.hdr"
          environmentIntensity={0.5}
          environmentRotation={[0, 4, 2]}
        />
        <EffectComposer enableNormalPass={false}>
          <N8AO color="#0f002c" aoRadius={2} intensity={1.15} />
        </EffectComposer>
      </Canvas>
    </div>
  );
};

export default TechStack;
