export class Vector3 {
  x: number;
  y: number;
  z: number;
  set(x: number, y: number, z: number): this;
}

export class Euler {
  x: number;
  y: number;
  z: number;
  set(x: number, y: number, z: number): this;
}

export class Color {
  constructor(color?: number | string);
}

export class Object3D {
  position: Vector3;
  rotation: Euler;
  scale: Vector3;
  children: Object3D[];
  add(...object: Object3D[]): this;
}

export class Group extends Object3D {}

export class Scene extends Object3D {
  background: Color | null;
}

export class PerspectiveCamera extends Object3D {
  aspect: number;
  constructor(fov?: number, aspect?: number, near?: number, far?: number);
  updateProjectionMatrix(): void;
}

export class BufferAttribute {
  constructor(array: ArrayLike<number>, itemSize: number);
}

export class BufferGeometry {
  setAttribute(name: string, attribute: BufferAttribute): this;
  dispose(): void;
}

export class SphereGeometry extends BufferGeometry {
  constructor(radius?: number, widthSegments?: number, heightSegments?: number);
}

export class IcosahedronGeometry extends BufferGeometry {
  constructor(radius?: number, detail?: number);
}

export class Material {
  dispose(): void;
}

export class MeshBasicMaterial extends Material {
  constructor(parameters?: { color?: number | string });
}

export class MeshStandardMaterial extends Material {
  constructor(parameters?: {
    color?: number | string;
    roughness?: number;
    metalness?: number;
  });
}

export class PointsMaterial extends Material {
  constructor(parameters?: {
    color?: number | string;
    size?: number;
    sizeAttenuation?: boolean;
    transparent?: boolean;
    opacity?: number;
    depthWrite?: boolean;
  });
}

export class Mesh extends Object3D {
  geometry: BufferGeometry;
  material: Material;
  constructor(geometry?: BufferGeometry, material?: Material);
}

export class Points extends Object3D {
  geometry: BufferGeometry;
  material: Material;
  constructor(geometry?: BufferGeometry, material?: Material);
}

export class AmbientLight extends Object3D {
  constructor(color?: number | string, intensity?: number);
}

export class HemisphereLight extends Object3D {
  constructor(skyColor?: number | string, groundColor?: number | string, intensity?: number);
}

export class WebGLRenderer {
  outputColorSpace: string;
  constructor(parameters?: {
    canvas?: HTMLCanvasElement;
    antialias?: boolean;
    alpha?: boolean;
    powerPreference?: string;
  });
  setClearColor(color: number | string, alpha?: number): void;
  setPixelRatio(value: number): void;
  setSize(width: number, height: number, updateStyle?: boolean): void;
  render(scene: Scene, camera: PerspectiveCamera): void;
  dispose(): void;
}

export class Timer {
  connect(document: Document): void;
  update(): void;
  getDelta(): number;
  getElapsed(): number;
  dispose(): void;
}

export const SRGBColorSpace: string;
