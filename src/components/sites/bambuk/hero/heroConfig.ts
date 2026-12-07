export interface SpineLayerSpec {
  id: string;
  anim: string;
  width: number;
  height: number;
  x: number;
  y: number;
  anchor?: "bottom";
  alignX?: "left";
}

export const HERO_SPINE_LAYERS: SpineLayerSpec[] = [
  {
    id: "panda-1",
    anim: "idle-panda",
    width: 1380.0026245117188,
    height: 1688.7814331054688,
    x: -1057.62,
    y: -1147.63,
    anchor: "bottom",
    alignX: "left",
  },
  {
    id: "panda-2",
    anim: "idle_panda",
    width: 1514.89,
    height: 1351,
    x: -1534.12,
    y: -808,
    anchor: "bottom",
    alignX: "left",
  },
  { id: "leafs-left", anim: "idle-leafs", width: 2506, height: 2392.2, x: -2326, y: -1206.2 },
  { id: "leafs-right", anim: "idle-leafs", width: 1958.99, height: 2255.13, x: 354.01, y: -1163 },
  {
    id: "leafs-front",
    anim: "idle-leafs",
    width: 1727.29,
    height: 658.61,
    x: -1636.38,
    y: -1351.13,
    anchor: "bottom",
  },
  {
    id: "flowers-back",
    anim: "idle_flowers",
    width: 3505,
    height: 975,
    x: -1775.5,
    y: -842,
    anchor: "bottom",
  },
  {
    id: "flowers-front",
    anim: "idle_flowers",
    width: 1633.8,
    height: 605,
    x: -1777.5,
    y: -955,
    anchor: "bottom",
  },
  {
    id: "flowers-left",
    anim: "idle_flowers",
    width: 1427,
    height: 1700,
    x: -1775.5,
    y: -834,
    anchor: "bottom",
  },
  {
    id: "flowers-right",
    anim: "idle_flowers",
    width: 1785,
    height: 2026,
    x: -41.5,
    y: -1004,
    anchor: "bottom",
  },
];

export interface SpineFishSpec {
  id: "fish1" | "fish2" | "fish3";
  anim: string;
  width: number;
  height: number;
  x: number;
  y: number;
}

export const HERO_SPINE_FISH: SpineFishSpec[] = [
  { id: "fish1", anim: "fish-1-idle", width: 606.78, height: 204.7, x: -355.31, y: -109.3 },
  { id: "fish2", anim: "fish-2-idle", width: 366.66, height: 163.47, x: -200.66, y: -82.01 },
  { id: "fish3", anim: "fish-3-idle", width: 415.81, height: 157.16, x: -237.34, y: -78.6 },
];

export const HERO_SCENE_RATIO_VARS: Record<string, string> = {
  "--scene-ratio-panda-wrapper": "1514.89 / 1724.53",
  "--scene-ratio-panda-1": "1360 / 1724.53",
  "--scene-ratio-panda-2": "1514.89 / 1351",
  "--scene-ratio-leafs-left": "2506 / 2392.2",
  "--scene-ratio-leafs-right": "1958.99 / 2255.13",
  "--scene-ratio-leafs-front": "1727.29 / 658.61",
  "--scene-ratio-flowers-back": "3505 / 975",
  "--scene-ratio-flowers-front": "1633.8 / 605",
  "--scene-ratio-flowers-left": "1427 / 1700",
  "--scene-ratio-flowers-right": "1785 / 2026",
  "--scene-ratio-leafs-bottom-left": "2048 / 850",
  "--scene-ratio-leafs-bottom-right": "2048 / 791",
};

export interface FishInstance {
  fishId: "fish1" | "fish2" | "fish3";
  x: number;
  y: number;
  speed: number;
  widthVw: number;
  dir: 1 | -1;
  tiltDeg: number;
  phase: number;
}

export const HERO_INITIAL_FISH: FishInstance[] = [
  { fishId: "fish1", x: 0.42, y: 0.25, speed: 0.044, widthVw: 9.2, dir: -1, tiltDeg: -6, phase: 0.2 },
  { fishId: "fish2", x: 0.24, y: 0.44, speed: 0.038, widthVw: 6.2, dir: 1, tiltDeg: -4, phase: 1.4 },
  { fishId: "fish3", x: 0.56, y: 0.58, speed: 0.046, widthVw: 7.4, dir: 1, tiltDeg: 3, phase: 2.3 },
  { fishId: "fish2", x: 0.43, y: 0.72, speed: 0.034, widthVw: 5.6, dir: 1, tiltDeg: 4, phase: 3.1 },
  { fishId: "fish3", x: 0.78, y: 0.68, speed: 0.041, widthVw: 5.0, dir: -1, tiltDeg: 2, phase: 0.9 },
  { fishId: "fish1", x: 0.14, y: 0.16, speed: 0.049, widthVw: 8.4, dir: 1, tiltDeg: -5, phase: 4.0 },
  { fishId: "fish2", x: 0.68, y: 0.22, speed: 0.037, widthVw: 5.8, dir: -1, tiltDeg: 3, phase: 1.9 },
  { fishId: "fish3", x: 0.88, y: 0.48, speed: 0.042, widthVw: 6.4, dir: -1, tiltDeg: -4, phase: 2.8 },
  { fishId: "fish2", x: 0.10, y: 0.80, speed: 0.032, widthVw: 4.8, dir: 1, tiltDeg: 5, phase: 3.6 },
  { fishId: "fish1", x: 0.62, y: 0.86, speed: 0.039, widthVw: 6.6, dir: -1, tiltDeg: 2, phase: 5.1 },
];
