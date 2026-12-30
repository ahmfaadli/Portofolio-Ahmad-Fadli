"use client";

import React, { useEffect } from "react";
import dynamic from "next/dynamic";
import { usePreloader } from "./preloader";
import { usePerfProfile } from "@/hooks/use-perf-profile";
import { setSceneStatus, useSceneStatus } from "@/lib/scene-health";

const RocketScene = dynamic(
  () => import("./rocket/rocket-scene"),
  { ssr: false }
);

class SceneErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    setSceneStatus("failed");
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function SceneSession({ maxDpr }: { maxDpr: number }) {
  const status = useSceneStatus();
  const { bypassLoading } = usePreloader();

  useEffect(() => {
    let context: WebGLRenderingContext | WebGL2RenderingContext | null = null;
    try {
      const canvas = document.createElement("canvas");
      context = canvas.getContext("webgl2") || canvas.getContext("webgl");
    } catch {
      // browser policy / driver error
    }
    if (!context) {
      setSceneStatus("failed");
      return () => setSceneStatus("idle");
    }
    context.getExtension("WEBGL_lose_context")?.loseContext();
    setSceneStatus("ready");
    bypassLoading();
    return () => setSceneStatus("idle");
  }, [bypassLoading]);

  useEffect(() => {
    if (status === "failed") bypassLoading();
  }, [status, bypassLoading]);

  if (status === "idle" || status === "failed") return null;
  return (
    <SceneErrorBoundary>
      <RocketScene maxDpr={maxDpr} />
    </SceneErrorBoundary>
  );
}

const AnimatedBackground = () => {
  const { disable3D, maxDpr, ready } = usePerfProfile();
  if (!ready || disable3D) return null;
  return <SceneSession maxDpr={maxDpr} />;
};

export default AnimatedBackground;
