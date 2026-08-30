import { useState, useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, Calendar, Car, Clock, Heart, MailOpen, MapPin, Music2, Volume2, VolumeX } from "lucide-react";

import weddingMusic from "./music/wedding.mp3";

// ✅ Import Local Images
import WSP04740 from "./Images/optimized/WSP04740.webp";
import WSP04836 from "./Images/optimized/WSP04836.webp";
import WSP04846 from "./Images/optimized/WSP04846.webp";
import WSP04872 from "./Images/optimized/WSP04872.webp";
import WSP04859 from "./Images/optimized/WSP04859.webp";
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

const WEDDING_DATE = new Date("2027-02-06T16:00:00");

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
          <div className="w-full max-w-md border-2 border-[#e8b655] bg-[#fff3dc] p-3 shadow-2xl">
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
                className="mt-8 border border-[#9a2638] bg-[#9a2638] px-6 py-3 text-sm font-medium text-[#fff8ed] shadow-sm transition hover:bg-[#7c1f32] focus:outline-none focus:ring-2 focus:ring-[#c58a36] focus:ring-offset-2"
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
        <section className="relative isolate overflow-hidden border-y-4 border-[#9a2638] bg-[#fff3dc] px-6 pb-20 pt-28 text-[#5d1a28] shadow-inner md:pb-24 md:pt-32">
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
            <p className="font-serif text-xl text-[#9a2638] md:text-2xl">|| Shubh Vivah ||</p>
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
              <div className="mx-auto mt-8 flex w-fit items-center justify-center gap-3 border border-[#c58a36]/80 bg-[#fffaf0]/80 px-5 py-3 font-serif text-xl text-[#8b2738] shadow-sm lg:hidden">
                <Calendar className="h-5 w-5 text-[#b7742c]" />
                <span>January 25, 2027</span>
              </div>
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
          <div className="relative z-10 mx-auto mt-9 hidden w-fit items-center justify-center gap-3 border border-[#c58a36]/80 bg-[#fffaf0]/80 px-6 py-3 font-serif text-xl text-[#8b2738] shadow-sm lg:flex">
            <Calendar className="h-5 w-5 text-[#b7742c]" />
            <span>January 25, 2027</span>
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
                  className="border border-[#e6c986] bg-[#fffaf0] px-3 py-4 shadow-sm"
                >
                  <div className="font-serif text-3xl text-[#8e2636]">{item.value}</div>
                  <div className="mt-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#9c7040]">{item.label}</div>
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
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-[#b16a39]">Our story</p>
            <h2 className="font-serif text-5xl md:text-6xl text-[#7c1f32] mb-8">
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
              <div className="event-card-ornate relative border border-[#d6a64d] bg-[#fffaf0] p-7 shadow-[8px_8px_0_#d9b873]">
                <div className="mb-5 flex items-center justify-center">
                  <img src={Sangeet} alt="" aria-hidden="true" className="h-20 w-24 object-contain drop-shadow-[0_5px_6px_rgba(91,37,22,0.2)]" />
                </div>
                    <h3 className="font-serif text-3xl text-[#7c1f32] text-center">Khata Matkor</h3>
                <div aria-hidden="true" className="event-card-ornament mb-5" />
                <div className="space-y-3 text-[#653c35]">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-[#b16a39] mt-1 flex-shrink-0" />
                    <span>Sunday, Jan 24, 2027</span>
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
              <div className="event-card-ornate event-card-ornate-dark relative border border-[#d6a64d] bg-[#7c1f32] p-7 text-[#fff8ed] shadow-[8px_8px_0_#d9b873]">
                <div className="mb-5 flex items-center justify-center">
                  <img src={Hanuman} alt="Lord Hanuman" className="h-20 w-24 object-contain drop-shadow-[0_5px_6px_rgba(0,0,0,0.3)]" />
                </div>
                <h3 className="font-serif text-3xl text-[#f6cf73] text-center">Hanuman Aradhana</h3>
                <div aria-hidden="true" className="event-card-ornament event-card-ornament-light mb-5" />
                <div className="space-y-3 text-[#ffe8d1]">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-[#f6cf73] mt-1 flex-shrink-0" />
                    <span>Sunday, Jan 24, 2027</span>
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
              <div className="event-card-ornate relative border border-[#d6a64d] bg-[#fffaf0] p-7 shadow-[8px_8px_0_#d9b873]">
                <div className="mb-5 flex items-center justify-center">
                  <img src={WeddingFire} alt="Sacred wedding fire" className="h-20 w-20 object-contain drop-shadow-[0_5px_5px_rgba(123,48,25,0.2)]" />
                </div>
                <h3 className="font-serif text-3xl text-[#7c1f32] text-center">Wedding Ceremony</h3>
                <div aria-hidden="true" className="event-card-ornament mb-5" />
                <div className="space-y-3 text-[#653c35]">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-[#b16a39] mt-1 flex-shrink-0" />
                    <span>Friday, Jan 25, 2027</span>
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
              <div className="event-card-ornate event-card-ornate-dark relative border border-[#d6a64d] bg-[#7c1f32] p-7 text-[#fff8ed] shadow-[8px_8px_0_#d9b873]">
                <div className="mb-5 flex items-center justify-center">
                  <img src={Reception} alt="" aria-hidden="true" className="h-20 w-20 object-contain drop-shadow-[0_5px_6px_rgba(0,0,0,0.3)]" />
                </div>
                <h3 className="font-serif text-3xl text-[#f6cf73] text-center">Reception Dinner</h3>
                <div aria-hidden="true" className="event-card-ornament event-card-ornament-light mb-5" />
                <div className="space-y-3 text-[#ffe8d1]">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-[#f6cf73] mt-1 flex-shrink-0" />
                    <span>Wednesday, Jan 27, 2027</span>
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
          <img src={Elephant} alt="" aria-hidden="true" className="footer-elephant pointer-events-none absolute bottom-0 left-2 z-0 hidden w-36 scale-x-[-1] opacity-90 sm:block lg:left-5 lg:w-44" />
          <img src={Elephant} alt="" aria-hidden="true" className="footer-elephant pointer-events-none absolute bottom-0 right-2 z-0 hidden w-36 opacity-90 sm:block lg:right-5 lg:w-44" />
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
