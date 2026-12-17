import type { ImageMetadata } from "astro";
import TowerDefense from "../assets/graphics/tower-defense.webp";
import ArcadeMaze from "../assets/graphics/arcade-maze.webp";
import SpriteSheet from "../assets/graphics/sprite-sheet.webp";
import WebgpuParticles from "../assets/graphics/webgpu-particles.webp";
import WebxrClassroom from "../assets/graphics/webxr-classroom.webp";
import RoboticsArm from "../assets/graphics/robotics-arm.webp";
import PhysicsElectronics from "../assets/graphics/physics-electronics.webp";
import ProceduralAudio from "../assets/graphics/procedural-audio.webp";

export interface GraphicsWork {
  src: ImageMetadata;
  alt: string;
}

export const graphicsAll: GraphicsWork[] = [
  { src: TowerDefense, alt: "Tower defense game art" },
  { src: ArcadeMaze, alt: "Arcade maze game art" },
  { src: SpriteSheet, alt: "Character sprite sheet" },
  { src: WebgpuParticles, alt: "WebGPU particle simulation" },
  { src: WebxrClassroom, alt: "WebXR graphics classroom" },
  { src: RoboticsArm, alt: "Robotics arm simulation" },
  { src: PhysicsElectronics, alt: "Physics and electronics lab" },
  { src: ProceduralAudio, alt: "Procedural audio visualizer" },
];

export const graphicsRow1: GraphicsWork[] = graphicsAll.slice(0, 4);
export const graphicsRow2: GraphicsWork[] = graphicsAll.slice(4);
