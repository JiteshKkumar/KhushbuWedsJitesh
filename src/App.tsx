import { useState, useEffect, useRef, useId } from "react";
import { ArrowLeft, ArrowRight, Calendar, Car, Clock, Heart, MailOpen, MapPin, Music2, Volume2, VolumeX, X } from "lucide-react";

import weddingMusic from "./music/wedding-reel.mp3";

// ✅ Import Local Images
import WSP04740 from "./Images/optimized/WSP04740.webp";
import WSP04824 from "./Images/optimized/WSP04824.webp";
import WSP04836 from "./Images/optimized/WSP04836.webp";
import WSP04846 from "./Images/optimized/WSP04846.webp";
import WSP04856 from "./Images/optimized/WSP04856.webp";
import WSP04872 from "./Images/optimized/WSP04872.webp";
import WSP04873 from "./Images/optimized/WSP04873.webp";
import WSP04859 from "./Images/optimized/WSP04859.webp";
import WSP04948 from "./Images/optimized/WSP04948.webp";
import WSP04091 from "./Images/optimized/WSP04091.webp";
import FamilyCelebration1 from "./Images/optimized/family_celebration_1.webp";
import FamilyCelebration2 from "./Images/optimized/family_celebration_2.webp";
import ReceptionFamily1 from "./Images/optimized/reception_family_1.webp";
import ReceptionFamily2 from "./Images/optimized/reception_family_2.webp";
import Ganeshji from "./Images/optimized/Ganeshji.png";
import Hanuman from "./Images/optimized/Hanuman.png";
import Elephant from "./Images/optimized/elephant.png";
import WeddingFire from "./Images/optimized/wedding_fire.png";
import Reception from "./Images/optimized/reception.png";
import Sangeet from "./Images/optimized/sangeet.png";
import Mandap from "./Images/optimized/03_mandap.png";
import WeddingCar from "./Images/optimized/wedding_car.png";
import Bride from "./Images/optimized/bride.png";
import MarigoldToran from "./Images/optimized/marigold_toran.png";

const WEDDING_DATE = new Date("2027-01-25T16:00:00");
const WEDDING_DATE_LABEL = WEDDING_DATE.toLocaleDateString("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric",
});

