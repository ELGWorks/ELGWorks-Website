'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { createPlaneScene, type PlaneSceneOptions } from '../public/planeScene';

export interface PaperPlaneSceneProps extends PlaneSceneOptions {
  className?: string;
  style?: CSSProperties;
  exitMinWidth?: number;
}

/**
 * Full-bleed WebGL background: glowing red paper plane over a perspective grid.
 * Fills its parent (give the parent position: relative and a height).
 * Safe in the Next.js App Router: WebGL only starts in the browser, inside useEffect.
 */
export default function PaperPlaneScene({ className, style, ...options }: PaperPlaneSceneProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [generation, setGeneration] = useState(0);
  const key = JSON.stringify(options);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const scene = createPlaneScene(canvas, JSON.parse(key));
    // If the GPU drops the context (driver reset, sleep) and later restores it, rebuild the scene.
    const onRestored = () => setGeneration((g) => g + 1);
    canvas.addEventListener('webglcontextrestored', onRestored);
    return () => {
      canvas.removeEventListener('webglcontextrestored', onRestored);
      scene.destroy();
    };
  }, [key, generation]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={className}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        display: 'block',
        background: options.background ?? '#1E1E1E',
        ...style,
      }}
    />
  );
}
