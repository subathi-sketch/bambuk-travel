"use client";

import { useEffect } from "react";
import type { MutableRefObject } from "react";
import {
  AnimationState,
  AnimationStateData,
  AssetManager,
  AtlasAttachmentLoader,
  ManagedWebGLRenderingContext,
  SceneRenderer,
  Skeleton,
  SkeletonJson,
} from "@esotericsoftware/spine-webgl";
import {
  HERO_SPINE_FISH,
  HERO_SPINE_LAYERS,
  type SpineFishSpec,
  type SpineLayerSpec,
} from "./heroConfig";

interface UseSpineRendererParams {
  isMobile: boolean;
  canvasRefs: MutableRefObject<Record<string, HTMLCanvasElement | null>>;
  fishCanvasRefs: MutableRefObject<Record<string, HTMLCanvasElement | null>>;
  mobilePandaCanvasRef: MutableRefObject<HTMLCanvasElement | null>;
  scrollProgressRef: MutableRefObject<number>;
}

interface LoadedSkeleton {
  spec: SpineLayerSpec | SpineFishSpec;
  isFish: boolean;
  skeleton: Skeleton;
  state: AnimationState;
}

export function useSpineRenderer({
  isMobile,
  canvasRefs,
  fishCanvasRefs,
  mobilePandaCanvasRef,
  scrollProgressRef,
}: UseSpineRendererParams) {
  useEffect(() => {
    let disposed = false;
    let rafId = 0;

    const offscreen = document.createElement("canvas");
    offscreen.width = 1024;
    offscreen.height = 1024;

    let context: ManagedWebGLRenderingContext;
    let renderer: SceneRenderer;
    try {
      context = new ManagedWebGLRenderingContext(offscreen, {
        alpha: true,
        premultipliedAlpha: false,
        antialias: true,
      });
      renderer = new SceneRenderer(offscreen, context, false);
    } catch {
      return;
    }

    const sceneManager = new AssetManager(context, "/sites/bambuk/scenes/");
    const fishManager = new AssetManager(context, "/sites/bambuk/fishes/");

    const specsToLoad = isMobile ? [HERO_SPINE_LAYERS[0]] : HERO_SPINE_LAYERS;
    for (const spec of specsToLoad) {
      sceneManager.loadText(`${spec.id}.json`);
      sceneManager.loadTextureAtlas(`${spec.id}.atlas`);
    }

    if (!isMobile) {
      fishManager.loadTextureAtlas("fishes.atlas");
      for (const f of HERO_SPINE_FISH) {
        fishManager.loadText(`${f.id}.json`);
      }
    }

    const loaded: LoadedSkeleton[] = [];
    let initialized = false;
    let lastTime = performance.now() / 1000;

    const initializeSkeletons = () => {
      for (const spec of specsToLoad) {
        try {
          const atlas = sceneManager.require(`${spec.id}.atlas`);
          const jsonText = sceneManager.require(`${spec.id}.json`);
          const atlasLoader = new AtlasAttachmentLoader(atlas);
          const skeletonJson = new SkeletonJson(atlasLoader);
          const skeletonData = skeletonJson.readSkeletonData(jsonText);
          const skeleton = new Skeleton(skeletonData);
          skeleton.setToSetupPose();
          skeleton.updateWorldTransform();
          const stateData = new AnimationStateData(skeletonData);
          const state = new AnimationState(stateData);
          state.setAnimation(0, spec.anim, true);
          loaded.push({ spec, isFish: false, skeleton, state });
        } catch {
          // ignore asset parse issue for individual layer
        }
      }

      if (!isMobile) {
        try {
          const fishAtlas = fishManager.require("fishes.atlas");
          const fishLoader = new AtlasAttachmentLoader(fishAtlas);
          for (const fSpec of HERO_SPINE_FISH) {
            const jsonText = fishManager.require(`${fSpec.id}.json`);
            const skeletonJson = new SkeletonJson(fishLoader);
            const skeletonData = skeletonJson.readSkeletonData(jsonText);
            const skeleton = new Skeleton(skeletonData);
            skeleton.setToSetupPose();
            skeleton.updateWorldTransform();
            const stateData = new AnimationStateData(skeletonData);
            const state = new AnimationState(stateData);
            state.setAnimation(0, fSpec.anim, true);
            loaded.push({ spec: fSpec, isFish: true, skeleton, state });
          }
        } catch {
          // ignore fish parse issue
        }
      }
    };

    const renderFrame = () => {
      if (disposed) return;

      if (!initialized) {
        const scenesReady = sceneManager.isLoadingComplete();
        const fishReady = isMobile || fishManager.isLoadingComplete();
        if (scenesReady && fishReady) {
          initializeSkeletons();
          initialized = true;
        } else {
          rafId = requestAnimationFrame(renderFrame);
          return;
        }
      }

      const now = performance.now() / 1000;
      const delta = Math.min(0.05, Math.max(0.001, now - lastTime));
      lastTime = now;

      const gl = context.gl;
      const p = scrollProgressRef.current;

      for (const item of loaded) {
        if (item.isFish) {
          if (p < 0.1 || p > 0.92) continue;
          const targetCanvas = fishCanvasRefs.current[item.spec.id];
          if (!targetCanvas) continue;

          const renderW = 280;
          const renderH = Math.max(64, Math.round((280 * item.spec.height) / item.spec.width));
          if (targetCanvas.width !== renderW || targetCanvas.height !== renderH) {
            targetCanvas.width = renderW;
            targetCanvas.height = renderH;
          }
          if (offscreen.width !== renderW || offscreen.height !== renderH) {
            offscreen.width = renderW;
            offscreen.height = renderH;
          }

          item.state.update(delta);
          item.state.apply(item.skeleton);
          item.skeleton.updateWorldTransform();

          gl.viewport(0, 0, renderW, renderH);
          gl.clearColor(0, 0, 0, 0);
          gl.clear(gl.COLOR_BUFFER_BIT);

          renderer.camera.setViewport(item.spec.width, item.spec.height);
          renderer.camera.position.x = item.spec.x + item.spec.width / 2;
          renderer.camera.position.y = item.spec.y + item.spec.height / 2;
          renderer.camera.zoom = 1;
          renderer.camera.update();

          renderer.begin();
          renderer.drawSkeleton(item.skeleton, false);
          renderer.end();

          const ctx2d = targetCanvas.getContext("2d");
          if (ctx2d) {
            ctx2d.clearRect(0, 0, renderW, renderH);
            ctx2d.drawImage(offscreen, 0, 0, renderW, renderH);
          }
          continue;
        }

        const targetCanvas = isMobile
          ? mobilePandaCanvasRef.current
          : canvasRefs.current[item.spec.id];

        if (!targetCanvas) continue;

        if (!isMobile) {
          if (item.spec.id === "panda-1" && p > 0.25) continue;
          if (item.spec.id === "panda-2" && p < 0.08) continue;
          if (item.spec.id.startsWith("flowers-") && p < 0.1) continue;
        }

        const rect = targetCanvas.getBoundingClientRect();
        const cw = rect.width || targetCanvas.clientWidth || 400;
        const ch = rect.height || targetCanvas.clientHeight || 400;
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        const targetW = Math.max(64, Math.round(cw * dpr));
        const targetH = Math.max(64, Math.round(ch * dpr));

        const maxDim = 1100;
        const scale = Math.min(1, maxDim / Math.max(targetW, targetH));
        const renderW = Math.max(64, Math.round(targetW * scale));
        const renderH = Math.max(64, Math.round(targetH * scale));

        if (targetCanvas.width !== renderW || targetCanvas.height !== renderH) {
          targetCanvas.width = renderW;
          targetCanvas.height = renderH;
        }
        if (offscreen.width !== renderW || offscreen.height !== renderH) {
          offscreen.width = renderW;
          offscreen.height = renderH;
        }

        item.state.update(delta);
        item.state.apply(item.skeleton);
        item.skeleton.updateWorldTransform();

        gl.viewport(0, 0, renderW, renderH);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);

        renderer.camera.setViewport(item.spec.width, item.spec.height);
        renderer.camera.position.x = item.spec.x + item.spec.width / 2;
        renderer.camera.position.y = item.spec.y + item.spec.height / 2;
        renderer.camera.zoom = 1;
        renderer.camera.update();

        renderer.begin();
        renderer.drawSkeleton(item.skeleton, false);
        renderer.end();

        const ctx2d = targetCanvas.getContext("2d");
        if (ctx2d) {
          ctx2d.clearRect(0, 0, renderW, renderH);
          ctx2d.drawImage(offscreen, 0, 0, renderW, renderH);
        }
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      renderer.dispose();
      sceneManager.dispose();
      fishManager.dispose();
    };
  }, [isMobile, canvasRefs, fishCanvasRefs, mobilePandaCanvasRef, scrollProgressRef]);
}
