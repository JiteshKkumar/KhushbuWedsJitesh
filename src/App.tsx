import { useState, useEffect, useRef, useId } from "react";
import { Calendar, Car, Clock, Heart, MailOpen, MapPin, Volume2, VolumeX, X } from "lucide-react";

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
import Bride from "./Images/optimized/bride.png";
import MarigoldToran from "./Images/optimized/marigold_toran.png";

const WEDDING_DATE = new Date("2027-01-25T16:00:00");
const WEDDING_DATE_LABEL = WEDDING_DATE.toLocaleDateString("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric",
});

function InvitationWelcome() {
  const [isOpen, setIsOpen] = useState(false);

  if (isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#3E1720]/85 px-6">
      <div className="w-full max-w-md rounded-3xl border border-[#D6B56E]/80 bg-[#F8F6F0] p-3 shadow-[0_30px_60px_rgba(62,23,32,0.24)]">
        <div className="rounded-2xl border border-[#B99A63]/50 px-8 py-12 text-center">
          <div aria-hidden="true" className="mx-auto flex h-20 w-24 items-center justify-center rounded-2xl border border-[#A65F65]/60 bg-[#FDFBF6] shadow-[0_10px_24px_rgba(62,23,32,0.1)]">
            <MailOpen className="h-10 w-10 text-[#A65F65]" />
          </div>
          <p className="mt-8 text-xs font-medium uppercase tracking-[0.24em] text-[#A65F65]">A special invitation</p>
          <h2 className="mt-3 font-serif text-5xl text-[#7C1F32]">You&apos;re Invited</h2>
          <div aria-hidden="true" className="my-6 flex items-center justify-center gap-3 text-[#A4824F]">
            <span className="h-px w-12 bg-current" />
            <Heart className="h-4 w-4" fill="currentColor" />
            <span className="h-px w-12 bg-current" />
          </div>
          <p className="font-serif text-2xl text-[#806C50]">Jitesh &amp; Khushbu</p>
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="invitation-open-button mt-8 rounded-full border border-[#A65F65] px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#F8F6F0] focus:outline-none focus:ring-2 focus:ring-[#B99A63] focus:ring-offset-2"
          >
            Open Invitation
          </button>
        </div>
      </div>
    </div>
  );
}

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

      context.fillStyle = "#7C1F32";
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
      <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-[#A65F65]">
        A little date surprise
      </p>
      <div className="relative h-28 overflow-hidden rounded-xl border-2 border-[#B99A63] bg-[#FDFBF6] shadow-[0_10px_24px_rgba(62,23,32,0.1)]">
        <div
          aria-hidden={!isRevealed}
          aria-live="polite"
          className="flex h-full flex-col items-center justify-center px-4 text-[#7C1F32]"
        >
          <Calendar className="mb-1 h-5 w-5 text-[#A4824F]" />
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
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#3E1720]/75 px-5 py-8 backdrop-blur-sm"
          onClick={() => setShowPopup(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="wedding-date-popup-title"
            className="relative w-full max-w-md border-2 border-[#B99A63] bg-[#F8F6F0] p-3 text-center shadow-[0_30px_70px_rgba(0,0,0,0.35)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="border border-[#B99A63]/70 px-6 py-10 sm:px-10">
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close wedding date popup"
                onClick={() => setShowPopup(false)}
                className="absolute right-6 top-6 rounded-full p-2 text-[#7C1F32] transition hover:bg-[#EAE4D9] focus:outline-none focus:ring-2 focus:ring-[#B99A63]"
              >
                <X className="h-5 w-5" />
              </button>
              <Heart className="mx-auto mb-4 h-8 w-8 text-[#A4824F]" fill="currentColor" />
              <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#A65F65]">
                Save the date
              </p>
              <h2
                id="wedding-date-popup-title"
                className="mt-3 font-serif text-4xl text-[#7C1F32] sm:text-5xl"
              >
                Jitesh &amp; Khushbu
              </h2>
              <div className="my-5 flex items-center justify-center gap-3 text-[#A4824F]">
                <span className="h-px w-10 bg-current" />
                <Calendar className="h-5 w-5" />
                <span className="h-px w-10 bg-current" />
              </div>
              <p className="font-serif text-2xl font-semibold text-[#8D4C55]">
                {WEDDING_DATE_LABEL}
              </p>
              <p className="mt-3 text-sm text-[#6E3A2D]">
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

  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }

    setIsPlaying(!isPlaying);
  };

  const handleHeroPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch") return;

    const bounds = event.currentTarget.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;

    const horizontalOffset = (event.clientX - bounds.left) / bounds.width - 0.5;
    const verticalOffset = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty("--hero-rotate-x", `${-verticalOffset * 4}deg`);
    event.currentTarget.style.setProperty("--hero-rotate-y", `${horizontalOffset * 6}deg`);
  };

  const resetHeroPointer = (event: React.PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty("--hero-rotate-x", "0deg");
    event.currentTarget.style.setProperty("--hero-rotate-y", "0deg");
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

  const [currentPhoto, setCurrentPhoto] = useState(0);
  const [isGalleryPaused, setIsGalleryPaused] = useState(false);
  const [enableGalleryTransition, setEnableGalleryTransition] = useState(true);
  const galleryRef = useRef<HTMLDivElement | null>(null);
  const [galleryWidth, setGalleryWidth] = useState(0);
  const [galleryVisibleCount, setGalleryVisibleCount] = useState(2);
  const gallerySlides = [...engagementPhotos, ...engagementPhotos.slice(0, galleryVisibleCount)];
  const galleryTransitionMs = 400;

  useEffect(() => {
    const gallery = galleryRef.current;
    if (!gallery) return;

    const observer = new ResizeObserver(([entry]) => {
      const width = entry.contentRect.width;
      setGalleryWidth(width);
      setGalleryVisibleCount(width >= 1024 ? 4 : width >= 640 ? 3 : 2);
    });

    observer.observe(gallery);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isGalleryPaused || engagementPhotos.length === 0) return;

    const timer = setInterval(() => {
      setCurrentPhoto((current) => current + 1);
    }, 3000);

    return () => clearInterval(timer);
  }, [isGalleryPaused, engagementPhotos.length]);

  useEffect(() => {
    if (currentPhoto < engagementPhotos.length) return;

    const timer = setTimeout(() => {
      setEnableGalleryTransition(false);
      setCurrentPhoto(0);
      requestAnimationFrame(() => {
        setTimeout(() => setEnableGalleryTransition(true), 20);
      });
    }, galleryTransitionMs);

    return () => clearTimeout(timer);
  }, [currentPhoto, engagementPhotos.length]);

  const galleryItemWidth = galleryVisibleCount ? galleryWidth / galleryVisibleCount : 0;

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F8F6F0] text-[#3E1720]">
      {/* Music */}
      <audio ref={audioRef} loop preload="none">
        <source src={weddingMusic} type="audio/mp3" />
      </audio>

      <InvitationWelcome />

      <button
        onClick={toggleMusic}
        type="button"
        aria-label={isPlaying ? "Pause music" : "Play music"}
        className="fixed right-5 top-5 z-50 inline-flex h-11 items-center gap-2 rounded-full border border-[#D6B56E] bg-[#F8F6F0]/95 px-4 text-sm font-medium text-[#7C1F32] shadow-lg backdrop-blur transition hover:bg-white"
      >
        {isPlaying ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
        {isPlaying ? "Music On" : "Play Music"}
      </button>

      <div className="relative">
        <section
          className="hero-depth-section relative isolate overflow-hidden border-y border-[#B99A63]/80 bg-[radial-gradient(circle_at_top,_rgba(214,181,110,0.12),_rgba(248,246,240,0.96)_25%,_rgba(248,246,240,1)_100%)] px-6 pb-20 pt-28 text-[#3E1720] shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_20px_40px_rgba(62,23,32,0.08)] md:pb-24 md:pt-32"
          onPointerLeave={resetHeroPointer}
          onPointerMove={handleHeroPointerMove}
        >
          <div className="pointer-events-none absolute inset-3 border border-[#D6B56E]/70" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-0 flex justify-center">
            <div className="mt-0 w-full max-w-5xl border-y border-[#B99A63] bg-[#A65F65] py-1.5 shadow-sm" />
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
            <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-[#D5BD83] bg-[#FDFBF6]/80 px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.28em] text-[#A65F65] shadow-sm">
              <Heart className="h-3 w-3 text-[#A4824F]" fill="currentColor" />
              <span>Wedding Invitation</span>
            </div>
            <p className="font-serif text-xl text-[#A65F65] md:text-2xl">ॐ || Shubh Vivah || 卐</p>
            <p className="mt-2 font-serif text-lg text-[#806C50] md:text-xl">ॐ श्री गणेशाय नमः || ॐ हं हनुमते नमः</p>
            <div className="mt-4 flex items-center justify-center gap-3">
              <span className="h-px w-12 bg-[#B99A63]" />
              <Heart className="h-5 w-5 text-[#A4824F]" fill="currentColor" />
              <span className="h-px w-12 bg-[#B99A63]" />
            </div>
          </div>
          <div className="hero-depth-layout relative z-10 mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[0.9fr_0.55fr_0.9fr] lg:gap-8">
            <div className="text-center lg:text-left animate-fade-in">
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-[#A65F65]">Together with their families</p>
              <h1 className="font-serif text-6xl leading-[0.82] text-[#7C1F32] sm:text-7xl md:text-8xl">
                Jitesh <span className="block py-3 text-4xl text-[#A4824F] sm:text-5xl">&</span> Khushbu
              </h1>
              <p className="mx-auto mt-8 max-w-md text-base leading-relaxed text-[#6E3A2D] lg:mx-0 md:text-lg">
                Request the honour of your presence as they begin their forever together.
              </p>
              <div className="hero-depth-shrine hero-depth-shrine-mobile mx-auto mt-8 lg:hidden">
                <img
                  src={Ganeshji}
                  alt="Lord Ganesha"
                  className="hero-depth-art h-full w-full object-contain drop-shadow-[0_10px_12px_rgba(62,23,32,0.18)]"
                />
              </div>
            </div>
            <div className="hero-depth-shrine hidden items-center justify-center lg:flex">
              <img
                src={Ganeshji}
                alt="Lord Ganesha"
                className="hero-depth-art w-full max-w-60 object-contain drop-shadow-[0_12px_14px_rgba(62,23,32,0.2)]"
              />
            </div>
            <div className="hero-depth-photo relative mx-auto flex w-full max-w-md items-center justify-center lg:max-w-[26rem] lg:pt-2">
              <div className="absolute -inset-2 rounded-2xl border border-[#A4824F]/70" />
              <div className="hero-depth-photo-frame relative w-full overflow-hidden rounded-2xl border-4 border-[#FDFBF6] bg-[#FDFBF6] shadow-[0_18px_30px_rgba(62,23,32,0.16)]">
                <img
                  src={WSP04740}
                  alt="Jitesh and Khushbu"
                  decoding="async"
                  className="hero-depth-photo-image relative aspect-[3/2] w-full object-cover object-center"
                />
                <div className="hero-depth-photo-caption absolute bottom-0 left-0 right-0 bg-[#3E1720]/70 px-5 py-4 text-center font-serif text-xl text-[#F8F6F0] backdrop-blur-sm">A celebration of love, laughter and forever</div>
              </div>
            </div>
          </div>
          <div className="relative z-10">
            <WeddingDateScratchCard />
          </div>
        </section>

        <section className="border-y border-[#DCD3C1] bg-[#F1EEE7] px-6 py-10 sm:py-12">
          <div className="mx-auto max-w-4xl">
            <div className="mb-6 text-center">
              <div className="mb-2 flex items-center justify-center gap-3 text-[#A4824F]">
                <span className="h-px w-10 bg-current" />
                <Calendar className="h-4 w-4" />
                <span className="h-px w-10 bg-current" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#92774F]">Counting down to forever</p>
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
                  className="countdown-card rounded-2xl border border-[#DCD3C1] px-3 py-5"
                >
                  <div className="font-serif text-3xl text-[#7C1F32] sm:text-4xl">{item.value}</div>
                  <div className="mt-2 text-[10px] font-medium uppercase tracking-[0.18em] text-[#92774F]">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="relative overflow-hidden bg-[#F1EEE7] px-6 py-16 sm:py-24">
          <div className="story-card mx-auto grid max-w-5xl items-center gap-8 rounded-3xl border border-[#DCD3C1] p-5 sm:p-8 md:grid-cols-[0.8fr_1.2fr] md:gap-12 md:p-12">
            <div className="relative mx-auto flex min-h-64 w-full max-w-xs items-end justify-center overflow-hidden rounded-2xl bg-[#EAE4D9] px-5 pt-6 sm:min-h-80 md:min-h-[25rem]">
              <div aria-hidden="true" className="absolute left-1/2 top-8 h-48 w-48 -translate-x-1/2 rounded-full bg-[#A65F65]/10" />
              <img
                src={Bride}
                alt="Bride in traditional wedding attire"
                className="relative z-10 max-h-[25rem] w-auto max-w-full object-contain drop-shadow-[0_12px_18px_rgba(62,23,32,0.16)]"
              />
            </div>
            <div className="py-2 text-center md:text-left">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#92774F]">Our story</p>
              <h2 className="mb-6 font-serif text-5xl text-[#7C1F32] md:text-6xl">
                A story written in love
              </h2>
              <div aria-hidden="true" className="mx-auto mb-6 flex items-center justify-center gap-3 text-[#A4824F] md:mx-0 md:justify-start">
                <span className="h-px w-12 bg-current" />
                <Heart className="h-4 w-4" fill="currentColor" />
                <span className="h-px w-12 bg-current" />
              </div>
              <div className="space-y-5 text-base leading-relaxed text-[#653C35] sm:text-lg">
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
          </div>
        </section>

        {/* Wedding Events */}
        <section className="invitation-floral-frame relative overflow-hidden bg-[#F1EEE7] px-6 py-20 indian-pattern-light">
          <div className="max-w-5xl mx-auto">
            <p className="mb-3 text-center text-xs font-medium uppercase tracking-[0.2em] text-[#92774F]">Save the dates</p>
            <h2 className="font-serif text-5xl md:text-6xl text-[#7C1F32] mb-4 text-center">
              Wedding Events
            </h2>
            <img
              src={MarigoldToran}
              alt=""
              aria-hidden="true"
              className="mx-auto mb-10 h-16 w-36 object-contain drop-shadow-sm"
            />

            <div className="grid gap-8 md:grid-cols-2">
              {/* Khata Matkor */}
              <div className="event-card-ornate soft-card relative rounded-3xl border border-[#DCD3C1] p-7 shadow-[0_16px_38px_rgba(62,23,32,0.08)] transition duration-300 hover:shadow-[0_24px_48px_rgba(62,23,32,0.14)]">
                <div className="mb-5 flex items-center justify-center">
                  <img src={Sangeet} alt="" aria-hidden="true" className="h-20 w-24 object-contain drop-shadow-[0_5px_6px_rgba(62,23,32,0.14)]" />
                </div>
                    <h3 className="font-serif text-3xl text-[#7C1F32] text-center">Khata Matkor</h3>
                <div aria-hidden="true" className="event-card-ornament mb-5" />
                <div className="space-y-3 text-[#653C35]">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-[#92774F] mt-1 flex-shrink-0" />
                    <span>Sunday, Jan 23, 2027</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#92774F] mt-1 flex-shrink-0" />
                        <span>
                          Malahi Mishrawilliya <br />
                          Near High School <br />
                          East Champaran, Bihar
                        </span>
                  </div>
                </div>
              </div>

              {/* Hanuman Aradhana */}
              <div className="event-card-ornate event-card-ornate-dark relative rounded-3xl border border-[#B99A63]/70 bg-[#7C1F32] p-7 text-[#F8F6F0] shadow-[0_16px_38px_rgba(62,23,32,0.18)] transition duration-300 hover:shadow-[0_24px_48px_rgba(62,23,32,0.26)]">
                <div className="mb-5 flex items-center justify-center">
                  <img src={Hanuman} alt="Lord Hanuman" className="h-20 w-24 object-contain drop-shadow-[0_5px_6px_rgba(0,0,0,0.3)]" />
                </div>
                <h3 className="font-serif text-3xl text-[#D6B56E] text-center">Hanuman Aradhana</h3>
                <div aria-hidden="true" className="event-card-ornament event-card-ornament-light mb-5" />
                <div className="space-y-3 text-[#F1EEE7]">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-[#D6B56E] mt-1 flex-shrink-0" />
                    <span>Sunday, Jan 23, 2027</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#D6B56E] mt-1 flex-shrink-0" />
                    <span>
                      Malahi Mishrawilliya <br />
                      Near High School <br />
                      East Champaran, Bihar
                    </span>
                  </div>
                </div>
              </div>

              {/* Ceremony */}
              <div className="event-card-ornate event-card-ornate-dark relative rounded-3xl border border-[#B99A63]/70 bg-[#7C1F32] p-7 text-[#F8F6F0] shadow-[0_16px_38px_rgba(62,23,32,0.18)] transition duration-300 hover:shadow-[0_24px_48px_rgba(62,23,32,0.26)]">
                <div className="mb-5 flex items-center justify-center">
                  <img src={WeddingFire} alt="Sacred wedding fire" className="h-20 w-20 object-contain drop-shadow-[0_5px_5px_rgba(62,23,32,0.14)]" />
                </div>
                <h3 className="font-serif text-3xl text-[#D6B56E] text-center">Wedding Ceremony</h3>
                <div aria-hidden="true" className="event-card-ornament event-card-ornament-light mb-5" />
                <div className="space-y-3 text-[#F1EEE7]">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-[#D6B56E] mt-1 flex-shrink-0" />
                    <span>{WEDDING_DATE_LABEL}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#D6B56E] mt-1 flex-shrink-0" />
                    <span>4:00 PM - 6:00 PM</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#D6B56E] mt-1 flex-shrink-0" />
                    <a
                      href="https://share.google/CIedYAS3L6EJvAA1A"
                      target="_blank"
                      rel="noreferrer"
                      className="underline decoration-[#D6B56E] underline-offset-4 hover:text-[#D6B56E]"
                    >
                      The Mathura Palace, Tatanagar, Jharkhand
                    </a>
                  </div>
                </div>
              </div>

              {/* Reception */}
              <div className="event-card-ornate soft-card relative rounded-3xl border border-[#DCD3C1] p-7 shadow-[0_16px_38px_rgba(62,23,32,0.08)] transition duration-300 hover:shadow-[0_24px_48px_rgba(62,23,32,0.14)]">
                <div className="mb-5 flex items-center justify-center">
                  <img src={Reception} alt="" aria-hidden="true" className="h-20 w-20 object-contain drop-shadow-[0_5px_6px_rgba(62,23,32,0.14)]" />
                </div>
                <h3 className="font-serif text-3xl text-[#7C1F32] text-center">Reception</h3>
                <div aria-hidden="true" className="event-card-ornament mb-5" />
                <div className="space-y-3 text-[#653C35]">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-[#92774F] mt-1 flex-shrink-0" />
                    <span>Wednesday, Jan 29, 2027</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#92774F] mt-1 flex-shrink-0" />
                    <span>5:00 PM - 11:00 PM</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#92774F] mt-1 flex-shrink-0" />
                    <span>
                      Malahi Mishrwalliya <br />
                      Near High School <br />
                      East Champaran, Bihar
                    </span>
                  </div>
                </div>
              </div>

              <div className="event-card-ornate relative rounded-3xl border border-[#DCD3C1] bg-[#FDFBF6] p-7 text-center shadow-[0_16px_38px_rgba(62,23,32,0.08)] md:col-span-2">
                <div className="mb-5 flex items-center justify-center">
                  <div className="flex h-16 w-16 items-center justify-center border border-[#DCD3C1] bg-[#F1EEE7] rotate-45">
                    <Car className="h-7 w-7 -rotate-45 text-[#A65F65]" />
                  </div>
                </div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#92774F]">Baraat Journey</p>
                <h3 className="mt-2 font-serif text-3xl text-[#7C1F32]">East Champaran to The Mathura Palace</h3>
                <div aria-hidden="true" className="event-card-ornament mb-5" />
                <div className="mx-auto grid max-w-2xl items-center gap-4 text-[#653C35] sm:grid-cols-[1fr_auto_1fr]">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#92774F]">Baraat starts from</p>
                    <p className="mt-1 font-serif text-xl text-[#7C1F32]">Malahi Mishrawilliya, East Champaran</p>
                  </div>
                  <div aria-hidden="true" className="flex items-center justify-center gap-2 text-[#A4824F]">
                    <span className="h-px w-8 bg-current" />
                    <Car className="h-5 w-5" />
                    <span className="h-px w-8 bg-current" />
                  </div>
                  <div>
                    <img src={Mandap} alt="Wedding mandap" className="mx-auto mb-1 h-16 w-20 object-contain drop-shadow-[0_4px_5px_rgba(62,23,32,0.14)]" />
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#92774F]">Destination</p>
                    <p className="mt-1 font-serif text-xl text-[#7C1F32]">The Mathura Palace, Tatanagar, Jharkhand</p>
                  </div>
                </div>
                <a
                  href="https://www.google.com/maps/dir/?api=1&origin=Malahi+Mishrawilliya%2C+East+Champaran%2C+Bihar&destination=The+Mathura+Palace%2C+Tatanagar%2C+Jharkhand"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 border border-[#A65F65] bg-[#7C1F32] px-5 py-2.5 text-sm font-medium text-[#F8F6F0] transition hover:bg-[#9A2638]"
                >
                  <MapPin className="h-4 w-4 text-[#D6B56E]" />
                  View Route
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Photo Gallery */}
        <section className="invitation-floral-frame relative overflow-hidden bg-[#F8F6F0] px-6 py-20">
          <div className="max-w-6xl mx-auto">
            <p className="mb-3 text-center text-xs font-medium uppercase tracking-[0.2em] text-[#92774F]">Captured in love</p>
            <h2 className="font-serif text-5xl md:text-6xl text-center text-[#7C1F32] mb-10">
              Engagement Glimpses
            </h2>

            <div
              ref={galleryRef}
              role="region"
              aria-label="Engagement photo gallery"
              tabIndex={0}
              className="overflow-hidden"
              onMouseEnter={() => setIsGalleryPaused(true)}
              onMouseLeave={() => setIsGalleryPaused(false)}
              onFocusCapture={() => setIsGalleryPaused(true)}
              onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                  setIsGalleryPaused(false);
                }
              }}
            >
              <div
                className="flex"
                style={{
                  transform: galleryWidth
                    ? `translateX(-${currentPhoto * galleryItemWidth}px)`
                    : undefined,
                  transition: enableGalleryTransition
                    ? `transform ${galleryTransitionMs}ms ease`
                    : "none",
                }}
              >
                {gallerySlides.map((photo, index) => (
                  <div
                    key={`${photo.id}-${index}`}
                    aria-hidden={index >= engagementPhotos.length}
                    className="shrink-0 p-1.5 sm:p-2"
                    style={{ width: galleryItemWidth || `${100 / galleryVisibleCount}%` }}
                  >
                    <div className="gallery-3d-card group relative overflow-hidden rounded-2xl shadow-lg ring-1 ring-transparent transition-all duration-300 hover:ring-[#A65F65]">
                      <img
                        src={photo.url}
                        alt={index >= engagementPhotos.length ? "" : photo.alt}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3E1720]/50 via-transparent to-transparent opacity-80" />
                      <div className="absolute bottom-3 left-3 rounded-full border border-[#D6B56E]/60 bg-[#7C1F32]/90 px-3 py-1 text-xs font-medium text-[#F8F6F0] shadow">
                        {photo.alt}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="relative isolate overflow-hidden border-t border-[#B99A63]/70 bg-[#3E1720] px-6 py-16 text-center text-[#F8F6F0] sm:py-20">
          <div className="pointer-events-none absolute bottom-0 left-0 z-0 block aspect-[4/3] w-24 sm:left-2 sm:w-36 lg:left-5 lg:w-44">
            <ElephantIllustration mirrored />
            <img src={Elephant} alt="" aria-hidden="true" className="footer-elephant absolute inset-0 h-full w-full scale-x-[-1] object-contain" />
          </div>
          <div className="pointer-events-none absolute bottom-0 right-0 z-0 block aspect-[4/3] w-24 sm:right-2 sm:w-36 lg:right-5 lg:w-44">
            <ElephantIllustration />
            <img src={Elephant} alt="" aria-hidden="true" className="footer-elephant absolute inset-0 h-full w-full object-contain" />
          </div>
          <div className="relative z-10">
            <div aria-hidden="true" className="mb-5 flex items-center justify-center gap-3 text-[#D6B56E]">
              <span className="h-px w-16 bg-[#D6B56E]/70" />
              <span className="h-3 w-3 rotate-45 border border-[#D6B56E]" />
              <span className="h-px w-16 bg-[#D6B56E]/70" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6B56E]">With love</p>
            <p className="mt-3 font-serif text-3xl text-[#F8F6F0] sm:text-4xl">We can&apos;t wait to celebrate with you</p>
            <p className="mt-4 text-sm text-[#FFE8D1]">Built with ❤️ by Jitesh &amp; Khushbu</p>
            <a
              href="tel:+919145962966"
              className="mt-5 inline-flex rounded-full border border-[#D6B56E]/60 px-5 py-2.5 text-sm font-medium text-[#D6B56E] transition hover:bg-[#D6B56E]/10"
            >
              Call +91 91459 62966
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
