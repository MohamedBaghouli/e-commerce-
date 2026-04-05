import { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";

const FALLBACK_IMGS = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDxS13Q0gQ1jQF6BKQvO8dxy29rHYNff1wwraEp02AzgJPjgD0ZBXdWUCcyOH_OuU4Za7HJLNp7hBGEsVzL_fOjklJAoerMjfdZTdtITpwGHci__2HolEV6VwhHZs98KA7jMMfZgptD5L03Ef_RPx5xvCU85VlHd35RiJ2VJnZ1388So3DFptkekYNdomj4so4lFRsF3RpAJPOdgWGAeJHUtWswhUzzIGhccDqBMrWFneJz9n-CBMwY9MR-NA5BW-qGv_C55GHJ5kI",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBpIdiQGF8O4wiqGAKtN6P1S7rn5CWPr_T7VdNyKlvDLJpEwmET0FLLKfip7mIGqyEEUQcCbbZOJsVH7ls20ajEA2M3Xjh9uRfCNdar5sy6KLsJO1qFTQub96EfnUo5VfAwBpwk9xr7T1_WzfLBWjziNLCGn4WD9XrqXPAISXdM8wG88bKmkwoDIjTSoRdTskelbHZ6mR4GXv22JYuRM5KDq3fHmiptBQbYUqJlVaq7ba07YJPUzAZUTxKTpkoJWrQtFFtm8yetibE",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDn_H55i35LisW_EJ1kR479KnsPyjGYuY4IovKRwyKsf0whcDGV_Kf0gU7bixoIc-cyCMPiOsdZfBwpv9_uArq_2J6udXSfUPqEGpVwlxDkPBUQbwLALdiwVLdOqY19tmfWAY-vWrb-JMoHJBXIanLMBUrIgsWxRHq1-62QUg1vYs5-GawxAUSSQN1Qc61tC63yri-stZ6FvNgQMh-1Jp_rhbUHOnSqbC6Uj1s3o7lGOGnlAcE23lEdf-Vll6v-SsGA5u7AaF7nBPg",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuD5I07NKx9vH5gVfklbp6qAXhwPpV4KmsPmbzkdMeOLRY0-D9Wy4UzWM7swPiF7NGUeicljvz2TDJvJj66IEnhdKQ2GtKQw9z387x1LMi-ro_Vo58OaYDy1EYiYFqXt3RbmblPXq-XhmJjJCIBtoQ8qx8_Wps_4sAvVeoAVwKYCDSByQPaiqkVUmrCmo4u4VnBx06rwTP2lVEBkmCzsSMo3lsZJFfK1cqKYj8yhDxeDTehtwLT1WQjavAYqKYlRIPb2sX22K47HsFM",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCmB1h7jgYfg2PsBcisOsbmjr3VGe_gbg39pu2e4-1w5RY4qushn_f26X76DUKqwgjeaCt6sIMp5oh8GubN67qa-VP0rNTf2eUBAKIbhd5DT37F5q3rN5uaRXaAlFqXqVUCTfwln2jrDBrirpa0lvvJ8icHmq3TrNGsOGDhLpjmVa0cW_q74KiJF7DH2wSOz7sc_cCqJi9Iv6WDkjSY5Wg1swIdn7ZjGs0A_pjOSPnYGLn9BkRzia0PzqGfd2ZDK22dNOK0UZ6jRg4",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBgSmtSdezPgafiq2vYU8JCAf1epteKzaim78R3GupdC_U9KddT09FA-AYVJkukGXe7PyHJqtdwdfvJyfvwqEuS6c95OqWQngPCkT5sjxA1Km54wK9P0VWA24FvgMipjKXU0fcmCCBzJMQOq1FUUiwtn6sAYQqgBPPVUeKqxGVqALnfzTwoV_-dBOMclm4s-0z3Y2q83XOeFY7y1vzOKQaRDITL5ZpUsLopOGAJnnK4fY1rjHti_R8jN90wt5w1zNutRgaRvJUGgAk",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuB4L8MNA-p2oznyXccZKgMWP6DbPltJmcnhOIjtDypVOzKgfsTLTIwpPxQvm-1wt6mZ3GGyeR0fSSbP4tcHqmkfvqf0MX1MFS_kovUneWckrEDWRGmiu1Qw0cNpfKX2s1u8ZcPCH19K5UdVhnGJBROnXaz_zhTH2sNpH1sDNlce5hTy9PmfldY5SFN0TtfYeQCM49roBjGkINGEWq1GYcQhP6J7m7Dk2FgIYk2F9OxVOguf9lpy0tbp1L3lRcUSOMt9vreROYgL_1U",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuB74fYbB5rxhGrE7sAuVvNYEO41bdPXtV1V2Csdc8Ro7nNAAdsw2hLdSAVFFcI3bFigOM63bnkxUp4qKWS-561IEcY30u9yFyhzaMaendnpbolBy9n7jHdMtsYNOTvGK8JrUAUFGJi1COIEpF4iffSIeKmXcfm8ARDwCTgp_N0eNYIyl-TI2pi5hT78d8IP0n2TdaknCX-7IDgDlrh_Bup3xQTyNbVHhhTAwm0zXELR21hMWPX4x4My-hFDKqD11SF7sSlXATejH0U",
];