function WeddingDateScratchCard() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const hasScratchedRef = useRef(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!showPopup) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setShowPopup(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showPopup]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { willReadFrequently: true });
    if (!canvas || !context) return;

    const paintCover = () => {
      if (hasScratchedRef.current) {
        setIsRevealed(true);
        return;
      }

      const { width, height } = canvas.getBoundingClientRect();
      if (!width || !height) return;

      const pixelRatio = window.devicePixelRatio || 1;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const gradient = context.createLinearGradient(0, 0, width, height);
      gradient.addColorStop(0, "#e8c477");
      gradient.addColorStop(0.5, "#f5dfa8");
      gradient.addColorStop(1, "#d5a74e");
      context.globalCompositeOperation = "source-over";
      context.fillStyle = gradient;
      context.fillRect(0, 0, width, height);
      context.strokeStyle = "rgba(255, 250, 240, 0.38)";
      context.lineWidth = 1;

      for (let x = -height; x < width; x += 16) {
        context.beginPath();
        context.moveTo(x, 0);
        context.lineTo(x + height, height);
        context.stroke();
      }

      context.fillStyle = "#7c1f32";
      context.font = "600 12px Montserrat, sans-serif";
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillText("SCRATCH HERE", width / 2, height / 2);
    };

    paintCover();
    const observer = new ResizeObserver(paintCover);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  const getCanvasPoint = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    return { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
  };

  const scratch = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    const point = getCanvasPoint(event);
    const lastPoint = lastPointRef.current;
    if (!canvas || !context || !lastPoint) return;

    hasScratchedRef.current = true;
    context.globalCompositeOperation = "destination-out";
    context.lineWidth = 34;
    context.lineCap = "round";
    context.lineJoin = "round";
    context.beginPath();
    context.moveTo(lastPoint.x, lastPoint.y);
    context.lineTo(point.x, point.y);
    context.stroke();
    lastPointRef.current = point;
  };

  const checkScratchProgress = (canvas: HTMLCanvasElement) => {
    const context = canvas.getContext("2d");
    if (!context) return;
    const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
    const step = 16;
    let sampledPixels = 0;
    let clearedPixels = 0;

    for (let y = 3; y < canvas.height; y += step) {
      for (let x = 3; x < canvas.width; x += step) {
        sampledPixels += 1;
        if (data[(y * canvas.width + x) * 4 + 3] < 128) clearedPixels += 1;
      }
    }

    if (sampledPixels > 0 && clearedPixels / sampledPixels >= 0.3) {
      setIsRevealed(true);
      setShowPopup(true);
    }
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLCanvasElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    lastPointRef.current = getCanvasPoint(event);
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLCanvasElement>) => {
    lastPointRef.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    if (canvasRef.current) checkScratchProgress(canvasRef.current);
  };

  return (
    <div className="mx-auto mt-8 w-full max-w-sm text-center">
      <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-[#9a2638]">
        A little date surprise
      </p>
      <div className="relative h-28 overflow-hidden rounded-xl border-2 border-[#c58a36] bg-[#fffaf0] shadow-[0_10px_24px_rgba(91,37,22,0.12)]">
        <div
          aria-hidden={!isRevealed}
          aria-live="polite"
          className="flex h-full flex-col items-center justify-center px-4 text-[#7c1f32]"
        >
          <Calendar className="mb-1 h-5 w-5 text-[#b7742c]" />
          <span className="font-serif text-xl font-semibold">{WEDDING_DATE_LABEL}</span>
        </div>
        {!isRevealed && (
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="absolute inset-0 h-full w-full touch-none cursor-crosshair"
            onPointerDown={handlePointerDown}
            onPointerMove={scratch}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          />
        )}
      </div>
      {showPopup && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#3e1720]/75 px-5 py-8 backdrop-blur-sm"
          onClick={() => setShowPopup(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="wedding-date-popup-title"
            className="relative w-full max-w-md border-2 border-[#d6a64d] bg-[#fff8ed] p-3 text-center shadow-[0_30px_70px_rgba(0,0,0,0.35)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="border border-[#d6a64d]/70 px-6 py-10 sm:px-10">
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close wedding date popup"
                onClick={() => setShowPopup(false)}
                className="absolute right-6 top-6 rounded-full p-2 text-[#7c1f32] transition hover:bg-[#f4e4c7] focus:outline-none focus:ring-2 focus:ring-[#c58a36]"
              >
                <X className="h-5 w-5" />
              </button>
              <Heart className="mx-auto mb-4 h-8 w-8 text-[#b7742c]" fill="currentColor" />
              <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#9a2638]">
                Save the date
              </p>
              <h2
                id="wedding-date-popup-title"
                className="mt-3 font-serif text-4xl text-[#7c1f32] sm:text-5xl"
              >
                Jitesh &amp; Khushbu
              </h2>
              <div className="my-5 flex items-center justify-center gap-3 text-[#b7742c]">
                <span className="h-px w-10 bg-current" />
                <Calendar className="h-5 w-5" />
                <span className="h-px w-10 bg-current" />
              </div>
              <p className="font-serif text-2xl font-semibold text-[#8b2738]">
                {WEDDING_DATE_LABEL}
              </p>
              <p className="mt-3 text-sm text-[#6e3a2d]">
                We can&apos;t wait to celebrate with you!
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ElephantIllustration({ mirrored = false }: { mirrored?: boolean }) {
  const bodyGradientId = useId().replace(/:/g, "");
  const earGradientId = useId().replace(/:/g, "");

  return (
    <svg
      viewBox="0 0 220 180"
      className="hidden"
      style={mirrored ? { transform: "scaleX(-1)" } : undefined}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={bodyGradientId} x1="0%" x2="100%" y1="0%" y2="100%">
          <stop offset="0%" stopColor="#b98a63" />
          <stop offset="35%" stopColor="#8d6a4b" />
          <stop offset="100%" stopColor="#5d3b2a" />
        </linearGradient>
        <linearGradient id={earGradientId} x1="0%" x2="100%" y1="0%" y2="100%">
          <stop offset="0%" stopColor="#caa585" />
          <stop offset="100%" stopColor="#815d43" />
        </linearGradient>
      </defs>

      <ellipse cx="110" cy="154" rx="74" ry="12" fill="rgba(62,23,32,0.16)" />

      <g>
        <path d="M53 120c-2-28 14-52 39-62 15-6 36-7 50-2 20 7 36 26 38 48 2 22-7 38-25 46-20 9-77 9-102-30Z" fill={`url(#${bodyGradientId})`} />

        <path d="M90 90c-15-11-22-28-18-42 7-24 40-30 59-16 14 10 19 24 18 38-1 18-13 31-34 39-8 3-17 2-25-19Z" fill={`url(#${earGradientId})`} />
        <path d="M140 90c14-11 25-11 38-2 15 11 17 31 4 43-11 10-31 14-44 1-9-9-9-28 2-42Z" fill={`url(#${earGradientId})`} />

        <circle cx="129" cy="89" r="5" fill="#3b1d1d" opacity="0.7" />
        <path d="M89 102c-8 4-18 18-23 33-6 16-5 38 13 46 14 6 33 2 44-8 14-13 16-30 8-54-5-16-20-23-42-17Z" fill="#7a5039" opacity="0.9" />

        <path d="M148 100c23 2 39 17 43 36 4 18-6 32-24 39-17 7-35 2-47-18-8-15-2-41 28-57Z" fill="#8a634d" opacity="0.9" />

        <path d="M81 99c1 11 0 20-6 30-4 7-12 12-20 16 0-16 7-30 17-41 6-7 9-9 9-5Z" fill="#6a4636" opacity="0.8" />
        <path d="M162 107c11-4 18-1 26 9 8 10 12 18 18 26-15 7-28 3-38-12-7-10-9-17-6-23Z" fill="#6a4636" opacity="0.8" />

        <path d="M95 117c9 4 16 13 19 24 2 10 0 22-6 30-6 8-16 12-27 10-9-2-16-9-19-18-5-16 7-36 33-46Z" fill="#5b3d2f" opacity="0.8" />

        <path d="M146 116c10 3 18 10 24 22 6 12 7 22 2 31-7 13-22 19-36 15-13-4-22-18-23-34-1-10 3-22 11-30 7-7 12-8 22-4Z" fill="#5b3d2f" opacity="0.7" />

        <path d="M126 95c-3 26-1 42 11 53 15 14 40 16 55 2 14-13 16-31 8-48-8-18-26-30-51-28-12 1-21 8-23 21Z" fill={`url(#${bodyGradientId})`} opacity="0.92" />

        <path d="M121 80c-10-1-18 3-22 10-5 8-6 18-3 26 2 7 7 12 16 15 8 2 17 1 24-6 8-7 12-17 11-28-1-11-12-17-26-17Z" fill="#7a5039" opacity="0.7" />

        <path d="M132 85c-5 21-3 38 10 51 10 10 26 15 41 11 15-4 24-15 25-31 1-14-7-32-25-39-18-8-42-4-51 8Z" fill="#9b765a" opacity="0.9" />

        <path d="M132 101c7-4 13-5 20-4 7 1 13 5 17 12-12 11-22 15-36 11-7-2-13-9-14-17 4-2 7-2 13-2Z" fill="#d8b99d" />
        <path d="M94 98c10 1 18 6 25 16 8 10 10 21 7 32-4 11-15 19-28 21-11 2-22-2-29-10-9-10-12-27-7-41 6-17 17-18 32-18Z" fill="#7d5641" opacity="0.7" />

        <path d="M150 117c-1 15 4 24 18 31 14 7 32 8 46 1 16-8 20-24 14-42-7-18-26-29-49-26-13 2-27 16-29 36Z" fill="#a07a5d" opacity="0.8" />

        <path d="M93 109c-12 6-29 22-35 40-6 18 0 37 16 47 19 12 47 10 61-8 11-13 14-34 5-52-10-20-32-35-47-27Z" fill="#6d4836" opacity="0.9" />

        <path d="M50 140c-10 5-17 15-19 28-1 11 2 19 15 25 17 8 33 3 45-13 8-10 8-19 2-29-9-14-24-19-43-11Z" fill="#7b563f" opacity="0.8" />
        <path d="M164 143c10 4 17 12 19 23 2 13-3 23-17 30-17 8-34 6-47-9-10-12-10-22-2-35 10-15 29-18 47-9Z" fill="#805a3f" opacity="0.8" />

        <path d="M87 105c-19 7-32 22-38 41-7 22 0 41 18 52 19 11 46 9 62-11 17-21 15-52-10-72-15-12-23-14-32-10Z" fill="#7c5840" opacity="0.9" />

        <path d="M147 101c21 1 42 14 52 33 11 22 6 50-16 65-18 12-42 13-62 1-20-12-28-32-22-52 8-24 25-44 48-47Z" fill="#8f6a4f" opacity="0.8" />

        <g fill="#d7b08d">
          <path d="M153 98c8 4 12 12 15 21 5 17 0 31-13 35-11 4-22-1-29-13-8-13-6-30 6-39 6-5 14-7 21-4Z" opacity="0.9" />
          <path d="M114 96c-9 4-16 14-19 25-4 16 2 28 15 34 12 6 25 4 33-9 8-13 8-26 1-39-7-12-20-15-30-11Z" opacity="0.85" />
        </g>

        <ellipse cx="124" cy="120" rx="9" ry="7" fill="#f4d7b3" opacity="0.7" />
        <path d="M119 104c10-7 25-9 38-6" stroke="#d9b38a" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
        <path d="M85 118c12 2 22 7 30 17" stroke="#d8ab7d" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
      </g>
    </svg>
  );
}

function App() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

    // 🎵 Music
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showInvitation, setShowInvitation] = useState(true);
  const [sparkles, setSparkles] = useState<Array<{ id: number; x: number; y: number }>>([]);
  let sparkleId = useRef(0);

  const createSparkles = (event: React.MouseEvent<HTMLButtonElement>) => {
    const button = event.currentTarget;
    const rect = button.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const newSparkles = Array.from({ length: 12 }, () => {
      const angle = (Math.random() * Math.PI * 2);
      const distance = 50 + Math.random() * 100;
      return {
        id: sparkleId.current++,
        x: centerX,
        y: centerY,
        tx: Math.cos(angle) * distance,
        ty: Math.sin(angle) * distance,
      };
    });

    setSparkles((prev) => [...prev, ...newSparkles]);

    // Remove sparkles after animation
    setTimeout(() => {
      setSparkles((prev) => prev.filter((s) => !newSparkles.some((ns) => ns.id === s.id)));
    }, 800);
  };

  const handleOpenInvitation = (event: React.MouseEvent<HTMLButtonElement>) => {
    createSparkles(event);
    setShowInvitation(false);
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }

    setIsPlaying(!isPlaying);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const difference = WEDDING_DATE.getTime() - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor(
            (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
          ),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // ✅ Local Engagement Photos
  const engagementPhotos = [
    {
      id: 1,
      url: WSP04740,
      alt: "#KhusiKiJit",
    },
    {
      id: 2,
      url: WSP04836,
      alt: "#KhusiKiJit",
    },
    {
      id: 3,
      url: WSP04846,
      alt: "#KhusiKiJit",
    },
    {
      id: 4,
      url: WSP04872,
      alt: "#KhusiKiJit",
    },
    {
      id: 5,
      url: WSP04859,
      alt: "#KhusiKiJit",
    },
    {
      id: 6,
      url: FamilyCelebration1,
      alt: "#KhusiKiJit",
    },
    {
      id: 7,
      url: FamilyCelebration2,
      alt: "#KhusiKiJit",
    },
    {
      id: 8,
      url: WSP04948,
      alt: "#KhusiKiJit",
    },
    {
      id: 9,
      url: WSP04873,
      alt: "#KhusiKiJit",
    },
    {
      id: 10,
      url: WSP04856,
      alt: "#KhusiKiJit",
    },
    {
      id: 11,
      url: WSP04091,
      alt: "#KhusiKiJit",
    },
    {
      id: 12,
      url: ReceptionFamily1,
      alt: "#KhusiKiJit",
    },
    {
      id: 13,
      url: ReceptionFamily2,
      alt: "#KhusiKiJit",
    },
    {
      id: 14,
      url: WSP04824,
      alt: "#KhusiKiJit",
    },
  ];

  // Slider state and controls (4-up auto-sliding grid — right → left)
  const viewCount = 4;
  const slides = [...engagementPhotos, ...engagementPhotos.slice(0, viewCount)]; // appended for seamless loop
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [enableTransition, setEnableTransition] = useState(true);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [containerWidth, setContainerWidth] = useState(0);

  // measure container width
  useEffect(() => {
    const update = () => {
      setContainerWidth(containerRef.current?.clientWidth ?? 0);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const itemWidth = containerWidth ? containerWidth / viewCount : 0;
  const transitionMs = 400;

  const next = () => setCurrent((c) => c + 1);
  const prev = () => {
    // move backwards (handle seamless loop)
    if (current === 0) {
      // jump to the end item (without transition) then step back
      setEnableTransition(false);
      setCurrent(engagementPhotos.length);
      requestAnimationFrame(() => setTimeout(() => {
        setEnableTransition(true);
        setCurrent((c) => c - 1);
      }, 20));
    } else {
      setCurrent((c) => c - 1);
    }
  };

  // autoplay
  useEffect(() => {
    if (engagementPhotos.length === 0) return;
    const id = setInterval(() => {
      if (!isPaused) next();
    }, 3000);
    return () => clearInterval(id);
  }, [isPaused, engagementPhotos.length]);

  // reset when we hit appended slides for seamless loop
  useEffect(() => {
    if (current >= engagementPhotos.length) {
      const t = setTimeout(() => {
        setEnableTransition(false);
        setCurrent(0);
        // restore transition next tick
        requestAnimationFrame(() => setTimeout(() => setEnableTransition(true), 20));
      }, transitionMs + 20);
      return () => clearTimeout(t);
    }
  }, [current, engagementPhotos.length]);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#fff8ed] text-[#3e1720]">
      {/* Music */}
      <audio ref={audioRef} loop preload="none">
        <source src={weddingMusic} type="audio/mp3" />
      </audio>

      {/* Sparkles */}
      {sparkles.map((sparkle: any) => (
        <div
          key={sparkle.id}
          className="sparkle"
          style={{
            '--tx': `${sparkle.tx}px`,
            '--ty': `${sparkle.ty}px`,
            left: `${sparkle.x}px`,
            top: `${sparkle.y}px`,
          } as any}
        >
          <div className="h-2 w-2 rounded-full bg-[#f6cf73] shadow-lg" />
        </div>
      ))}

      {showInvitation && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#3e1720]/85 px-6 backdrop-blur-sm">
          <div className="w-full max-w-md border-2 border-[#e8b655] bg-[#fff3dc] p-3 shadow-[0_30px_60px_rgba(62,23,32,0.4)]">
            <div className="border border-[#c58a36]/70 px-8 py-12 text-center">
              <div aria-hidden="true" className="mx-auto flex h-20 w-24 items-center justify-center border-2 border-[#9a2638] bg-[#fffaf0] shadow-[6px_6px_0_#d9b873]">
                <MailOpen className="h-10 w-10 text-[#9a2638]" />
              </div>
              <p className="mt-8 text-xs font-medium uppercase tracking-[0.24em] text-[#9a2638]">A special invitation</p>
              <h2 className="mt-3 font-serif text-5xl text-[#7c1f32]">You&apos;re Invited</h2>
              <div aria-hidden="true" className="my-6 flex items-center justify-center gap-3 text-[#b7742c]">
                <span className="h-px w-12 bg-current" />
                <Heart className="h-4 w-4" fill="currentColor" />
                <span className="h-px w-12 bg-current" />
              </div>
              <p className="font-serif text-2xl text-[#8f4b2d]">Jitesh &amp; Khushbu</p>
              <button
                type="button"
                onClick={handleOpenInvitation}
                className="gold-button mt-8 rounded-full border border-[#9a2638] px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#fff8ed] focus:outline-none focus:ring-2 focus:ring-[#c58a36] focus:ring-offset-2"
              >
                Open Invitation
              </button>
            </div>
          </div>
        </div>
      )}

      <button
        onClick={toggleMusic}
        type="button"
        aria-label={isPlaying ? "Pause music" : "Play music"}
        className="fixed right-5 top-5 z-50 inline-flex h-11 items-center gap-2 rounded-full border border-[#f6d18a] bg-[#fff8ed]/95 px-4 text-sm font-medium text-[#7c1f32] shadow-lg backdrop-blur transition hover:bg-white"
      >
        {isPlaying ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
        {isPlaying ? "Music On" : "Play Music"}
      </button>

      <div className="relative">
        <section className="relative isolate overflow-hidden border-y-4 border-[#9a2638] bg-[radial-gradient(circle_at_top,_rgba(249,202,111,0.24),_rgba(255,243,220,0.96)_25%,_rgba(255,248,237,1)_100%)] px-6 pb-20 pt-28 text-[#5d1a28] shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_20px_40px_rgba(62,23,32,0.08)] md:pb-24 md:pt-32">
          <div className="pointer-events-none absolute inset-3 border border-[#d9a950]/70" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-0 flex justify-center">
            <div className="mt-0 w-full max-w-5xl border-y border-[#c58a36] bg-[#9a2638] py-1.5 shadow-sm" />
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[0.7rem] z-0 flex justify-center px-0">
            <div className="flex w-full items-center justify-center gap-[0px] overflow-hidden">
              {Array.from({ length: 16 }).map((_, index) => (
                <img
                  key={index}
                  src={MarigoldToran}
                  alt=""
                  className="h-7 w-auto shrink-0 object-contain opacity-100 sm:h-8"
                />
              ))}
            </div>
          </div>
          <div className="relative z-10 mx-auto mb-10 text-center">
            <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-[#d9b873] bg-[#fffaf0]/80 px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.28em] text-[#9a2638] shadow-sm">
              <Heart className="h-3 w-3 text-[#b7742c]" fill="currentColor" />
              <span>Wedding Invitation</span>
            </div>
            <p className="font-serif text-xl text-[#9a2638] md:text-2xl">ॐ || Shubh Vivah || 卐</p>
            <p className="mt-2 font-serif text-lg text-[#8f4b2d] md:text-xl">ॐ श्री गणेशाय नमः || ॐ हं हनुमते नमः</p>
            <div className="mt-4 flex items-center justify-center gap-3">
              <span className="h-px w-12 bg-[#c58a36]" />
              <Heart className="h-5 w-5 text-[#b7742c]" fill="currentColor" />
              <span className="h-px w-12 bg-[#c58a36]" />
            </div>
          </div>
          <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[0.9fr_0.55fr_0.9fr] lg:gap-8">
            <div className="text-center lg:text-left animate-fade-in">
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-[#9a2638]">Together with their families</p>
              <h1 className="font-serif text-6xl leading-[0.82] text-[#7c1f32] sm:text-7xl md:text-8xl">
                Jitesh <span className="block py-3 text-4xl text-[#b7742c] sm:text-5xl">&</span> Khushbu
              </h1>
              <p className="mx-auto mt-8 max-w-md text-base leading-relaxed text-[#6e3a2d] lg:mx-0 md:text-lg">
                Request the honour of your presence as they begin their forever together.
              </p>
              <img
                src={Ganeshji}
                alt="Lord Ganesha"
                className="mx-auto mt-8 h-44 w-44 object-contain drop-shadow-[0_10px_12px_rgba(91,37,22,0.25)] lg:hidden"
              />
            </div>
            <div className="hidden items-center justify-center lg:flex">
              <img
                src={Ganeshji}
                alt="Lord Ganesha"
                className="w-full max-w-60 object-contain drop-shadow-[0_12px_14px_rgba(91,37,22,0.3)]"
              />
            </div>
            <div className="relative mx-auto flex w-full max-w-md items-center justify-center lg:max-w-[26rem] lg:pt-2">
              <div className="absolute -inset-2 border border-[#b7742c]/70" />
              <div className="relative w-full overflow-hidden border-4 border-[#fff9ec] bg-[#fff9ec] shadow-[0_18px_30px_rgba(91,37,22,0.18)]">
                <img
                  src={WSP04740}
                  alt="Jitesh and Khushbu"
                  decoding="async"
                  className="relative aspect-[3/2] w-full object-cover object-center"
                />
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-[#3e1720]/70 px-5 py-4 text-center font-serif text-xl text-[#fff8ed] backdrop-blur-sm">A celebration of love, laughter and forever</div>
            </div>
          </div>
          <div className="relative z-10">
            <WeddingDateScratchCard />
          </div>
        </section>

        <section className="border-y border-[#efd9ad] bg-[#fff2d8] px-6 py-9">
          <div className="mx-auto max-w-4xl">
            <div className="mb-5 flex items-center justify-center gap-3 text-[#a83d32]">
              <span className="h-px w-10 bg-[#d9973a]" />
              <Music2 className="h-4 w-4" />
              <span className="h-px w-10 bg-[#d9973a]" />
            </div>
            <div className="grid grid-cols-2 gap-3 text-center sm:grid-cols-4 sm:gap-4">
              {[
                { value: timeLeft.days, label: "Days" },
                { value: timeLeft.hours, label: "Hours" },
                { value: timeLeft.minutes, label: "Minutes" },
                { value: timeLeft.seconds, label: "Seconds" },
              ].map((item, index) => (
                <div
                  key={index}
                  className="countdown-card rounded-2xl border border-[#e6c986] px-3 py-5"
                >
                  <div className="font-serif text-3xl text-[#8e2636] sm:text-4xl">{item.value}</div>
                  <div className="mt-2 text-[10px] font-medium uppercase tracking-[0.18em] text-[#9c7040]">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="invitation-floral-frame relative overflow-hidden px-6 pb-40 pt-20 sm:pb-28">
          <div aria-hidden="true" className="story-road absolute inset-x-0 bottom-0 h-16" />
          {/* Bride Photo - Clean */}
          <div className="pointer-events-none absolute bottom-12 -left-6 z-10">
            <div className="relative inline-block transform -rotate-1 hover:rotate-0 transition-all duration-300">
              <img 
                src={Bride} 
                alt="Beautiful bride wedding photo" 
                className="w-60 sm:w-80 h-auto object-cover" 
                style={{
                  filter: 'drop-shadow(0 8px 16px rgba(91, 37, 22, 0.25))',
                }}
              />
            </div>
          </div>
          <img src={WeddingCar} alt="" aria-hidden="true" className="pointer-events-none absolute bottom-3 right-2 z-10 w-28 drop-shadow-[0_6px_8px_rgba(0,0,0,0.35)] sm:right-6 sm:w-40" />
          <div className="story-card relative z-10 mx-auto max-w-4xl rounded-[2rem] border border-[#e7c98c] px-6 py-8 text-center sm:px-10 sm:py-10">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-[#b16a39]">Our story</p>
            <h2 className="mb-8 font-serif text-5xl text-[#7c1f32] md:text-6xl">
              Our Story
            </h2>

            <div className="space-y-6 text-lg leading-relaxed text-[#653c35]">
              <p>
                Two hearts, two souls, united by love and destiny. What began as
                a beautiful friendship blossomed into an eternal bond that we now
                celebrate with you, our cherished family and friends.
              </p>
              <p>
                Every love story is special, but ours is our favorite. From the
                first glance to this moment, every step has led us to this
                beautiful day where we begin our forever together.
              </p>
            </div>
          </div>
        </section>

        {/* Wedding Events */}
        <section className="invitation-floral-frame relative overflow-hidden bg-[#f9e8c8] px-6 py-20 indian-pattern-light">
          <div className="max-w-5xl mx-auto">
            <p className="mb-3 text-center text-xs font-medium uppercase tracking-[0.2em] text-[#b16a39]">Save the dates</p>
            <h2 className="font-serif text-5xl md:text-6xl text-[#7c1f32] mb-12 text-center">
              Wedding Events
            </h2>

            <div className="grid gap-8 md:grid-cols-2">
              {/* Khata Matkor */}
              <div className="event-card-ornate soft-card relative border border-[#d6a64d] p-7 shadow-[8px_8px_0_#d9b873] transition duration-300 hover:-translate-y-1 hover:shadow-[12px_12px_0_#d9b873]">
                <div className="mb-5 flex items-center justify-center">
                  <img src={Sangeet} alt="" aria-hidden="true" className="h-20 w-24 object-contain drop-shadow-[0_5px_6px_rgba(91,37,22,0.2)]" />
                </div>
                    <h3 className="font-serif text-3xl text-[#7c1f32] text-center">Khata Matkor</h3>
                <div aria-hidden="true" className="event-card-ornament mb-5" />
                <div className="space-y-3 text-[#653c35]">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-[#b16a39] mt-1 flex-shrink-0" />
                    <span>Sunday, Jan 23, 2027</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#b16a39] mt-1 flex-shrink-0" />
                        <span>
                          Malahi Mishrawilliya <br />
                          Near High School <br />
                          East Champaran, Bihar
                        </span>
                  </div>
                </div>
              </div>

              {/* Hanuman Aradhana */}
              <div className="event-card-ornate event-card-ornate-dark relative border border-[#d6a64d] bg-[#7c1f32] p-7 text-[#fff8ed] shadow-[8px_8px_0_#d9b873] transition duration-300 hover:-translate-y-1 hover:shadow-[12px_12px_0_#d9b873]">
                <div className="mb-5 flex items-center justify-center">
                  <img src={Hanuman} alt="Lord Hanuman" className="h-20 w-24 object-contain drop-shadow-[0_5px_6px_rgba(0,0,0,0.3)]" />
                </div>
                <h3 className="font-serif text-3xl text-[#f6cf73] text-center">Hanuman Aradhana</h3>
                <div aria-hidden="true" className="event-card-ornament event-card-ornament-light mb-5" />
                <div className="space-y-3 text-[#ffe8d1]">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-[#f6cf73] mt-1 flex-shrink-0" />
                    <span>Sunday, Jan 23, 2027</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#f6cf73] mt-1 flex-shrink-0" />
                    <span>
                      Malahi Mishrawilliya <br />
                      Near High School <br />
                      East Champaran, Bihar
                    </span>
                  </div>
                </div>
              </div>

              {/* Ceremony */}
              <div className="event-card-ornate soft-card relative border border-[#d6a64d] p-7 shadow-[8px_8px_0_#d9b873] transition duration-300 hover:-translate-y-1 hover:shadow-[12px_12px_0_#d9b873]">
                <div className="mb-5 flex items-center justify-center">
                  <img src={WeddingFire} alt="Sacred wedding fire" className="h-20 w-20 object-contain drop-shadow-[0_5px_5px_rgba(123,48,25,0.2)]" />
                </div>
                <h3 className="font-serif text-3xl text-[#7c1f32] text-center">Wedding Ceremony</h3>
                <div aria-hidden="true" className="event-card-ornament mb-5" />
                <div className="space-y-3 text-[#653c35]">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-[#b16a39] mt-1 flex-shrink-0" />
                    <span>{WEDDING_DATE_LABEL}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#b16a39] mt-1 flex-shrink-0" />
                    <span>4:00 PM - 6:00 PM</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#b16a39] mt-1 flex-shrink-0" />
                        <span>Tatanagar, Jharkhand</span>
                  </div>
                </div>
              </div>

              {/* Reception */}
              <div className="event-card-ornate event-card-ornate-dark relative border border-[#d6a64d] bg-[#7c1f32] p-7 text-[#fff8ed] shadow-[8px_8px_0_#d9b873] transition duration-300 hover:-translate-y-1 hover:shadow-[12px_12px_0_#d9b873]">
                <div className="mb-5 flex items-center justify-center">
                  <img src={Reception} alt="" aria-hidden="true" className="h-20 w-20 object-contain drop-shadow-[0_5px_6px_rgba(0,0,0,0.3)]" />
                </div>
                <h3 className="font-serif text-3xl text-[#f6cf73] text-center">Reception</h3>
                <div aria-hidden="true" className="event-card-ornament event-card-ornament-light mb-5" />
                <div className="space-y-3 text-[#ffe8d1]">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-[#f6cf73] mt-1 flex-shrink-0" />
                    <span>Wednesday, Jan 29, 2027</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#f6cf73] mt-1 flex-shrink-0" />
                    <span>5:00 PM - 11:00 PM</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#f6cf73] mt-1 flex-shrink-0" />
                    <span>
                      Malahi Mishrwalliya <br />
                      Near High School <br />
                      East Champaran, Bihar
                    </span>
                  </div>
                </div>
              </div>

              <div className="event-card-ornate relative border border-[#d6a64d] bg-[#fffaf0] p-7 text-center shadow-[8px_8px_0_#d9b873] md:col-span-2">
                <div className="mb-5 flex items-center justify-center">
                  <div className="flex h-16 w-16 items-center justify-center border border-[#e6c986] bg-[#f9e8c8] rotate-45">
                    <Car className="h-7 w-7 -rotate-45 text-[#a83d32]" />
                  </div>
                </div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#b16a39]">Baraat Journey</p>
                <h3 className="mt-2 font-serif text-3xl text-[#7c1f32]">East Champaran to Tatanagar</h3>
                <div aria-hidden="true" className="event-card-ornament mb-5" />
                <div className="mx-auto grid max-w-2xl items-center gap-4 text-[#653c35] sm:grid-cols-[1fr_auto_1fr]">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#b16a39]">Baraat starts from</p>
                    <p className="mt-1 font-serif text-xl text-[#7c1f32]">Malahi Mishrawilliya, East Champaran</p>
                  </div>
                  <div aria-hidden="true" className="flex items-center justify-center gap-2 text-[#b7742c]">
                    <span className="h-px w-8 bg-current" />
                    <Car className="h-5 w-5" />
                    <span className="h-px w-8 bg-current" />
                  </div>
                  <div>
                    <img src={Mandap} alt="Wedding mandap" className="mx-auto mb-1 h-16 w-20 object-contain drop-shadow-[0_4px_5px_rgba(123,48,25,0.2)]" />
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#b16a39]">Destination</p>
                    <p className="mt-1 font-serif text-xl text-[#7c1f32]">Tatanagar, Jharkhand</p>
                  </div>
                </div>
                <a
                  href="https://www.google.com/maps/dir/?api=1&origin=Malahi+Mishrawilliya%2C+East+Champaran%2C+Bihar&destination=Tatanagar%2C+Jharkhand"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 border border-[#9a2638] bg-[#7c1f32] px-5 py-2.5 text-sm font-medium text-[#fff8ed] transition hover:bg-[#943047]"
                >
                  <MapPin className="h-4 w-4 text-[#f6cf73]" />
                  View Route
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Photo Gallery — colorful 4-up auto-sliding grid */}
        <section className="invitation-floral-frame relative overflow-hidden bg-[#fff8ed] px-6 py-20">
          <div className="max-w-6xl mx-auto">
            <p className="mb-3 text-center text-xs font-medium uppercase tracking-[0.2em] text-[#b16a39]">Captured in love</p>
            <h2 className="font-serif text-5xl md:text-6xl text-center text-[#7c1f32] mb-10">
              Engagement Glimpses
            </h2>

            <div
              ref={containerRef}
              className="relative overflow-hidden border border-[#e6c986] bg-[#f9e8c8] p-2"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              {/* track */}
              <div
                className="flex"
                style={{
                  transform: containerWidth ? `translateX(-${current * itemWidth}px)` : undefined,
                  transition: enableTransition ? `transform ${transitionMs}ms ease` : "none",
                }}
              >
                {slides.map((photo, i) => (
                  <div
                    key={`${photo.id}-${i}`}
                    className="p-2"
                    style={{ flex: `0 0 ${itemWidth ? `${itemWidth}px` : `calc(100%/${viewCount})`}` }}
                  >
                    <div className="group relative overflow-hidden shadow-lg transition-all duration-300 ring-1 ring-transparent hover:ring-[#a83d32]">
                      <img
                        src={photo.url}
                        alt={photo.alt}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#3e1720]/50 via-transparent to-transparent opacity-80"></div>
                      <div className="absolute left-3 bottom-3 border border-[#f6cf73]/60 bg-[#7c1f32]/90 px-3 py-1 text-xs font-medium text-[#fff8ed] shadow">
                        {photo.alt}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Prev / Next */}
              <button
                onClick={prev}
                aria-label="Previous"
                className="absolute left-4 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#fff8ed] text-[#7c1f32] shadow-lg ring-1 ring-[#e6c986] hover:bg-white"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <button
                onClick={next}
                aria-label="Next"
                className="absolute right-4 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#fff8ed] text-[#7c1f32] shadow-lg ring-1 ring-[#e6c986] hover:bg-white"
              >
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="relative isolate overflow-hidden bg-[#3e1720] px-6 py-14 text-center text-[#fff8ed]">
          <div className="pointer-events-none absolute bottom-0 left-0 z-0 block aspect-[4/3] w-24 sm:left-2 sm:w-36 lg:left-5 lg:w-44">
            <ElephantIllustration mirrored />
            <img src={Elephant} alt="" aria-hidden="true" className="footer-elephant absolute inset-0 h-full w-full scale-x-[-1] object-contain" />
          </div>
          <div className="pointer-events-none absolute bottom-0 right-0 z-0 block aspect-[4/3] w-24 sm:right-2 sm:w-36 lg:right-5 lg:w-44">
            <ElephantIllustration />
            <img src={Elephant} alt="" aria-hidden="true" className="footer-elephant absolute inset-0 h-full w-full object-contain" />
          </div>
          <div className="relative z-10">
            <div aria-hidden="true" className="mb-5 flex items-center justify-center gap-3 text-[#e8b655]">
              <span className="h-px w-16 bg-[#e8b655]/70" />
              <span className="h-3 w-3 rotate-45 border border-[#e8b655]" />
              <span className="h-px w-16 bg-[#e8b655]/70" />
            </div>
            <Heart className="mx-auto mb-4 h-10 w-10 text-[#e8b655]" fill="currentColor" />
            <p className="font-serif text-3xl text-[#f6cf73]">We can't wait to celebrate with you!</p>
            <p className="mt-3 text-[#ffe8d1]">Built with love by Jitesh</p>
            <p className="mt-3 text-[#ffe8d1]">Call: <a href="tel:+91821020570" className="text-[#f6cf73] hover:underline">+91 82102 0570</a></p>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
