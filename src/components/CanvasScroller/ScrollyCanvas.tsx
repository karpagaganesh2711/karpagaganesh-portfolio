"use client";

import React, {
  useEffect,
  useRef,
  useState,
  useCallback,
  createContext,
  useContext,
} from "react";

import {
  useScroll,
  useMotionValueEvent,
  useSpring,
  MotionValue,
} from "framer-motion";

interface ScrollyContextType {
  scrollYProgress: MotionValue<number>;
}

const ScrollyContext = createContext<ScrollyContextType | null>(null);

export const useScrolly = () => {
  return useContext(ScrollyContext);
};

interface ScrollyCanvasProps {
  totalFrames?: number;
  onProgressUpdate?: (progress: number) => void;
  onLoadingProgress?: (loaded: number, total: number) => void;
  children?:
    | React.ReactNode
    | ((scrollYProgress: MotionValue<number>) => React.ReactNode);
};

// Image drawing helper
const drawImageCover = (
  ctx: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  img: HTMLImageElement
) => {
  const w = canvas.width;
  const h = canvas.height;

  const imgW = img.naturalWidth || img.width;
  const imgH = img.naturalHeight || img.height;

  if (imgW === 0 || imgH === 0) return;

  const imgAspect = imgW / imgH;
  const canvasAspect = w / h;

  let renderW = w;
  let renderH = h;
  let offsetX = 0;
  let offsetY = 0;

  if (canvasAspect > imgAspect) {
    renderW = w;
    renderH = w / imgAspect;
    offsetY = (h - renderH) / 2;
  } else {
    renderH = h;
    renderW = h * imgAspect;
    offsetX = (w - renderW) / 2;
  }

  ctx.fillStyle = "#050505";
  ctx.fillRect(0, 0, w, h);

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  ctx.drawImage(
    img,
    0,
    0,
    imgW,
    imgH,
    offsetX,
    offsetY,
    renderW,
    renderH
  );
};