function getProductImage(product, index) {
  // Use product images if they are full URLs
  if (product.images && product.images.length > 0) {
    const img = product.images[0];
    if (img.startsWith("http")) return img;
  }
  // Fallback to rotating stock images
  return FALLBACK_IMGS[index % FALLBACK_IMGS.length];
}

export default function ProductCarousel({ products = [], title = "Explore Our Collection" }) {
  const [current, setCurrent] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [dragOffset, setDragOffset] = useState(0);
  const [bouncingIdx, setBouncingIdx] = useState(null);
  const isDragging = useRef(false);
  const dragStart = useRef(0);
  const timerRef = useRef(null);
  const trackRef = useRef(null);
  const total = products.length;

  // Wrap index
  const wrap = (i) => ((i % total) + total) % total;

  const goTo = useCallback((i) => {
    setCurrent(wrap(i));
  }, [total]);

  const next = useCallback(() => setCurrent((c) => wrap(c + 1)), [total]);
  const prev = useCallback(() => setCurrent((c) => wrap(c - 1)), [total]);

  // Auto-play timer
  useEffect(() => {
    if (!isPlaying || total < 2) return;
    timerRef.current = setInterval(next, 4500);
    return () => clearInterval(timerRef.current);
  }, [isPlaying, next, total]);

  // Drag / Swipe handlers
  const onPointerDown = useCallback((e) => {
    isDragging.current = true;
    dragStart.current = e.clientX;
    setDragOffset(0);
    if (trackRef.current) trackRef.current.style.cursor = "grabbing";
  }, []);

  const onPointerMove = useCallback((e) => {
    if (!isDragging.current) return;
    const diff = e.clientX - dragStart.current;
    setDragOffset(diff);
  }, []);

  const onPointerUp = useCallback(() => {
    if (!isDragging.current) return;
    isDragging.current = false;
    if (trackRef.current) trackRef.current.style.cursor = "grab";
    if (dragOffset > 80) { prev(); }
    else if (dragOffset < -80) { next(); }
    setDragOffset(0);
  }, [dragOffset, prev, next]);

  // Touch events for mobile
  const touchStart = useRef(0);
  const onTouchStart = useCallback((e) => {
    touchStart.current = e.touches[0].clientX;
  }, []);
  const onTouchEnd = useCallback((e) => {
    const diff = e.changedTouches[0].clientX - touchStart.current;
    if (diff > 60) prev();
    else if (diff < -60) next();
  }, [prev, next]);

  if (total === 0) return null;

  // Build 5 visible slots: -2, -1, 0, +1, +2
  const slots = [-2, -1, 0, 1, 2].map((offset) => ({
    offset,
    index: wrap(current + offset),
  }));

  return (
    <section className="carousel-section py-20 overflow-hidden select-none">
      {/* Title */}
      <h2 className="text-4xl font-headline font-extrabold tracking-tight text-center mb-14 px-8">
        {title}
      </h2>

      {/* Track — with drag/swipe */}
      <div
        ref={trackRef}
        className="relative h-[480px] md:h-[560px] flex items-center justify-center"
        style={{ cursor: "grab", touchAction: "pan-y" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {slots.map(({ offset, index: idx }) => {
          const p = products[idx];
          const isCenter = offset === 0;
          const isAdj = Math.abs(offset) === 1;

          // Per-slot styling
          const cfg = {
            "-2": { x: -140, scale: 0.62, opacity: 0.3,  z: 1, blur: 5 },
            "-1": { x: -68,  scale: 0.82, opacity: 0.8,  z: 2, blur: 1.5 },
             "0": { x: 0,    scale: 1,    opacity: 1,    z: 3, blur: 0 },
             "1": { x: 68,   scale: 0.82, opacity: 0.8,  z: 2, blur: 1.5 },
             "2": { x: 140,  scale: 0.62, opacity: 0.3,  z: 1, blur: 5 },
          }[String(offset)];

          // Add drag offset in real-time (scaled to %)
          const dragPx = dragOffset * 0.15;

          return (
            <div
              key={`${idx}-${offset}`}
              className={`carousel-card absolute ${isDragging.current ? 'dragging' : ''}`}
              style={{
                transform: `translateX(calc(${cfg.x}% + ${dragPx}px)) scale(${cfg.scale})`,
                opacity: cfg.opacity,
                zIndex: cfg.z,
                filter: cfg.blur ? `blur(${cfg.blur}px)` : "none",
                width: "min(340px, 75vw)",
                pointerEvents: isCenter ? "auto" : "auto",
              }}
              onClick={() => !isCenter && goTo(idx)}
              onMouseEnter={() => setBouncingIdx(idx)}
              onTouchStart={() => setBouncingIdx(idx)}
            >
              <Link
                to={p.id ? `/products/${p.id}` : "/catalog"}
                className={isCenter ? "block" : "pointer-events-none block"}
                tabIndex={isCenter ? 0 : -1}
              >
                <div
                  className={`carousel-card-inner relative overflow-hidden rounded-2xl aspect-[3/4] bg-surface-container shadow-2xl ${bouncingIdx === idx ? 'pop-rotate-bounce' : ''}`}
                  onAnimationEnd={() => setBouncingIdx(null)}
                >
                  {/* Image */}
                  <img
                    src={getProductImage(p, idx)}
                    alt={p.name}
                    className="w-full h-full object-cover"
                    draggable={false}
                  />

                  {/* Dark gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                  {/* Badge */}
                  {p.is_new && (
                    <span className="absolute top-4 left-4 bg-primary text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                      New
                    </span>
                  )}

                  {/* Info overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                    {p.collection_name && (
                      <span className="carousel-label text-[10px] md:text-xs uppercase tracking-[0.2em] text-white/70 block mb-1">
                        {p.collection_name}
                      </span>
                    )}
                    <h3 className="text-lg md:text-xl font-headline font-bold text-white leading-snug mb-1 line-clamp-2">
                      {p.name}
                    </h3>
                    <p className="text-base md:text-lg font-bold text-white/90">
                      ${Number(p.price).toFixed(2)}
                    </p>
                  </div>

                  {/* Center hover CTA */}
                  {isCenter && (
                    <div className="carousel-cta absolute inset-0 flex items-center justify-center">
                      <span className="bg-white/95 backdrop-blur text-zinc-900 px-6 py-2.5 rounded-full font-headline font-bold text-sm shadow-lg">
                        View Product
                      </span>
                    </div>
                  )}
                </div>
              </Link>
            </div>
          );
        })}

        {/* Left Arrow */}
        <button
          onClick={prev}
          className="carousel-arrow absolute left-3 md:left-10 top-1/2 -translate-y-1/2 z-10
                     w-11 h-11 md:w-14 md:h-14 rounded-full bg-white/90 backdrop-blur shadow-xl
                     flex items-center justify-center
                     hover:bg-white active:scale-90"
          aria-label="Previous"
        >
          <span className="material-symbols-outlined text-zinc-700">arrow_back</span>
        </button>

        {/* Right Arrow */}
        <button
          onClick={next}
          className="carousel-arrow absolute right-3 md:right-10 top-1/2 -translate-y-1/2 z-10
                     w-11 h-11 md:w-14 md:h-14 rounded-full bg-white/90 backdrop-blur shadow-xl
                     flex items-center justify-center
                     hover:bg-white active:scale-90"
          aria-label="Next"
        >
          <span className="material-symbols-outlined text-zinc-700">arrow_forward</span>
        </button>
      </div>

      {/* Dots + Play/Pause */}
      <div className="flex items-center justify-center gap-4 mt-8 px-8">
        {/* Dots */}
        <div className="flex gap-1.5">
          {products.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i === current ? "w-7 bg-primary" : "w-1.5 bg-zinc-300 hover:bg-zinc-400"
              }`}
            />
          ))}
        </div>

        {/* Play / Pause */}
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="carousel-arrow w-9 h-9 rounded-full border border-zinc-200 bg-white
                     flex items-center justify-center hover:bg-zinc-50 active:scale-90"
          aria-label={isPlaying ? "Pause" : "Play"}
        >
          <span className="material-symbols-outlined text-zinc-500 text-[18px]">
            {isPlaying ? "pause" : "play_arrow"}
          </span>
        </button>
      </div>
    </section>
  );
}
