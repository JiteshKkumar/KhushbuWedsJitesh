import { useState, useEffect, useRef } from "react";
import { Heart, Calendar, MapPin, Clock } from "lucide-react";

import weddingMusic from "./music/wedding.mp3";

// ✅ Import Local Images
import WSP04740 from "./Images/WSP04740.jpg";
import WSP04836 from "./Images/WSP04836.jpg";
import WSP04846 from "./Images/WSP04846.jpg";
import WSP04872 from "./Images/WSP04872.jpg";
import WSP04859 from "./Images/WSP04859.jpg";

function App() {
  const weddingDate = new Date("2027-02-06T16:00:00");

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

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const difference = weddingDate.getTime() - now;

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

  // external Ganesha URL (replace with a hosted image you have rights to, or download to /src/Images and import)
  const ganeshaUrl = "https://YOUR_IMAGE_URL_HERE.jpg";

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-100 to-amber-50">


      {/* Music */}
      <audio ref={audioRef} loop>
        <source src={weddingMusic} type="audio/mp3" />
      </audio>

      <button
        onClick={toggleMusic}
        className="fixed top-6 right-6 z-50 bg-white shadow-xl px-4 py-2 rounded-full hover:scale-105 transition"
      >
        {isPlaying ? "🔊 Music On" : "🎵 Play Music"}
      </button>
      {/* soft colorful confetti dots */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute left-8 top-20 w-6 h-6 bg-rose-300 rounded-full opacity-80 animate-bounce-slow"></div>
        <div className="absolute right-12 top-32 w-4 h-4 bg-amber-300 rounded-full opacity-80 animate-pulse-slow"></div>
        <div className="absolute left-1/2 top-6 w-8 h-8 bg-indigo-200 rounded-full opacity-70 animate-spin-slow"></div>
      </div>

      {/* Background Image */}
      <div className="fixed inset-0 bg-[url('./Images/bg.jpg')] bg-cover bg-center opacity-6 pointer-events-none -z-20"></div>

      <div className="relative">
        {/* Hero Section (added ॐ हं हनुमते नमः and Ganesha background) */}
        <section className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden">
          {/* Ganesha decorative image (blurred background) */}
          <div className="absolute inset-0 -z-10 pointer-events-none flex items-center justify-center">
            <img
              src={ganeshaUrl}
              alt="Ganesha"
              className="w-[70vw] max-w-[900px] h-auto object-contain filter blur-2xl opacity-30 pointer-events-none"
            />
          </div>

          <div className="text-center max-w-4xl mx-auto animate-fade-in relative z-10">
            {/* Sanskrit line */}
            <div className="mb-4 text-2xl md:text-3xl font-serif text-amber-500 tracking-wide">
              ॐ श्री गणेशाय नमः || ॐ हं हनुमते नमः
            </div>

            <div className="mb-8 flex justify-center">
              <Heart className="w-20 h-20 text-rose-500 animate-pulse drop-shadow-lg" fill="currentColor" />
            </div>

            <h1 className="font-serif text-6xl md:text-7xl lg:text-8xl mb-4 tracking-wide leading-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500">
                Jitesh <span className="text-amber-400">&</span> Khushbu
              </span>
            </h1>

            <div className="w-40 h-1 bg-gradient-to-r from-rose-300 via-pink-300 to-amber-300 mx-auto my-6 rounded-full shadow-sm"></div>

            <p className="text-xl md:text-2xl text-gray-700 mb-8 font-light">
              Together with their families, invite you to celebrate their wedding
            </p>

            <div className="flex items-center justify-center gap-3 text-xl text-gray-800 mb-12">
              <Calendar className="w-6 h-6 text-rose-500" />
              <span className="font-medium text-rose-600">Jan 25, 2027</span>
            </div>

            {/* Countdown Timer */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto mt-8">
              {[
                { value: timeLeft.days, label: "Days", accent: "from-rose-50 to-rose-100" },
                { value: timeLeft.hours, label: "Hours", accent: "from-amber-50 to-amber-100" },
                { value: timeLeft.minutes, label: "Minutes", accent: "from-indigo-50 to-indigo-100" },
                { value: timeLeft.seconds, label: "Seconds", accent: "from-pink-50 to-pink-100" },
              ].map((item, index) => (
                <div
                  key={index}
                  className={`rounded-xl p-4 shadow-2xl bg-white/80 backdrop-blur-sm border ${index === 0 ? "border-rose-200" : index === 1 ? "border-amber-200" : index === 2 ? "border-indigo-200" : "border-pink-200"}`}
                >
                  <div className="text-3xl font-serif text-rose-600 mb-1">{item.value}</div>
                  <div className="text-xs text-gray-600 uppercase tracking-wider">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-16 px-6 bg-gradient-to-br from-white/70 to-rose-50/60 backdrop-blur-sm">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-4xl md:text-5xl text-rose-600 mb-8">
              Our Story
            </h2>

            <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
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
        <section className="py-12 px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="font-serif text-4xl md:text-5xl text-gray-800 mb-10 text-center">
              Wedding Events
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Ceremony */}
              <div className="rounded-2xl p-6 shadow-2xl bg-gradient-to-br from-white/80 to-rose-50 border border-rose-100">
                <div className="flex items-center justify-center w-16 h-16 bg-rose-100 rounded-full mb-4 mx-auto">
                  <Clock className="w-7 h-7 text-rose-500" />
                </div>
                <h3 className="font-serif text-2xl text-rose-700 mb-3 text-center">Wedding Ceremony</h3>
                <div className="space-y-3 text-gray-700">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-rose-400 mt-1 flex-shrink-0" />
                    <span>Friday, Jan 25, 2027</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-rose-400 mt-1 flex-shrink-0" />
                    <span>4:00 PM - 6:00 PM</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-rose-400 mt-1 flex-shrink-0" />
                    <span>
                      Malahi Mishrawilliya <br />
                      Near High School <br />
                      East Champaran, Bihar
                    </span>
                  </div>
                </div>
              </div>

              {/* Reception */}
              <div className="rounded-2xl p-6 shadow-2xl bg-gradient-to-br from-white/80 to-amber-50 border border-amber-100">
                <div className="flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-4 mx-auto">
                  <Heart className="w-7 h-7 text-amber-600" fill="currentColor" />
                </div>
                <h3 className="font-serif text-2xl text-amber-700 mb-3 text-center">Reception Dinner</h3>
                <div className="space-y-3 text-gray-700">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-amber-500 mt-1 flex-shrink-0" />
                    <span>Friday, Jan 25, 2027</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-amber-500 mt-1 flex-shrink-0" />
                    <span>7:00 PM - 11:00 PM</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-amber-500 mt-1 flex-shrink-0" />
                    <span>
                      Malahi Mishrwalliya <br />
                      Near High School <br />
                      East Champaran, Bihar
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Photo Gallery — colorful 4-up auto-sliding grid */}
        <section className="py-12 px-6 bg-gradient-to-br from-white/70 to-pink-50/60 backdrop-blur-sm">
          <div className="max-w-6xl mx-auto">
            <h2 className="font-serif text-4xl md:text-5xl text-center text-rose-600 mb-8">
            Engagement Glimpses
            </h2>

            <div
              ref={containerRef}
              className="relative overflow-hidden rounded-3xl"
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
                    className="p-3"
                    style={{ flex: `0 0 ${itemWidth ? `${itemWidth}px` : `calc(100%/${viewCount})`}` }}
                  >
                    <div className="group relative overflow-hidden rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 ring-1 ring-transparent hover:ring-rose-200">
                      <img
                        src={photo.url}
                        alt={photo.alt}
                        className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-rose-200/30 via-transparent to-amber-200/10 opacity-80"></div>
                      <div className="absolute left-3 bottom-3 px-3 py-1 rounded-full bg-gradient-to-r from-rose-400 to-amber-400 text-white text-xs font-medium drop-shadow">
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
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/95 hover:bg-white rounded-full p-2 shadow-lg z-10 ring-2 ring-rose-100"
              >
                ‹
              </button>
              <button
                onClick={next}
                aria-label="Next"
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/95 hover:bg-white rounded-full p-2 shadow-lg z-10 ring-2 ring-amber-100"
              >
                ›
              </button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gradient-to-t from-white/80 to-rose-50/60 backdrop-blur-sm py-12 text-center">
          <Heart className="w-12 h-12 text-rose-400 mx-auto mb-4" fill="currentColor" />
          <p className="text-gray-700 text-lg mb-2">We can't wait to celebrate with you!</p>
          <p className="text-gray-500">With love, Jitesh & Khushbu</p>
          <p className="text-gray-500 mt-2">Call: <a href="tel:+91821020570" className="text-rose-600 hover:underline">+91 82102 0570</a></p>
        </footer>
      </div>
    </div>
  );
}

export default App;