export const ScrollyCanvas: React.FC<ScrollyCanvasProps> = ({
  totalFrames = 180,
  onProgressUpdate,
  onLoadingProgress,
  children,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const currentFrameRef = useRef<number>(0);

  const animationFrameIdRef = useRef<number | null>(null);

  const onLoadingProgressRef = useRef(onLoadingProgress);

  const [isFirstFrameLoaded, setIsFirstFrameLoaded] = useState(false);

  // Keep the latest loading callback without restarting image loading
  useEffect(() => {
    onLoadingProgressRef.current = onLoadingProgress;
  }, [onLoadingProgress]);

  // Scroll tracking
  const { scrollYProgress: rawScrollProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Smooth scrolling physics
  const smoothProgress = useSpring(rawScrollProgress, {
    stiffness: 100,
    damping: 26,
    mass: 0.25,
    restDelta: 0.0001,
  });

  // Render a particular image frame
  const renderFrame = useCallback(
    (frameIndex: number) => {
      const canvas = canvasRef.current;

      if (!canvas) return;

      const ctx = canvas.getContext("2d", {
        alpha: false,
      });

      if (!ctx) return;

      const clampedIndex = Math.max(
        0,
        Math.min(frameIndex, totalFrames - 1)
      );

      const img = imagesRef.current[clampedIndex];

      // Draw requested frame if loaded
      if (img && img.complete && img.naturalWidth > 0) {
        drawImageCover(ctx, canvas, img);
        return;
      }

      // Find the nearest available frame
      let fallbackImg: HTMLImageElement | null = null;

      for (let offset = 1; offset < totalFrames; offset++) {
        const prevIndex = clampedIndex - offset;
        const nextIndex = clampedIndex + offset;

        if (prevIndex >= 0) {
          const prev = imagesRef.current[prevIndex];

          if (prev && prev.complete && prev.naturalWidth > 0) {
            fallbackImg = prev;
            break;
          }
        }

        if (nextIndex < totalFrames) {
          const next = imagesRef.current[nextIndex];

          if (next && next.complete && next.naturalWidth > 0) {
            fallbackImg = next;
            break;
          }
        }
      }

      if (fallbackImg) {
        drawImageCover(ctx, canvas, fallbackImg);
      }
    },
    [totalFrames]
  );

  // Canvas resizing
  const handleResize = useCallback(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const displayWidth = window.innerWidth;
    const displayHeight = window.innerHeight;

    if (
      canvas.width !== displayWidth * dpr ||
      canvas.height !== displayHeight * dpr
    ) {
      canvas.width = displayWidth * dpr;
      canvas.height = displayHeight * dpr;

      canvas.style.width = `${displayWidth}px`;
      canvas.style.height = `${displayHeight}px`;

      const ctx = canvas.getContext("2d");

      if (ctx) {
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
      }
    }

    renderFrame(currentFrameRef.current);
  }, [renderFrame]);

  // Load PNG sequence frames
  useEffect(() => {
    imagesRef.current = new Array(totalFrames).fill(null);

    let loadedCounter = 0;
    let cancelled = false;
    let hasRenderedInitialFrame = false;

    setIsFirstFrameLoaded(false);
    currentFrameRef.current = 0;

    // PNG image path
    const getFramePath = (index: number) => {
      const padded = String(index + 1).padStart(3, "0");

      return `/sequence/frame_${padded}.png`;
    };

    // Handle successful image loading
    const handleImageLoaded = (
      index: number,
      img: HTMLImageElement
    ) => {
      if (cancelled) return;

      imagesRef.current[index] = img;

      loadedCounter++;

      // Display the first available image
      if (!hasRenderedInitialFrame) {
        hasRenderedInitialFrame = true;

        setIsFirstFrameLoaded(true);

        renderFrame(currentFrameRef.current);
      } else if (currentFrameRef.current === index) {
        renderFrame(index);
      }

      onLoadingProgressRef.current?.(
        loadedCounter,
        totalFrames
      );
    };

    // Load individual frame
    const loadFrame = (index: number) => {
      const img = new Image();

      img.decoding = "async";

      img.onload = () => {
        handleImageLoaded(index, img);
      };

      img.onerror = () => {
        if (cancelled) return;

        // Missing frames are skipped.
        // The renderer will use the nearest available frame.
        console.warn(
          "Missing sequence frame:",
          getFramePath(index)
        );
      };

      img.src = getFramePath(index);
    };

    // Load the first frame first
    loadFrame(0);

    // Progressively load remaining frames
    for (let i = 1; i < totalFrames; i++) {
      loadFrame(i);
    }

    // Resize listener
    window.addEventListener("resize", handleResize);

    handleResize();

    // Cleanup
    return () => {
      cancelled = true;

      window.removeEventListener("resize", handleResize);

      if (animationFrameIdRef.current !== null) {
        cancelAnimationFrame(animationFrameIdRef.current);
        animationFrameIdRef.current = null;
      }
    };
  }, [totalFrames, handleResize, renderFrame]);

  // Scroll progress controls the image sequence
  useMotionValueEvent(
    smoothProgress,
    "change",
    (latestProgress) => {
      onProgressUpdate?.(latestProgress);

      const frameIndex = Math.max(
        0,
        Math.min(
          Math.round(latestProgress * (totalFrames - 1)),
          totalFrames - 1
        )
      );

      if (frameIndex !== currentFrameRef.current) {
        currentFrameRef.current = frameIndex;

        if (animationFrameIdRef.current !== null) {
          cancelAnimationFrame(animationFrameIdRef.current);
        }

        animationFrameIdRef.current = requestAnimationFrame(() => {
          renderFrame(frameIndex);
        });
      }
    }
  );

  return (
    <div
      ref={containerRef}
      id="scrolly-section"
      className="relative h-[500vh] w-full bg-[#050505]"
    >
      {/* Sticky viewport frame */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">

        <canvas
          ref={canvasRef}
          className="absolute inset-0 block h-full w-full object-cover"
          style={{
            backgroundColor: "#050505",
            opacity: isFirstFrameLoaded ? 1 : 0.4,
            transition: "opacity 0.6s ease-out",
          }}
        />

        {/* Cinematic vignette */}
        <div className="canvas-vignette absolute inset-0 z-[5]" />

        {/* Background glow */}
        <div className="pointer-events-none absolute -bottom-32 left-1/2 h-[450px] w-[800px] -translate-x-1/2 rounded-full bg-brand-orange/10 blur-[140px]" />

        {/* Narrative overlay */}
        <ScrollyContext.Provider
          value={{
            scrollYProgress: smoothProgress,
          }}
        >
          <div className="absolute inset-0 z-10">
            {typeof children === "function"
              ? children(smoothProgress)
              : children}
          </div>
        </ScrollyContext.Provider>
      </div>
    </div>
  );
};