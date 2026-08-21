import { useState, useRef, useEffect } from "react";
import {
  ArrowUpRight,
  ArrowUp,
  ArrowDownRight,
  Asterisk,
  Clock,
  Quote,
  Plus,
  Play,
  Pause,
  ArrowLeft,
} from "lucide-react";
import { Routes, Route, Link, useNavigate, useParams } from "react-router-dom";
import ademImg1 from "./assets/adem - poster 5.0.png";
import balajiImg from "./assets/balaji.png";
import ademImg2 from "./assets/adem - poster 6.png";
import ademImg3 from "./assets/adem - poster 7.png";
import ademImg4 from "./assets/adem - poster 8.png";
import ademImg5 from "./assets/adem - poster 9.png";
import ademImg6 from "./assets/adem - poster 15.png";
import ademImg7 from "./assets/adem - poster 18.png";
import ademImg8 from "./assets/childrens day poster 2.png";
import ademImg9 from "./assets/childrens day poster.png";
import gulfImg1 from "./assets/Gulf medical college - v1.png";
import gulfImg2 from "./assets/Gulf medical college - v3 (1).png";
import gulfImg3 from "./assets/gulf medical college poster - 1 (1).png";
import gulfImg4 from "./assets/gulf medical college poster - 6.png";
import gulfImg5 from "./assets/gulf medical college poster - 2 (1080 1350).png";
import gulfImg6 from "./assets/gulf poster youtube ratio.png";
import ibtImg1 from "./assets/IBT poster - 1.png";
import ibtImg2 from "./assets/IBT poster - 2.png";
import ibtImg3 from "./assets/IBT poster - 4.png";
import mogoImg1 from "./assets/Delivery Boy dragging briyani (mogo poster) - 8.jpg";
import mogoImg2 from "./assets/Mogo - poster 3.png";
import mogoImg3 from "./assets/mogo - poster 4.png";
import mogoImg4 from "./assets/mogo poster 5 violet.png";
import mogoImg5 from "./assets/mogo poster - 9.png";
import mogoImg6 from "./assets/mogo poster - 10.jpg";
import mogoImg7 from "./assets/mogo - poster 11.png";
import mogoImg8 from "./assets/mogo - poster 12 2.png";
import mogoImg9 from "./assets/mogo - poster 14.png";
import mogoImg10 from "./assets/mogo - poster 16.png";
import mogoImg11 from "./assets/mogo - poster 17.png";
import mysticImg1 from "./assets/mystic media - batman.png";
import mysticImg2 from "./assets/mystic media - poster 2.png";
import mysticImg3 from "./assets/mystic media - poster 3.png";

import mysticImg4 from "./assets/mystic media - poster 5.png";
import mysticImg5 from "./assets/mystic media - poster 7.png";
import mysticImg6 from "./assets/mystic media - poster 8.png";
import mysticImg7 from "./assets/mystic media - poster 9-R.png";
import mysticImg8 from "./assets/mystic media - poster 11 (1).png";
import mysticImg9 from "./assets/mystic media - poster 11.png";
import mysticImg10 from "./assets/mystic media - poster 12.png";
import mysticImg11 from "./assets/mystic media - poster 13.png";
import avatarLogo from "./assets/AVATAR Logo.png";
import avatarMockup from "./assets/Avatar Mockup.png";
import avatarMockup1 from "./assets/Avatar Mockup(1).png";
import glysLogo from "./assets/GLYS Logo.png";
import glysMockup from "./assets/GLYS Mockup.png";
import glysMockup1 from "./assets/GLYS Mockup(1).png";
import sasanLogo from "./assets/sasan logo.png";
import sasanMockup from "./assets/Sasan Mockup.png";
import sasanMockup1 from "./assets/Sasan Mockup(1).png";
import veerapandiLogo from "./assets/veerapandi tex logo final.png";
import veerapandiMockup from "./assets/veerapandi Tex Mockup.png";
import gheeMockup1 from "./assets/Ghee Mockup1.png";
import gheeMockup from "./assets/Ghee Mockup.png";
import indhuSalt from "./assets/Indhu Salt.jpg";
import indhuSaltMockup from "./assets/Indhu Salt Mockup.png";
import korkaiPuffRice from "./assets/korkai puff rice.jpg";
import korkaiMockup2 from "./assets/Korkai Mockup2.png";
import korkaiSnacks from "./assets/korkai snacks.jpg";
import korkaiMockup1 from "./assets/Korkai Mockup1.png";
import ugcImg1 from "./assets/ugc1.jpg";
import ugcImg2 from "./assets/ugc2.jpg";
import ugcImg3 from "./assets/ugc3.jpg";
import aiImg1 from "./assets/ai1.jpg";
import aiImg2 from "./assets/ai2.jpg";
import aiImg3 from "./assets/ai3.jpg";
import mg1 from "./assets/mg1.jpg";
import mg2 from "./assets/mg2.jpg";
import mg3 from "./assets/mg3.jpg";
import c1 from "./assets/c1.jpg";
import c2 from "./assets/c2.jpg";
import c3 from "./assets/c3.jpg";


/* ===================== ANIMATION STYLES ===================== */
const ANIMATION_STYLES = `
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(32px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
  @keyframes scaleIn {
    from { opacity: 0; transform: scale(0.94); }
    to   { opacity: 1; transform: scale(1); }
  }
  @keyframes slideRight {
    from { opacity: 0; transform: translateX(-24px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes slideLeft {
    from { opacity: 0; transform: translateX(24px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes countUp {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes shimmer {
    0%   { background-position: -200% center; }
    100% { background-position: 200% center; }
  }
  @keyframes pulse-dot {
    0%, 100% { transform: scale(1); opacity: 1; }
    50%       { transform: scale(1.4); opacity: 0.7; }
  }
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50%       { transform: translateY(-8px); }
  }
  @keyframes revealBar {
    from { width: 0%; }
    to   { width: var(--target-width); }
  }
  @keyframes marquee-left {
    0%   { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }
  @keyframes marquee-right {
    0%   { transform: translateX(-50%); }
    100% { transform: translateX(0); }
  }
  @keyframes borderGlow {
    0%, 100% { box-shadow: 0 0 0 0 rgba(127,255,0,0); }
    50%       { box-shadow: 0 0 0 6px rgba(127,255,0,0.18); }
  }
  @keyframes spin-slow {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }
  @keyframes slideUp {
    from { opacity: 0; transform: translateY(40px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes slideDown {
    from { opacity: 0; transform: translateY(-20px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes zoomIn {
    from { opacity: 0; transform: scale(0.9); }
    to   { opacity: 1; transform: scale(1); }
  }
  @keyframes flipIn {
    from { opacity: 0; transform: rotateX(-15deg) translateY(20px); }
    to   { opacity: 1; transform: rotateX(0deg) translateY(0); }
  }

  .animate-fade-up   { animation: fadeUp 0.65s cubic-bezier(0.22,1,0.36,1) both; }
  .animate-fade-in   { animation: fadeIn 0.5s ease both; }
  .animate-scale-in  { animation: scaleIn 0.55s cubic-bezier(0.22,1,0.36,1) both; }
  .animate-slide-r   { animation: slideRight 0.55s cubic-bezier(0.22,1,0.36,1) both; }
  .animate-slide-l   { animation: slideLeft  0.55s cubic-bezier(0.22,1,0.36,1) both; }

  .delay-100 { animation-delay: 0.1s; }
  .delay-200 { animation-delay: 0.2s; }
  .delay-300 { animation-delay: 0.3s; }
  .delay-400 { animation-delay: 0.4s; }
  .delay-500 { animation-delay: 0.5s; }
  .delay-600 { animation-delay: 0.6s; }
  .delay-700 { animation-delay: 0.7s; }

  .hover-lift { transition: transform 0.3s cubic-bezier(0.22,1,0.36,1), box-shadow 0.3s ease; }
  .hover-lift:hover { transform: translateY(-6px); box-shadow: 0 12px 32px rgba(0,0,0,0.08); }

  .marquee-track  { animation: marquee-left 25s linear infinite; }
  .marquee-track-reverse { animation: marquee-right 25s linear infinite; }
  .marquee-wrapper:hover .marquee-track, .marquee-wrapper:hover .marquee-track-reverse { animation-play-state: paused; }

  .role-pill {
    background: #111;
    color: #fff;
    transition: background 0.4s ease, transform 0.2s ease;
  }
  .role-pill:hover {
    background: linear-gradient(135deg, #e8007a 0%, #6600ff 100%);
    transform: scale(1.03);
  }

  .project-card-img {
    transition: transform 0.8s cubic-bezier(0.22,1,0.36,1), opacity 0.3s ease;
  }
  .project-card-img:hover { transform: scale(1.06); }

  .green-pill-btn {
    transition: transform 0.25s cubic-bezier(0.22,1,0.36,1), box-shadow 0.25s ease;
  }
  .green-pill-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(127,255,0,0.35);
  }

  .skill-bar-fill {
    animation: revealBar 1.1s cubic-bezier(0.22,1,0.36,1) both;
  }

  .stat-card { animation: countUp 0.6s cubic-bezier(0.22,1,0.36,1) both; }

  .floating { animation: float 3.5s ease-in-out infinite; }

  .glow-pill { animation: borderGlow 2.5s ease-in-out infinite; }

  /* ====================================================
     SCROLL REVEAL — re-animates EVERY time element
     enters viewport (both scroll-down AND scroll-up).
     JS removes .is-visible when element leaves, so the
     transition re-fires on next intersection.
  ==================================================== */
  .reveal {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.65s cubic-bezier(0.22,1,0.36,1),
                transform 0.65s cubic-bezier(0.22,1,0.36,1);
  }
  .reveal.from-left {
    transform: translateX(-30px);
  }
  .reveal.from-right {
    transform: translateX(30px);
  }
  .reveal.zoom {
    transform: scale(0.92);
  }
  .reveal.flip {
    transform: rotateX(-12deg) translateY(20px);
    transform-origin: top center;
  }

  /* stagger delays */
  .reveal.delay-1 { transition-delay: 0.08s; }
  .reveal.delay-2 { transition-delay: 0.16s; }
  .reveal.delay-3 { transition-delay: 0.24s; }
  .reveal.delay-4 { transition-delay: 0.32s; }
  .reveal.delay-5 { transition-delay: 0.40s; }

  /* visible state — JS adds AND removes this class */
  .reveal.is-visible {
    opacity: 1;
    transform: translateY(0) translateX(0) scale(1) rotateX(0deg);
  }

  /* page-enter wipe for inner pages */
  .page-enter {
    animation: slideUp 0.55s cubic-bezier(0.22,1,0.36,1) both;
  }

  /* card hover glow */
  .card-hover {
    transition: transform 0.35s cubic-bezier(0.22,1,0.36,1),
                box-shadow 0.35s ease;
  }
  .card-hover:hover {
    transform: translateY(-8px) scale(1.01);
    box-shadow: 0 20px 48px rgba(0,0,0,0.10);
  }

  /* image parallax-reveal */
  .img-reveal {
    clip-path: inset(100% 0 0 0);
    transition: clip-path 0.9s cubic-bezier(0.22,1,0.36,1);
  }
  .img-reveal.is-visible {
    clip-path: inset(0% 0 0 0);
  }

  /* number counter pop */
  .num-pop {
    opacity: 0;
    transform: scale(0.7);
    transition: opacity 0.5s ease, transform 0.5s cubic-bezier(0.34,1.56,0.64,1);
  }
  .num-pop.is-visible {
    opacity: 1;
    transform: scale(1);
  }

  @keyframes projectLeftIn {
    from { opacity: 0; transform: translateX(-40px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes projectRightIn {
    from { opacity: 0; transform: translateY(40px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes projectImgIn {
    from { opacity: 0; transform: scale(0.92); }
    to   { opacity: 1; transform: scale(1); }
  }

  .anim-project-left {
    animation: projectLeftIn 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards;
  }
  .anim-project-right {
    animation: projectRightIn 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards;
  }
  .anim-project-img {
    opacity: 0;
    animation: projectImgIn 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards;
  }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      transition-duration: 0.01ms !important;
    }
  }
`;

/* ===================== SCROLL REVEAL HOOK — re-triggers on every scroll ===================== */
function useReveal() {
  useEffect(() => {
    const applyReveal = () => {
      const els = document.querySelectorAll(".reveal, .img-reveal, .num-pop");
      if (!els.length) return;

      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              // Small timeout so stagger delays work correctly
              setTimeout(() => e.target.classList.add("is-visible"), 10);
            } else {
              // Remove so animation fires again on re-entry
              e.target.classList.remove("is-visible");
            }
          });
        },
        { threshold: 0.10, rootMargin: "0px 0px -40px 0px" }
      );

      els.forEach((el) => obs.observe(el));
      return obs;
    };

    const obs = applyReveal();

    // Re-scan after route changes / dynamic content
    const mutObs = new MutationObserver(() => {
      obs && obs.disconnect();
      applyReveal();
    });
    mutObs.observe(document.body, { childList: true, subtree: true });

    return () => {
      obs && obs.disconnect();
      mutObs.disconnect();
    };
  });
}

/* ===================== ICONS & HELPERS ===================== */
function Instagram(props) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function Eyebrow({ children, className = "" }) {
  return (
    <div className={`flex items-center gap-2 text-[18px] font-semibold tracking-[-0.04em] ${className}`}>
      <span className="w-2 h-2 rounded-full bg-[#7FFF00] shrink-0" style={{ animation: "pulse-dot 2s ease-in-out infinite" }} />
      {children}
    </div>
  );
}

function GreenPill({ children, to, onClick, href }) {
  const cls = "green-pill-btn group inline-flex items-center gap-3 rounded-full bg-[#7FFF00] pl-6 pr-2 py-2 font-medium text-sm sm:text-base text-black";
  const inner = (
    <>
      {children}
      <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white text-black group-hover:rotate-45 transition-transform duration-300">
        <ArrowUpRight size={16} />
      </span>
    </>
  );
  if (href) return <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>;
  if (to)   return <Link to={to} className={cls}>{inner}</Link>;
  return <button onClick={onClick} className={cls}>{inner}</button>;
}

function AppIcon({ label, bg, color, svg, img }) {
  return (
    <div className="w-11 h-11 rounded-[10px] flex items-center justify-center text-[15px] font-semibold shrink-0 ring-[3px] ring-white shadow-sm overflow-hidden"
      style={{ backgroundColor: bg, color: color }}>
      {img ? <img src={img} alt={label} className="w-full h-full object-cover" /> : svg ? svg : label}
    </div>
  );
}

/* ===================== SKILL CARD ===================== */
function SkillCard({ icons, title, subtitle, percent, delay = 0 }) {
  const barRef = useRef(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    if (!barRef.current) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setAnimated(true);
      } else {
        // Reset so bar re-animates on scroll back
        setAnimated(false);
      }
    }, { threshold: 0.4 });
    obs.observe(barRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div className={`reveal delay-${delay} bg-white rounded-2xl border border-black/5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] p-5 sm:p-6 card-hover`}>
      <div className="flex items-center gap-3">
        <div className="flex -space-x-2">{icons}</div>
        <div className="min-w-0">
          <p className="text-[20px] font-semibold tracking-[-0.04em] text-[#2f2f2f] leading-[1.4] truncate">{title}</p>
          <p className="text-[17px] font-semibold tracking-[-0.03em] text-[#2f2f2f]/50 leading-[1.4]">{subtitle}</p>
        </div>
      </div>
      <div ref={barRef} className="mt-4 h-1.5 rounded-full bg-black/5 relative">
        <div
          className="h-full rounded-full bg-[#7FFF00]"
          style={{
            width: animated ? `${percent}%` : "0%",
            transition: animated ? `width 1.1s cubic-bezier(0.22,1,0.36,1) ${delay * 0.1}s` : "none",
          }}
        />
        <span
          className="absolute -top-2 -translate-x-1/2 text-[10px] font-bold bg-[#7FFF00] text-black rounded-full px-1.5 py-0.5 transition-all duration-300"
          style={{ left: animated ? `${percent}%` : "0%", opacity: animated ? 1 : 0 }}
        >
          {percent}%
        </span>
      </div>
    </div>
  );
}

/* ===================== ANIMATED FOLDER ===================== */
function AnimatedFolder({ title, subtitle, bgClass, tabBgClass, frontBgClass, images, to }) {
  const inner = (
    <div tabIndex="0" className="flex flex-col items-center justify-center py-12 px-6 bg-white border border-black/5 rounded-[24px] shadow-sm hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] focus:shadow-[0_8px_30px_rgba(0,0,0,0.08)] outline-none transition-all duration-300 group cursor-pointer w-full h-full min-h-[360px]">
      <div className="relative w-[180px] h-[120px] mt-4">
        {/* Back Flap */}
        <div className={`absolute bottom-0 w-full h-[110px] rounded-lg ${bgClass} shadow-inner`}>
          {/* Tab */}
          <div className={`absolute -top-3 left-3 w-[60px] h-5 rounded-t-lg ${tabBgClass}`} />
        </div>
        
        {/* Images inside folder */}
        <div className="absolute bottom-4 left-0 w-full flex justify-center items-end h-[90px] z-10">
          {images.map((img, i) => {
            const hoverTransforms = [
              "-translate-y-12 -translate-x-6 -rotate-12 md:translate-y-0 md:translate-x-0 md:rotate-0 group-hover:-translate-y-12 group-hover:-translate-x-6 group-hover:-rotate-12 group-focus:-translate-y-12 group-focus:-translate-x-6 group-focus:-rotate-12",
              "-translate-y-16 rotate-0 md:translate-y-0 group-hover:-translate-y-16 group-focus:-translate-y-16",
              "-translate-y-12 translate-x-6 rotate-12 md:translate-y-0 md:translate-x-0 md:rotate-0 group-hover:-translate-y-12 group-hover:translate-x-6 group-hover:rotate-12 group-focus:-translate-y-12 group-focus:translate-x-6 group-focus:rotate-12",
            ];
            return (
              <img
                key={i}
                src={img}
                alt=""
                className={`absolute w-[120px] h-[80px] rounded-md object-cover shadow-[0_4px_10px_rgba(0,0,0,0.15)] transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] origin-bottom will-change-transform ${hoverTransforms[i % 3]}`}
              />
            );
          })}
        </div>
        
        {/* Front Flap */}
        <div className={`absolute bottom-0 w-full h-[85px] rounded-lg ${frontBgClass} shadow-[0_-2px_10px_rgba(0,0,0,0.1)] z-20`} />
      </div>

      <div className="mt-14 text-center z-30">
        <h3 className="text-xl font-bold text-gray-900">{title}</h3>
        <p className="text-xs text-gray-500 mt-1 uppercase tracking-wider font-medium">{subtitle}</p>
        <p className="text-[10px] text-black/20 mt-4 opacity-100 md:opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-opacity uppercase tracking-widest font-bold">Tap to open</p>
      </div>
    </div>
  );

  if (to) {
    return <Link to={to} className="block w-full h-full">{inner}</Link>;
  }
  return inner;
}

/* ===================== PROJECT CARD ==================== */
function ProjectCard({ tag, date, title, image, to }) {
  const inner = (
    <div className="flex flex-col h-full">
      <div className="p-6 sm:p-8 flex flex-col gap-2 bg-[#0c0c0c]">
        <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-0.04em] text-white">{title}</h3>
        <div className="flex items-center gap-3 mt-1">
          <span className="text-[13px] font-medium text-white/60 uppercase tracking-wider">{tag}</span>
          <span className="text-xs text-white/30">{date}</span>
        </div>
      </div>
      <div className="flex-1 overflow-hidden min-h-[220px] sm:min-h-[280px]">
        {image && <img src={image} alt={title} className="project-card-img w-full h-full object-cover" />}
      </div>
    </div>
  );
  const cls = "group flex flex-col overflow-hidden border-r border-white/[0.06] block min-h-[360px] lg:min-h-[480px] transition-all duration-500";
  if (to) return <Link to={to} className={cls + " cursor-pointer hover:brightness-110"}>{inner}</Link>;
  return <div className={cls}>{inner}</div>;
}

/* ==================== VIDEO DATA ==================== */
const VIDEO_PROJECTS = [
  {
    id: "gulf-medical-university",
    title: "Gulf Medical University",
    client: "Gulf Medical University",
    tools: ["Adobe Premiere Pro", "After Effects", "AI Tools"],
    tag: "Institutional / Promotional",
    date: "Feb 2026",
    thumbnail: "https://framerusercontent.com/images/WtPCTaqY4ygUwQrp8TLrF3VtHRs.jpeg",
    src: "https://www.w3schools.com/html/mov_bbb.mp4",
    shortCaption: "Promotional video for Gulf Medical University — cinematic storytelling with AI-enhanced workflow.",
    description: "Created and edited promotional and institutional videos for Gulf Medical University, delivering high-quality content aligned with the university's brand identity. Integrated AI-powered tools into the editing workflow to enhance efficiency, automate refinements, and elevate visual quality. The final outputs combined cinematic storytelling, precise color grading, and modern techniques to produce engaging and impactful videos.",
    featured: ["Cinematic color grading", "AI-assisted workflow", "Brand-aligned storytelling", "Multi-format delivery"],
  },
  {
    id: "brand-reel",
    title: "Brand Reel",
    client: "Confidential Brand",
    tools: ["Adobe Premiere Pro", "After Effects"],
    tag: "Brand / Motion",
    date: "Jan 2026",
    thumbnail: "https://framerusercontent.com/images/WtPCTaqY4ygUwQrp8TLrF3VtHRs.jpeg",
    src: "https://www.w3schools.com/html/mov_bbb.mp4",
    shortCaption: "Fast-paced brand reel with bold typography and grid-based motion graphics.",
    description: "Edited a fast-paced brand reel built around bold typography and grid-based motion graphics, designed to grab attention in the first few seconds and hold it through quick, rhythmic cuts synced to the soundtrack.",
    featured: ["Dynamic typography animation", "Beat-synced editing", "Motion graphics", "Social media optimized"],
  },
  {
    id: "mogo-food-app",
    title: "Mogo — Food Delivery App",
    client: "Mogo",
    tools: ["Adobe Premiere Pro", "After Effects", "Photoshop"],
    tag: "App Promo / Social",
    date: "Dec 2025",
    thumbnail: "https://framerusercontent.com/images/WtPCTaqY4ygUwQrp8TLrF3VtHRs.jpeg",
    src: "https://www.w3schools.com/html/mov_bbb.mp4",
    shortCaption: "Vibrant promotional videos for Mogo, a food delivery app, built for social media.",
    description: "Created and edited promotional videos for Mogo, a food delivery app, showcasing its features, user experience, and brand identity through engaging visuals.",
    featured: ["App feature showcase", "Smooth transitions", "Vibrant color palette", "Social media ready"],
  },
  {
    id: "lifestyle-reel",
    title: "Lifestyle Brand Reel",
    client: "Lifestyle Brand",
    tools: ["Adobe Premiere Pro", "CapCut"],
    tag: "Lifestyle / Short-Form",
    date: "Nov 2025",
    thumbnail: "https://framerusercontent.com/images/WtPCTaqY4ygUwQrp8TLrF3VtHRs.jpeg",
    src: "https://www.w3schools.com/html/mov_bbb.mp4",
    shortCaption: "Vertical short-form reel for a lifestyle brand — built for Reels and Shorts.",
    description: "Produced a short-form reel for a lifestyle brand, combining handheld footage with punchy captions and on-brand color grading, edited specifically for vertical platforms.",
    featured: ["Vertical format (9:16)", "Retention-optimized pacing", "On-brand color grading", "Caption animation"],
  },
  {
    id: "documentary-interview",
    title: "Documentary Interview Edit",
    client: "Independent Production",
    tools: ["Adobe Premiere Pro", "Audition"],
    tag: "Documentary / Long-Form",
    date: "Oct 2025",
    thumbnail: "https://framerusercontent.com/images/WtPCTaqY4ygUwQrp8TLrF3VtHRs.jpeg",
    src: "https://www.w3schools.com/html/mov_bbb.mp4",
    shortCaption: "Long-form interview and documentary piece with clean audio mixing and natural pacing.",
    description: "Edited a long-form interview and documentary-style piece, balancing natural pacing with clean audio mixing and subtle color correction to keep the focus on the story being told.",
    featured: ["Natural pacing", "Audio clean-up & mixing", "Subtle color correction", "Broadcast-quality output"],
  },
];

/* ==================== FEATURED PROJECTS ==================== */
function FeaturedProjects() {
  useReveal();
  return (
    <section id="projects" className="bg-[#0c0c0c] text-white rounded-t-[32px] sm:rounded-t-[48px] pt-16 sm:pt-20 lg:pt-28">
      <div className="px-6 sm:px-10 lg:px-16 pb-14">
        <div className="reveal from-left"><Eyebrow><span className="text-[#7FFF00]">[01]</span><span className="text-white/60">&nbsp;— Featured projects</span></Eyebrow></div>
        <h2 className="reveal delay-1 text-5xl sm:text-6xl lg:text-7xl font-normal tracking-[-0.04em] leading-[1.05] mt-6 mb-10 max-w-3xl">I blend creativity with technical expertise</h2>
        <div className="reveal delay-2"><GreenPill to="/contact">Become a client</GreenPill></div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr]">
        <div className="reveal zoom">
          <ProjectCard tag="Graphic Design & Video Editing" date="2/4/26" title="Projects" image="https://framerusercontent.com/images/WtPCTaqY4ygUwQrp8TLrF3VtHRs.jpeg" />
        </div>
        <div className="reveal zoom delay-2 h-full">
          <Link to="/projects/video-editing" className="bg-[#7FFF00] flex items-center justify-center h-full min-h-[360px] lg:min-h-[480px] hover:brightness-95 transition group">
            <span className="flex items-center gap-3 font-semibold text-black text-base sm:text-lg">
              View all projects
              <span className="flex items-center justify-center w-10 h-10 rounded-full bg-black text-[#7FFF00] group-hover:rotate-45 transition-transform duration-300">
                <ArrowUpRight size={18} />
              </span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ==================== TOOLS & SKILLS ==================== */
function ToolsAndSkills() {
  useReveal();
  return (
    <section className="bg-[#f3f3f0] px-6 sm:px-10 lg:px-16 py-20 sm:py-28">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-16 items-start">
        <div className="text-center lg:text-right lg:sticky lg:top-40">
          <div className="reveal from-left inline-flex"><Eyebrow className="text-[#2f2f2f]/50">Tools &amp; Skills</Eyebrow></div>
          <h2 className="reveal delay-1 mt-4 text-[5rem] sm:text-[90px] font-normal leading-[1.1] tracking-[-0.04em] text-[#2f2f2f]">My creative<br />toolbox</h2>
        </div>
        <div className="space-y-5 sm:space-y-6">
          <div className="sticky top-40 z-10 shadow-sm">
            <SkillCard delay={1}
              icons={[
                <AppIcon key="ps" label="Ps" bg="#001E36" color="#31A8FF" />, 
                <AppIcon key="ai" label="Ai" bg="#330000" color="#FF9A00" />,
                <AppIcon key="canva" bg="#fff" svg={
                  <svg viewBox="0 0 508 508" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                    <g transform="matrix(.26718 0 0 .26718 0 0)">
                      <circle cx="950" cy="950" r="950" fill="#7d2ae7"/>
                      <circle cx="950" cy="950" r="950" fill="url(#canva1)"/>
                      <circle cx="950" cy="950" r="950" fill="url(#canva2)"/>
                      <circle cx="950" cy="950" r="950" fill="url(#canva3)"/>
                      <circle cx="950" cy="950" r="950" fill="url(#canva4)"/>
                    </g>
                    <path d="M446.744 276.845c-.665 0-1.271.43-1.584 1.33-4.011 11.446-9.43 18.254-13.891 18.254-2.563 0-3.6-2.856-3.6-7.336 0-11.21 6.71-34.982 10.095-45.82.392-1.312.646-2.485.646-3.483 0-3.15-1.722-4.696-5.987-4.696-4.598 0-9.547 1.8-14.36 10.233-1.663-7.435-6.691-10.683-13.715-10.683-8.12 0-15.965 5.224-22.421 13.696-6.456 8.471-14.048 11.25-19.76 9.88 4.108-10.057 5.634-17.57 5.634-23.145 0-8.746-4.324-14.028-11.308-14.028-10.624 0-16.747 10.134-16.747 20.797 0 8.237 3.736 16.708 11.954 20.817-6.887 15.573-16.943 29.66-20.758 29.66-4.93 0-6.379-24.123-6.105-41.38.176-9.9.998-10.408.998-13.401 0-1.722-1.115-2.896-5.595-2.896-10.448 0-13.676 8.844-14.165 18.998a50.052 50.052 0 01-1.8 11.406c-4.363 15.573-13.363 27.39-19.232 27.39-2.72 0-3.463-2.72-3.463-6.28 0-11.21 6.28-25.219 6.28-37.173 0-8.784-3.854-14.34-11.112-14.34-8.55 0-19.858 10.173-30.56 29.229 3.521-14.595 4.97-28.721-5.459-28.721a14.115 14.115 0 00-6.476 1.683 3.689 3.689 0 00-2.113 3.56c.998 15.535-12.521 55.329-25.336 55.329-2.328 0-3.463-2.524-3.463-6.593 0-11.23 6.691-34.943 10.056-45.801.43-1.409.666-2.622.666-3.678 0-2.974-1.84-4.5-6.007-4.5-4.578 0-9.547 1.741-14.34 10.174-1.683-7.435-6.711-10.683-13.735-10.683-11.523 0-24.397 12.19-30.051 28.076-7.572 21.208-22.832 41.692-43.375 41.692-18.645 0-28.486-15.515-28.486-40.03 0-35.392 25.982-64.308 45.253-64.308 9.215 0 13.617 5.869 13.617 14.869 0 10.897-6.085 15.964-6.085 20.112 0 1.272 1.057 2.524 3.15 2.524 8.374 0 18.234-9.841 18.234-23.262 0-13.422-10.897-23.243-30.168-23.243-31.851 0-63.898 32.047-63.898 73.113 0 32.673 16.121 52.374 44 52.374 19.017 0 35.628-14.79 44.588-32.047 1.018 14.302 7.513 21.776 17.413 21.776 8.804 0 15.925-5.243 21.364-14.458 2.094 9.645 7.65 14.36 14.87 14.36 8.275 0 15.201-5.243 21.794-14.986-.097 7.65 1.644 14.85 8.276 14.85 3.13 0 6.867-.725 7.533-3.464 6.984-28.877 24.24-52.453 29.523-52.453 1.565 0 1.995 1.507 1.995 3.287 0 7.846-5.537 23.928-5.537 34.2 0 11.092 4.716 18.43 14.459 18.43 10.8 0 21.775-13.227 29.092-32.556 2.29 18.058 7.24 32.633 14.987 32.633 9.508 0 26.392-20.014 36.625-41.203 4.01.509 10.036.372 15.827-3.717-2.465 6.241-3.912 13.07-3.912 19.897 0 19.663 9.39 25.18 17.47 25.18 8.785 0 15.907-5.243 21.365-14.458 1.8 8.315 6.398 14.34 14.85 14.34 13.225 0 24.71-13.519 24.71-24.612 0-2.934-1.252-4.715-2.72-4.715zm-274.51 18.547c-5.342 0-7.435-5.38-7.435-13.401 0-13.93 9.528-37.193 19.604-37.193 4.402 0 6.065 5.185 6.065 11.524 0 14.145-9.059 39.07-18.235 39.07zm182.948-41.574c-3.189-3.796-4.343-8.961-4.343-13.559 0-5.673 2.074-10.467 4.558-10.467 2.485 0 3.248 2.446 3.248 5.85 0 5.693-2.035 14.008-3.463 18.176zm41.418 41.574c-5.34 0-7.434-6.182-7.434-13.401 0-13.441 9.528-37.193 19.682-37.193 4.402 0 5.967 5.146 5.967 11.524 0 14.145-8.902 39.07-18.215 39.07z" fill="#fff" fillRule="nonzero"/>
                    <defs>
                      <radialGradient id="canva1" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="scale(1469.491) rotate(-49.416 1.37 .302)"><stop offset="0" stopColor="#6420ff"/><stop offset="1" stopColor="#6420ff" stopOpacity="0"/></radialGradient>
                      <radialGradient id="canva2" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="rotate(54.703 42.717 594.194) scale(1657.122)"><stop offset="0" stopColor="#00c4cc"/><stop offset="1" stopColor="#00c4cc" stopOpacity="0"/></radialGradient>
                      <radialGradient id="canva3" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="matrix(1023 -1030 473.711 470.491 367 1684)"><stop offset="0" stopColor="#6420ff"/><stop offset="1" stopColor="#6420ff" stopOpacity="0"/></radialGradient>
                      <radialGradient id="canva4" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="matrix(595.999 1372 -2298.41 998.431 777 256)"><stop offset="0" stopColor="#00c4cc" stopOpacity=".73"/><stop offset="0" stopColor="#00c4cc"/><stop offset="1" stopColor="#00c4cc" stopOpacity="0"/></radialGradient>
                    </defs>
                  </svg>
                } />
              ]}
              title="Adobe Photoshop, Illustrator & Canva" subtitle="Photo Editing Softwares" percent={80} />
          </div>
          <div className="sticky top-40 z-20 shadow-sm">
            <SkillCard delay={2}
              icons={[
                <AppIcon key="pr" label="Pr" bg="#00005B" color="#9999FF" />, 
                <AppIcon key="ae" label="Ae" bg="#00005B" color="#9999FF" />,
                <AppIcon key="davinci" label="DaVinci" img="https://upload.wikimedia.org/wikipedia/commons/9/90/DaVinci_Resolve_17_logo.svg" bg="#111" />
              ]}
              title="Adobe Premiere Pro, After Effects & DaVinci Resolve" subtitle="Video Editing Softwares" percent={90} />
          </div>
          <div className="sticky top-40 z-30 shadow-sm">
            <SkillCard delay={3}
              icons={[
                <AppIcon key="fi" bg="#000000" svg={
                  <svg width="18" height="24" viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M19 28.5C24.2467 28.5 28.5 24.2467 28.5 19C28.5 13.7533 24.2467 9.5 19 9.5H9.5V28.5H19Z" fill="#F24E1E"/>
                    <path d="M9.5 9.5C9.5 4.25329 13.7533 0 19 0H9.5V9.5Z" fill="#FF7262"/>
                    <path d="M19 0C24.2467 0 28.5 4.25329 28.5 9.5H19V0Z" fill="#A259FF"/>
                    <path d="M9.5 28.5C9.5 33.7467 13.7533 38 19 38H9.5V28.5Z" fill="#1ABCFE"/>
                    <path d="M19 57C13.7533 57 9.5 52.7467 9.5 47.5C9.5 42.2533 13.7533 38 19 38C24.2467 38 28.5 42.2533 28.5 47.5C28.5 52.7467 24.2467 57 19 57Z" fill="#0ACF83"/>
                  </svg>
                } />, 
                <AppIcon key="xd" label="Xd" bg="#2A002A" color="#FF61F6" />
              ]}
              title="Figma & Adobe XD" subtitle="Web & App Designing Softwares" percent={80} />
          </div>
          <div className="sticky top-40 z-40 shadow-sm mt-5 sm:mt-6">
            <SkillCard delay={4}
              icons={[
                <AppIcon key="chatgpt" label="GPT" img="https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/chatgpt-icon.svg" bg="#fff" />,
                <AppIcon key="gemini" label="Gemini" img="https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/google-gemini-icon.svg" bg="#fff" />,
                <AppIcon key="gflow" bg="#000" svg={
                  <span className="text-white font-medium text-[12px] tracking-tight">Flow</span>
                } />,
                <AppIcon key="higgs" bg="#D6FF00" svg={
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[26px] h-[26px]">
                    <path d="M3 10 C 6 4, 11 10, 11 15 C 11 20, 18 20, 21 13" stroke="#111" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                } />
              ]}
              title="ChatGPT, Gemini AI, Google Flow & Higgsfield" subtitle="AI Tools & Platforms" percent={85} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ==================== SERVICES ==================== */
function ServiceRow({ tag, number, title, bullets, duration }) {
  return (
    <div className="reveal border-t border-white/10 py-8 sm:py-10 flex flex-col lg:flex-row lg:items-start gap-4 lg:gap-10 group">
      <div className="flex items-center gap-4 lg:gap-6 lg:w-64 shrink-0">
        <span className="border border-white/20 rounded-full px-4 py-1.5 text-xs sm:text-sm text-white/80 whitespace-nowrap group-hover:border-[#7FFF00]/50 transition-colors duration-300">{tag}</span>
        <span className="text-[#7FFF00] font-bold text-xl sm:text-2xl">/{number}</span>
      </div>
      <div className="flex-1">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-lg sm:text-xl font-semibold text-white group-hover:text-[#7FFF00] transition-colors duration-300">{title}</h3>
          <span className="hidden sm:flex items-center gap-1 text-xs text-white/35 shrink-0 mt-1"><Clock size={12} /> {duration}</span>
        </div>
        <ul className="mt-4 space-y-2">
          {bullets.map((b) => (
            <li key={b.label} className="flex gap-2 text-sm text-white/50">
              <Asterisk size={14} className="text-[#7FFF00] shrink-0 mt-0.5" />
              <span><span className="font-semibold text-white/80">{b.label}:</span> {b.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Services() {
  useReveal();
  return (
    <section className="bg-[#0c0c0c] text-white px-6 sm:px-10 lg:px-16 py-20 sm:py-28">
      <div className="reveal from-left"><Eyebrow><span className="text-[#7FFF00]">[03]</span><span className="text-white/60">&nbsp;— Services</span></Eyebrow></div>
      <h2 className="reveal delay-1 text-5xl sm:text-6xl font-normal tracking-[-0.04em] mt-4">Services</h2>
      <div className="mt-12">
        <ServiceRow tag="Graphic Designing" number="01" title="Social Media Posters And Brand Designing" duration="/1-2 days/"
          bullets={[{ label: "Posters", text: "Engaging social media visuals for brands." }, { label: "Logos", text: "Creative logo and brand identity design." }, { label: "Infographics", text: "Informative infographic and presentation visual designs." }]} />
        <ServiceRow tag="Video Editing" number="02" title="Reels, Short & Long Video" duration="/1-3 days/"
          bullets={[{ label: "Reels", text: "High impact reels editing for modern brands." }, { label: "Short Video", text: "Creative short video edits for brands and digital platforms." }, { label: "Long Video", text: "Professional long video edits for YouTube, interviews, and documentaries." }]} />
        <ServiceRow tag="Web & App Design" number="03" title="Webite & Application Design" duration="/1 - 4 weeks/"
          bullets={[{ label: "User-Centric Design", text: "Intuitive interfaces for smooth user experiences." }, { label: "Responsive Layouts", text: "Perfect display across all devices." }, { label: "Optimized Performance", text: "Fast, efficient, and reliable digital solutions." }]} />
        <div className="border-t border-white/10" />
      </div>
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="reveal num-pop relative bg-[#7FFF00] rounded-2xl p-6 sm:p-8 overflow-hidden min-h-[180px] flex flex-col justify-between card-hover">
          <p className="text-4xl sm:text-5xl font-normal tracking-[-0.04em] text-black">95+</p>
          <p className="text-sm text-black/70">Percent<br />customer satisfaction</p>
          <div className="absolute -bottom-12 -left-8 w-44 h-44 rounded-full border-[20px] border-black/10" />
        </div>
        <div className="reveal delay-2 num-pop relative bg-white text-black rounded-2xl p-6 sm:p-8 overflow-hidden min-h-[180px] flex flex-col justify-between card-hover">
          <p className="text-4xl sm:text-5xl font-normal tracking-[-0.04em]">15+</p>
          <p className="text-sm text-black/50">Projects<br />completed</p>
          <Asterisk className="absolute -bottom-8 -right-6 text-black/[0.06]" size={150} strokeWidth={1} style={{ animation: "spin-slow 20s linear infinite" }} />
        </div>
      </div>
    </section>
  );
}

/* ==================== CLIENT LOGOS ==================== */
const logoModules = import.meta.glob('./assets/logos/*.{png,jpg,jpeg,svg}', { eager: true, import: 'default' });
const allLogos = Object.values(logoModules);
const row1Logos = allLogos.slice(0, 8);
const row2Logos = allLogos.slice(8, 16).reverse();

function ClientLogos() {
  useReveal();
  const loop1 = [...row1Logos, ...row1Logos];
  const loop2 = [...row2Logos, ...row2Logos];
  return (
    <section className="bg-[#0c0c0c] text-white py-20 sm:py-28 overflow-hidden">
      <div className="px-6 sm:px-10 lg:px-16 text-center">
        <div className="reveal inline-flex"><Eyebrow><span className="text-[#7FFF00]">[04]</span><span className="text-white/60">&nbsp;— Clients</span></Eyebrow></div>
        <h2 className="reveal delay-1 text-4xl sm:text-5xl font-normal tracking-[-0.04em] mt-4">Brands I've worked with<span className="text-[#7FFF00]">.</span></h2>
      </div>
      <div className="marquee-wrapper mt-12 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] flex flex-col gap-6">
        <div className="marquee-track flex gap-5 w-max px-6">
          {loop1.map((logo, i) => (
            <div key={i} className="w-[200px] h-[100px] shrink-0 bg-white/[0.03] border border-white/5 rounded-2xl flex items-center justify-center p-2 hover:bg-white/[0.06] transition-colors">
              <img src={logo} alt="Client Logo" className={`${(logo.toLowerCase().includes('nearlook') || logo.includes('LOGO (r)') || logo.endsWith('/logo.png') || logo.toLowerCase().includes('zoro')) ? 'w-[75%] h-[75%]' : 'w-full h-full'} object-contain transition-all duration-300 hover:scale-110`} />
            </div>
          ))}
        </div>
        <div className="marquee-track-reverse flex gap-5 w-max px-6">
          {loop2.map((logo, i) => (
            <div key={i} className="w-[200px] h-[100px] shrink-0 bg-white/[0.03] border border-white/5 rounded-2xl flex items-center justify-center p-2 hover:bg-white/[0.06] transition-colors">
              <img src={logo} alt="Client Logo" className={`${(logo.toLowerCase().includes('nearlook') || logo.includes('LOGO (r)') || logo.endsWith('/logo.png') || logo.toLowerCase().includes('zoro')) ? 'w-[75%] h-[75%]' : 'w-full h-full'} object-contain transition-all duration-300 hover:scale-110`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ==================== FAQ ==================== */
const FAQS = [
  { q: "What is your typical project timeline?", a: "Timelines vary by scope — most graphic design work wraps in 1-2 days, video edits in 1-3 days, and web/app projects in 1-4 weeks." },
  { q: "What software or tools do you use?", a: "Adobe Photoshop, Illustrator, Premiere Pro, After Effects, Figma, Davinci Resolve and Adobe XD." },
  { q: "What types of projects have you worked on?", a: "Social media posters, brand identities, reels, short and long-form video, and web/app interfaces." },
  { q: "How do you approach a new project?", a: "I start with a discovery call to understand goals, then move through concept, draft, feedback, and final delivery." },
  { q: "What makes your work stand out?", a: "A blend of strong visual storytelling with technical polish — every piece is built to look good and perform." },
  { q: "Can you handle international projects?", a: "Yes — I work with clients across time zones and adapt my schedule to keep communication smooth." },
];

function FaqItem({ index, q, a, isOpen, onToggle }) {
  return (
    <div className="border border-black/10 rounded-2xl bg-white overflow-hidden transition-shadow duration-300 hover:shadow-[0_4px_20px_rgba(0,0,0,0.06)]">
      <button onClick={onToggle} className="w-full flex items-center justify-between gap-4 px-6 sm:px-8 py-5 text-left">
        <span className="flex items-center gap-3 sm:gap-5">
          <span className="text-black/30 text-sm">{String(index + 1).padStart(2, "0")}/</span>
          <span className="font-medium text-sm sm:text-base">{q}</span>
        </span>
        <span className={`flex items-center justify-center w-8 h-8 rounded-full bg-black/5 shrink-0 transition-all duration-300 ${isOpen ? "rotate-45 bg-[#7FFF00]" : ""}`}>
          <Plus size={16} />
        </span>
      </button>
      <div className="grid transition-all duration-400 ease-in-out" style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}>
        <div className="overflow-hidden">
          <p className="px-6 sm:px-8 pb-6 -mt-1 text-sm text-black/50 leading-relaxed">{a}</p>
        </div>
      </div>
    </div>
  );
}

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  useReveal();
  return (
    <section className="bg-[#f3f3f0] px-6 sm:px-10 lg:px-16 pt-20 sm:pt-28 pb-10 sm:pb-16">
      <div className="text-center mb-12">
        <div className="reveal inline-flex"><Eyebrow><span className="text-[#7FFF00]">[05]</span><span className="text-black/40">&nbsp;— FAQ</span></Eyebrow></div>
        <h2 className="reveal delay-1 mt-4 text-5xl sm:text-6xl font-normal tracking-[-0.04em]">Got Questions?</h2>
      </div>
      <div className="max-w-3xl mx-auto space-y-4">
        {FAQS.map((f, i) => (
          <div key={f.q} className={`reveal delay-${Math.min(i + 1, 5)}`}>
            <FaqItem index={i} q={f.q} a={f.a} isOpen={openIndex === i} onToggle={() => setOpenIndex(openIndex === i ? null : i)} />
          </div>
        ))}
      </div>
    </section>
  );
}

/* ==================== CONTACT LINKS ==================== */
function SocialCard({ name, icon, href, isGetInTouch }) {
  if (isGetInTouch) {
    return (
      <Link to="/contact" className="glow-pill relative bg-[#7FFF00] rounded-2xl p-6 sm:p-7 h-[150px] sm:h-[170px] flex flex-col justify-between card-hover">
        <span className="font-medium text-sm sm:text-base text-black">{name}</span>
        <ArrowDownRight className="self-end text-black" size={22} />
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer"
      className="relative bg-white rounded-2xl p-6 sm:p-7 h-[150px] sm:h-[170px] flex flex-col justify-between card-hover group">
      <span className="font-medium text-sm sm:text-base">{name}</span>
      <span className="self-end flex items-center justify-center w-9 h-9 rounded-full bg-[#7FFF00] text-black group-hover:scale-110 transition-transform duration-300">
        {icon}
      </span>
    </a>
  );
}

function ContactLinks() {
  useReveal();
  return (
    <section className="bg-[#f3f3f0] px-6 sm:px-10 lg:px-16 pt-4 sm:pt-6 pb-20 sm:pb-28">
      <div>
        <div className="reveal from-left inline-flex"><Eyebrow><span className="text-[#7FFF00]">[06]</span><span className="text-black/40">&nbsp;— Contact me</span></Eyebrow></div>
        <h2 className="reveal delay-1 mt-4 text-5xl sm:text-6xl font-normal tracking-[-0.04em]">I&apos;m all over the internet</h2>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-5">
          {[
            <SocialCard key="ig" name="Instagram" icon={<Instagram size={16} />} href="https://www.instagram.com/balaji._.t?igsi=MWVtbm01b292NHF0bA==" />,
            <SocialCard key="bh" name="Behance" icon={<span className="text-xs font-bold">Bē</span>} href="https://www.behance.net/balajit13" />,
            <SocialCard key="gh" name="GitHub" icon={<span>GH</span>} href="https://github.com/BalajiT18" />,
            <SocialCard key="li" name="Linkedin" icon={<span>IN</span>} href="https://www.linkedin.com/in/balaji-t-892112343/" />,
            <SocialCard key="ct" name="Get in touch" isGetInTouch={true} />,
          ].map((card, i) => (
            <div key={i} className={`reveal delay-${i + 1}`}>{card}</div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ==================== FINAL CTA / FOOTER ==================== */
function FinalCTA() {
  const navigate = useNavigate();
  useReveal();
  return (
    <section className="bg-[#0a0a0a] text-white">
      <div className="flex items-center justify-between px-6 sm:px-10 lg:px-16 py-5 border-b border-white/[0.08]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#7FFF00]" style={{ animation: "pulse-dot 2s ease-in-out infinite" }} />
          <span className="text-xs sm:text-sm font-medium text-white/70">Available for freelance</span>
        </div>
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-3 text-sm text-white/40 hover:text-white transition-colors group">
          Back to top
          <span className="flex items-center justify-center w-9 h-9 rounded-full bg-white text-black group-hover:-translate-y-1 transition-transform duration-300">
            <ArrowUp size={16} />
          </span>
        </button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 px-6 sm:px-10 lg:px-16 py-20 sm:py-28 relative overflow-hidden">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full border border-white/[0.06] pointer-events-none" style={{ left: "-120px" }} />
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[360px] h-[360px] rounded-full border border-white/[0.04] pointer-events-none" style={{ left: "-40px" }} />
        <div className="reveal from-left relative z-10">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-[-0.04em] leading-[1.05]">
            Let&apos;s create something extraordinary together<span className="text-[#7FFF00]">.</span>
          </h2>
          <p className="mt-8 text-white/35 text-sm sm:text-base">Let&apos;s make an impact</p>
        </div>
        <div className="reveal from-right delay-2 relative z-10">
          <div className="flex items-center gap-4 floating">
            <img src={balajiImg} alt="Balaji T"
              className="w-14 h-14 rounded-full object-cover ring-2 ring-white/10 shrink-0" />
            <div>
              <p className="font-semibold text-base">Balaji T</p>
              <p className="text-[11px] uppercase tracking-wide text-white/40 leading-snug mt-0.5">GRAPHIC DESIGNER I<br />VIDEO EDITOR</p>
            </div>
          </div>
          <p className="mt-10 text-xs text-white/35 uppercase tracking-wider font-medium">Contact me</p>
          <p className="mt-2 text-2xl sm:text-3xl font-semibold">+918668157170</p>
          <p className="mt-6 text-sm text-white/40 leading-relaxed max-w-sm">
            Hit me up if you&apos;re looking for a <span className="text-white/80 font-semibold">fast, reliable Designer / Editor</span> who can bring your vision to life
          </p>
          <div className="mt-8"><GreenPill onClick={() => navigate("/contact")}>Book a call</GreenPill></div>
        </div>
      </div>
    </section>
  );
}

/* ==================== HEADER ==================== */
function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`w-full bg-[#f3f3f0] px-6 sm:px-10 lg:px-16 py-6 flex items-center justify-between z-50 relative transition-shadow duration-300 ${scrolled ? "shadow-[0_2px_20px_rgba(0,0,0,0.06)]" : ""}`}
      style={{ position: "sticky", top: 0 }}>
      <div className="flex items-center gap-8">
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-[#2f2f2f]">
          <Link to="/" className="hover:text-black transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#7FFF00] after:transition-all after:duration-300 hover:after:w-full">Home</Link>
          <Link to="/contact" className="hover:text-black transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#7FFF00] after:transition-all after:duration-300 hover:after:w-full">About & Contact</Link>
        </nav>
        <Link to="/" className="md:hidden text-lg font-bold tracking-tight text-black">BALAJI T</Link>
      </div>
      <div className="flex items-center gap-6">
        <a href="https://wa.me/918668157170?text=Hi%20Balaji,%20I'm%20reaching%20out%20from%20your%20portfolio%20website.%20I'm%20interested%20in%20discussing%20a%20project%20with%20you!" target="_blank" rel="noopener noreferrer" className="group flex items-center h-10 px-2.5 rounded-full bg-[#25D366] text-white hover:scale-105 transition-all duration-300 shadow-sm cursor-pointer shrink-0">
          <svg className="shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
          </svg>
          <span className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 group-hover:max-w-[200px] group-hover:opacity-100 group-hover:ml-2 transition-all duration-300 ease-out font-semibold text-sm">
            Send message on WhatsApp
          </span>
        </a>
        <div className="hidden lg:flex items-center gap-1 text-sm text-[#2f2f2f]/60">
          <span>Email:</span>
          <a href="mailto:balajithiruppathi2003@gmail.com" className="hover:text-black transition-colors font-medium text-black">balajithiruppathi2003@gmail.com</a>
        </div>
        <Link to="/contact" className="hidden md:inline-block bg-[#2f2f2f] text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-black transition-all duration-200 hover:scale-105 hover:shadow-[0_4px_16px_rgba(0,0,0,0.15)]">
          Contact me
        </Link>
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.5 focus:outline-none">
          <span className={`w-6 h-0.5 bg-black transition-all duration-300 ${mobileMenuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`w-6 h-0.5 bg-black transition-all duration-300 ${mobileMenuOpen ? "opacity-0" : ""}`} />
          <span className={`w-6 h-0.5 bg-black transition-all duration-300 ${mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-[#f3f3f0] border-b border-black/10 px-6 py-6 flex flex-col gap-4 shadow-lg md:hidden z-50 animate-fade-up">
          <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-lg font-semibold text-black hover:text-black/60 transition-colors">Home</Link>

          <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="text-lg font-semibold text-black hover:text-black/60 transition-colors">About & Contact</Link>
          <div className="flex flex-col gap-1 text-sm border-t border-black/5 pt-4">
            <span className="text-black/40">Email:</span>
            <a href="mailto:balajithiruppathi2003@gmail.com" className="font-medium text-black hover:text-black/60 transition-colors">balajithiruppathi2003@gmail.com</a>
          </div>
          <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="bg-[#2f2f2f] text-white text-center py-3 rounded-full text-sm font-semibold hover:bg-black transition-colors mt-2">Contact me</Link>
        </div>
      )}
    </header>
  );
}

/* ==================== HERO ==================== */
function Hero() {
  return (
    <section className="bg-[#f3f3f0] text-black px-6 sm:px-10 lg:px-16 pt-16 pb-20 sm:pb-28 max-w-7xl mx-auto overflow-x-hidden">
      <style>{ANIMATION_STYLES}</style>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-3 flex flex-row lg:flex-col items-center lg:items-start gap-5 animate-slide-r">
          <img src={balajiImg} alt="Balaji T"
            className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover shadow-sm shrink-0 floating" />
          <div className="flex flex-col justify-center pt-2">
            <h2 className="text-xl font-bold tracking-tight text-[#111]">BALAJI T</h2>
            <p className="text-xs sm:text-[13px] font-semibold text-black/40 uppercase tracking-wider leading-tight mt-1 lg:mt-2">
              GRAPHIC DESIGNER |<br className="hidden lg:inline" /> VIDEO EDITOR
            </p>
          </div>
        </div>
        <div className="lg:col-span-9 flex flex-col gap-7 min-w-0">
          <div className="flex items-center gap-2 text-sm text-[#2f2f2f]/60 font-medium animate-fade-up">
            <span className="w-2.5 h-2.5 rounded-full bg-[#7FFF00] inline-block" style={{ animation: "pulse-dot 2s ease-in-out infinite" }} />
            <span>Available for freelance</span>
          </div>
          <h1 className="text-[#2f2f2f] tracking-[-0.04em] animate-fade-up delay-100 font-normal">
            <div className="flex flex-col text-5xl sm:text-7xl lg:text-[5.5rem] leading-[1] mb-0 sm:mb-0">
              <div className="flex flex-wrap sm:flex-nowrap items-center gap-x-2 sm:gap-x-4">
                <span>Hi! I&apos;m</span>
                <span className="inline-flex items-center justify-center bg-white px-6 sm:px-7 py-2 sm:py-2.5 rounded-[4rem] shadow-sm font-medium text-[24px] sm:text-4xl lg:text-[2.6rem] whitespace-nowrap select-none hover:shadow-md transition-shadow duration-300">
                  BALAJI T
                </span>
              </div>
              <div className="flex flex-nowrap items-center gap-x-2 sm:gap-x-4">
                <span>a</span>
                <span className="inline-flex items-center justify-center bg-[#2f2f2f] text-white px-5 sm:px-7 py-2 sm:py-2.5 rounded-[4rem] font-medium text-[16px] sm:text-[22px] md:text-3xl lg:text-[2.6rem] whitespace-nowrap select-none hover:bg-[#7FFF00] hover:text-black active:bg-[#7FFF00] active:text-black transition-colors duration-300 cursor-pointer">
                  Graphic Designer | Video Editor
                </span>
              </div>
              <div className="flex flex-wrap sm:flex-nowrap items-center gap-x-2 sm:gap-x-4">
                <span>from</span>
                <span className="inline-flex items-center justify-center bg-transparent border border-black/10 px-6 sm:px-7 py-2 sm:py-2.5 rounded-[4rem] font-medium text-[24px] sm:text-4xl lg:text-[2.6rem] whitespace-nowrap select-none hover:border-[#7FFF00] active:border-[#7FFF00] transition-colors duration-300 cursor-pointer">
                  THENI
                </span>
              </div>
            </div>
            <span className="block mt-2 sm:mt-1 text-[46px] sm:text-7xl lg:text-[5.5rem] font-normal tracking-[-0.04em] leading-[1.05] break-words text-[#2f2f2f]">
              Turning Ideas<br />
              into Visual<br />
              Experiences
            </span>
          </h1>
          <p className="text-[17px] sm:text-[19px] text-[#2f2f2f]/60 leading-[1.6] max-w-3xl animate-fade-up delay-200">
            Visual Designer skilled in graphic design, video editing, and digital creatives. Focused on crafting impactful visuals that tell stories and strengthen brands.
          </p>
          <div className="mt-2 animate-fade-up delay-300">
            <Link to="/contact"
              className="green-pill-btn group inline-flex items-center gap-4 rounded-full bg-[#7FFF00] pl-8 pr-3 py-3 font-semibold text-base text-black shadow-sm">
              See what i can do
              <span className="flex items-center justify-center w-10 h-10 rounded-full bg-white text-black group-hover:rotate-45 transition-transform duration-300 shadow-sm">
                <ArrowUpRight size={18} />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ==================== HOME PAGE ==================== */
function Home() {
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, []);
  return (
    <div className="min-h-screen bg-[#f3f3f0] text-black font-sans">
      <Header />
      <Hero />
      <FeaturedProjects />
      <ToolsAndSkills />
      <Services />
      <ClientLogos />
      <FAQ />
      <ContactLinks />
      <FinalCTA />
    </div>
  );
}

/* ==================== PROJECTS LIST PAGE ==================== */
function ProjectsPage() {
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, []);
  useReveal();

  const projects = [
    { to: "/projects/video-editing", img: "https://framerusercontent.com/images/WtPCTaqY4ygUwQrp8TLrF3VtHRs.jpeg", tag: "Video Editing", date: "Feb 4, 2026", title: "Projects", desc: "This work showcases strong video editing expertise with a focus on cinematic storytelling, seamless transitions, dynamic pacing, and professional color grading." },
    { to: "/projects/poster-design", img: "https://framerusercontent.com/images/8kjEi7kPovqSZRtEBN0dcUQDJtk.jpg", tag: "Posters", date: "Mar 10, 2025", title: "Graphic Design", desc: "These poster designs reflect my ability to communicate bold messages through minimal yet impactful visuals, with attention to layout, typography, and color harmony." },
    { to: "/projects/application-design", img: "https://framerusercontent.com/images/3Xc2c5A9llPKui1hrV5r1hGiAJg.jpeg", tag: "Application Design", date: "Mar 10, 2025", title: "SUBTRACK", desc: "The Subscription Management App project is about designing a user-friendly digital solution that helps individuals keep track of all their recurring payments in one place." },
    { to: "/projects/website-design", img: "https://framerusercontent.com/images/aLMBPQSAkB53dOJFeiT43tB7Nk.jpg", tag: "Web Design", date: "Dec 10, 2024", title: "Wanderlyst Travels", desc: "Wanderlyst is a visually engaging travel website designed to inspire and guide users in planning their perfect getaway." },
  ];

  return (
    <div className="min-h-screen bg-white text-[#111] font-sans flex flex-col page-enter">
      <Header />
      <div className="px-6 sm:px-10 lg:px-16 pt-20 pb-16 text-center">
        <div className="reveal inline-flex items-center gap-2 text-black/40 text-base font-medium mb-6">
          <span className="w-2 h-2 rounded-full bg-[#7FFF00]"></span>
          My recent projects
        </div>
        <h1 className="reveal delay-1 text-[4rem] sm:text-[5rem] lg:text-[6.5rem] leading-[0.95] font-normal tracking-tight">Selected work</h1>
      </div>
      <div className="px-6 sm:px-10 lg:px-16 pb-32 max-w-[1400px] mx-auto space-y-24 sm:space-y-32">
        {projects.map(({ to, img, tag, date, title, desc }, i) => (
          <div key={title} className="reveal flex flex-col gap-10">
            <Link to={to}>
              <img
                src={img}
                alt={title}
                className="img-reveal w-full rounded-[24px] object-cover cursor-pointer hover:shadow-[0_20px_60px_rgba(0,0,0,0.12)] transition-shadow duration-500"
              />
            </Link>
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-6 items-start px-2 sm:px-4">
              <div>
                <div className="reveal from-left flex flex-wrap items-center gap-x-4 gap-y-2 text-black/50 text-[15px] font-medium mb-6">
                  <span className="whitespace-nowrap">{"{"} {tag} {"}"}</span><span>{date}</span>
                </div>
                <h2 className={`reveal delay-${(i % 3) + 1} text-[2.5rem] sm:text-[3.5rem] font-normal mb-8 leading-tight`}>{title}</h2>
                <p className="reveal delay-2 text-black/60 text-[17px] sm:text-[19px] leading-[1.6] max-w-[800px]">{desc}</p>
              </div>
              <div className="reveal from-right mt-4 lg:mt-14">
                <Link to={to} className="inline-block bg-[#2f2f2f] text-white rounded-[32px] px-8 py-3.5 text-[15px] font-medium hover:bg-black hover:scale-105 transition-all duration-200">Learn more</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
      <FinalCTA />
    </div>
  );
}

/* ==================== CONTACT PAGE ==================== */
function ContactPage() {
  const [openIndex, setOpenIndex] = useState(null);
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, []);
  useReveal();

  return (
    <div className="min-h-screen bg-[#f3f3f0] text-black font-sans flex flex-col page-enter">
      <Header />
      <main className="px-6 sm:px-10 lg:px-16 pt-16 sm:pt-20 pb-24 max-w-7xl mx-auto w-full">
        <div className="reveal from-left inline-flex items-center gap-2 text-black/40 text-base font-medium mb-4">
          <span className="w-2.5 h-2.5 rounded-full bg-[#7FFF00]"></span>
          Available for freelance work
        </div>
        <h1 className="reveal delay-1 text-[4rem] sm:text-[5.5rem] lg:text-[7rem] leading-[0.95] font-normal tracking-tight mb-16 sm:mb-20">About me</h1>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <div className="reveal from-left flex flex-col">
            <div className="flex items-center gap-6 mb-6">
              <img src={balajiImg} alt="Balaji T" className="w-[72px] h-[72px] rounded-full object-cover floating" />
              <div className="flex items-center gap-3">
                <a href="https://www.instagram.com/balaji._.t?igsi=MWVtbm01b292NHF0bA==" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#f09433] via-[#e6683c] to-[#bc1888] text-white flex items-center justify-center hover:scale-110 transition-transform shadow-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                </a>
                <a href="https://wa.me/918668157170?text=Hi%20Balaji,%20I'm%20reaching%20out%20from%20your%20portfolio%20website.%20I'm%20interested%20in%20discussing%20a%20project%20with%20you!" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:scale-110 transition-transform shadow-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
                </a>
              </div>
            </div>
            <h2 className="text-[1.75rem] font-medium mb-3">Balaji T</h2>
            <p className="text-black/50 text-[17px] leading-[1.6] mb-8 max-w-[400px]">I'm a Graphic Designer and Video Editor passionate about crafting visually compelling stories and striking digital content.</p>
            {/* Photo grid — each image has img-reveal for wipe effect */}
            <div className="grid grid-cols-2 gap-3 rounded-2xl overflow-hidden">
              <div className="aspect-square overflow-hidden rounded-tl-2xl">
                <img src={mogoImg1} alt="Mogo Eats" className="img-reveal w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="aspect-square overflow-hidden rounded-tr-2xl">
                <img src={ademImg2} alt="Adem" className="img-reveal w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="aspect-square overflow-hidden rounded-bl-2xl">
                <img src={mysticImg7} alt="Mystic Media" className="img-reveal w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="aspect-square overflow-hidden rounded-br-2xl">
                <img src={gulfImg1} alt="Gulf Medical College" className="img-reveal w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
            </div>
          </div>
          <div className="reveal from-right delay-2 flex flex-col lg:-mt-4">
            <p className="text-[#2a2a2a] text-[21px] leading-[1.55] mb-8 max-w-[550px]">I'm a passionate Graphic Designer and Video Editor who creates dynamic, high-impact visuals and engaging video content. With a keen eye for aesthetics and storytelling, I focus on bringing ideas to life through creative and thoughtful design.</p>
            <p className="text-[#2a2a2a] text-[21px] leading-[1.55] mb-14">Let's create something amazing together!</p>
            <div className="reveal zoom bg-white rounded-[32px] p-8 sm:p-12 shadow-[0_4px_40px_rgba(0,0,0,0.03)] w-full max-w-[550px] hover:shadow-[0_8px_48px_rgba(0,0,0,0.07)] transition-shadow duration-400">
              <h3 className="text-[2rem] sm:text-[2.25rem] font-medium mb-10 tracking-tight">Let's get in touch</h3>
              <form action="https://formsubmit.co/balajithiruppathi2003@gmail.com" method="POST" className="flex flex-col gap-4">
                <input type="hidden" name="_subject" value="New submission from Portfolio Contact Form!" />
                <input type="hidden" name="_captcha" value="false" />
                <input type="text" name="name" required placeholder="Name" className="bg-[#f3f3f0] rounded-xl px-5 py-4 outline-none text-[15px] placeholder:text-black/30 border border-transparent focus:border-[#7FFF00] transition-all duration-200" />
                <input type="email" name="email" required placeholder="Email" className="bg-[#f3f3f0] rounded-xl px-5 py-4 outline-none text-[15px] placeholder:text-black/30 border border-transparent focus:border-[#7FFF00] transition-all duration-200" />
                <textarea name="message" required placeholder="Leave me a message" className="bg-[#f3f3f0] rounded-xl px-5 py-4 outline-none text-[15px] placeholder:text-black/30 min-h-[160px] resize-none border border-transparent focus:border-[#7FFF00] transition-all duration-200"></textarea>
                <button type="submit" className="bg-[#2a2a2a] text-white rounded-[32px] px-8 py-4 font-medium text-[15px] hover:bg-black transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_4px_20px_rgba(0,0,0,0.2)] self-stretch mt-2">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
      <section className="bg-white px-6 sm:px-10 lg:px-16 py-20 sm:py-32">
        <div className="text-center mb-16">
          <h2 className="reveal text-[4rem] sm:text-[5.5rem] tracking-tight font-normal">Got Questions?</h2>
        </div>
        <div className="max-w-[1000px] mx-auto space-y-4">
          {FAQS.slice(0, 4).map((f, i) => (
            <div key={f.q} className={`reveal delay-${i + 1}`}>
              <FaqItem index={i} q={f.q} a={f.a} isOpen={openIndex === i} onToggle={() => setOpenIndex(openIndex === i ? null : i)} />
            </div>
          ))}
        </div>
      </section>
      <FinalCTA />
    </div>
  );
}

/* ==================== SCROLL-PLAY VIDEO ==================== */
function ScrollPlayVideo({ src, poster }) {
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { video.play().then(() => setIsPlaying(true)).catch(() => {}); }
      else { video.pause(); setIsPlaying(false); }
    }, { threshold: 0.5 });
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  const togglePlay = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    const video = videoRef.current;
    if (!video) return;
    
    if (video.muted) {
      video.muted = false;
      video.play().then(() => setIsPlaying(true)).catch(console.error);
    } else if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(console.error);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div ref={containerRef} onClick={togglePlay} role="button" aria-label={isPlaying ? "Pause video" : "Play video"}
      className="relative rounded-[20px] sm:rounded-[28px] overflow-hidden bg-black aspect-video cursor-pointer group select-none hover:shadow-[0_20px_60px_rgba(0,0,0,0.2)] transition-shadow duration-400">
      <video preload="none" ref={videoRef} src={src} poster={poster} muted loop playsInline className="w-full h-full object-cover" />
      <div className={`absolute inset-0 flex items-center justify-center bg-black/20 transition-opacity duration-300 ${isPlaying ? "opacity-0 group-hover:opacity-100" : "opacity-100"}`}>
        <span className="flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/95 text-black shadow-lg group-hover:scale-110 transition-transform duration-300">
          {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
        </span>
      </div>
    </div>
  );
}



/* ==================== PROJECT SIDEBAR ==================== */
function ProjectSidebar() {
  return (
    <aside className="lg:sticky lg:top-24 self-start flex flex-col gap-8 h-max">
      <div className="reveal from-left">
        <p className="text-black/40 text-sm font-medium mb-3">Category</p>
        <p className="text-[19px] font-medium leading-snug">Graphic Designing And Video Editing</p>
      </div>
      <div className="reveal from-left delay-1 border-t border-black/10 pt-8">
        <p className="text-black/40 text-sm font-medium mb-3">Services</p>
        <p className="text-[19px] font-medium leading-relaxed">Social Media Poster, Branding Posters, Brochures, Pamphlets, Business Card, Reel Editing, Brand Editing, Short And Long Video Editing, App And Web Design</p>
      </div>
      <div className="reveal from-left delay-2 border-t border-black/10 pt-8">
        <a href="https://drive.google.com/drive/u/0/folders/1rgtLiLGtY3se8F-en8OQe3U2CL2Qm1GQ" target="_blank" rel="noopener noreferrer"
          className="group bg-[#7FFF00] text-black rounded-full px-6 py-3 font-medium hover:bg-[#66cc00] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_4px_20px_rgba(127,255,0,0.3)] inline-flex items-center gap-3 w-max">
          View Projects
          <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white text-black group-hover:rotate-45 transition-transform duration-300 shrink-0"><ArrowUpRight size={16} /></span>
        </a>
      </div>
    </aside>
  );
}

function ProjectIntroCopy() {
  return (
    <div className="reveal flex flex-col gap-6">
      <p className="text-[#111] text-[1.7rem] sm:text-[2rem] leading-[1.4] font-normal">
        The goal was to create a modern, elegant, and user-friendly website that would not only attract potential clients but also provide a seamless online experience.
      </p>
      <p className="text-black/50 text-[1.25rem] sm:text-[1.35rem] leading-[1.5]">
        I'm passionate about empowering creators with no-code web design tools. My mission is to bring your digital visions to life quickly and effectively.
      </p>
    </div>
  );
}

/* ==================== VIDEO EDITING PROJECT ==================== */
function VideoCard({ video, index }) {
  return (
    <Link to={`/projects/video-editing/${video.id}`} className="group flex flex-col gap-5 cursor-pointer reveal">
      <div className="relative rounded-[20px] sm:rounded-[28px] overflow-hidden bg-black aspect-video hover:shadow-[0_12px_40px_rgba(0,0,0,0.15)] transition-shadow duration-400">
        <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90" />
        <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/40 transition-colors">
          <span className="flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/95 text-black shadow-lg group-hover:scale-110 transition-transform duration-300">
            <Play size={24} fill="currentColor" className="ml-1" />
          </span>
        </div>
        <div className="absolute top-4 left-4">
          <span className="bg-black/60 backdrop-blur-sm text-white text-xs font-medium px-3 py-1.5 rounded-full">{video.tag}</span>
        </div>
        <div className="absolute top-4 right-4">
          <span className="bg-[#7FFF00] text-black text-xs font-bold px-2.5 py-1.5 rounded-full">{String(index + 1).padStart(2, "0")}</span>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <h3 className="text-lg sm:text-xl font-semibold group-hover:text-black/70 transition-colors">{video.title}</h3>
          <span className="flex items-center justify-center w-8 h-8 rounded-full bg-black/5 group-hover:bg-[#7FFF00] transition-colors shrink-0"><ArrowUpRight size={14} /></span>
        </div>
        <p className="text-black/50 text-sm leading-relaxed line-clamp-2">{video.shortCaption}</p>
        <div className="flex items-center gap-2 mt-1 flex-wrap">
          {video.tools.slice(0, 2).map((tool) => (
            <span key={tool} className="text-[11px] font-medium bg-black/5 text-black/60 px-2.5 py-1 rounded-full">{tool}</span>
          ))}
          <span className="text-[11px] text-black/35">{video.date}</span>
        </div>
      </div>
    </Link>
  );
}

function VideoEditingProject() {
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, []);
  useReveal();
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-white text-[#111] font-sans flex flex-col page-enter">
      <Header />
      <main className="px-6 sm:px-10 lg:px-16 pt-16 sm:pt-20 pb-24 max-w-[1400px] mx-auto w-full">
        <button onClick={() => navigate("/")}
          className="inline-flex items-center gap-2 text-sm text-black/40 hover:text-black transition-colors mb-6 group animate-slide-r">
          <span className="flex items-center justify-center w-7 h-7 rounded-full bg-black/5 group-hover:bg-black/10 group-hover:-translate-x-1 transition-all duration-200"><ArrowLeft size={14} /></span>
          Back to Home
        </button>
        <h1 className="reveal text-[4rem] sm:text-[5rem] lg:text-[6.5rem] leading-[0.95] font-normal tracking-tight mb-16">Projects</h1>
        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-12 lg:gap-20">
          <ProjectSidebar />
          <div className="flex flex-col gap-10">
            <ProjectIntroCopy />
            <div className="reveal zoom">
              <img src="https://framerusercontent.com/images/WtPCTaqY4ygUwQrp8TLrF3VtHRs.jpeg" alt="Video Editing Setup" className="w-full rounded-[24px] sm:rounded-[32px] object-cover hover:shadow-[0_12px_40px_rgba(0,0,0,0.1)] transition-shadow duration-400" />
            </div>
            <div className="mt-4">
              <div className="reveal from-left flex items-center gap-2 text-black/40 text-sm font-medium mb-8">
                <span className="w-2 h-2 rounded-full bg-[#7FFF00]" />Click a folder to explore
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 sm:gap-12">
                <div className="reveal zoom">
                  <AnimatedFolder 
                    to="/video-editing-folders"
                    title="Video Editing" 
                    subtitle="5 Projects"
                    bgClass="bg-indigo-700" 
                    tabBgClass="bg-indigo-800" 
                    frontBgClass="bg-gradient-to-br from-purple-500 to-indigo-500"
                    images={[
                      "https://framerusercontent.com/images/WtPCTaqY4ygUwQrp8TLrF3VtHRs.jpeg",
                      "https://framerusercontent.com/images/aLMBPQSAkB53dOJFeiT43tB7Nk.jpg",
                      "https://framerusercontent.com/images/3Xc2c5A9llPKui1hrV5r1hGiAJg.jpeg"
                    ]}
                  />
                </div>
                <div className="reveal zoom delay-2">
                  <AnimatedFolder 
                    to="/graphic-design-folders"
                    title="Graphic Design" 
                    subtitle="5 Projects"
                    bgClass="bg-blue-600" 
                    tabBgClass="bg-blue-700" 
                    frontBgClass="bg-gradient-to-br from-blue-500 to-blue-400"
                    images={[ademImg1, avatarMockup, gheeMockup]}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <FinalCTA />
    </div>
  );
}

/* ==================== VIDEO DETAIL PAGE ==================== */
function VideoDetailPage() {
  const { videoId } = useParams();
  const navigate = useNavigate();
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, [videoId]);
  useReveal();

  const video = VIDEO_PROJECTS.find((v) => v.id === videoId);
  if (!video) return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center font-sans">
      <Header />
      
      <p className="text-black/40 text-lg mt-20">Video not found.</p>
      <Link to="/projects/video-editing" className="mt-6 text-[#7FFF00] font-semibold underline">Back to Videos</Link>
    </div>
  );

  const currentIndex = VIDEO_PROJECTS.findIndex((v) => v.id === videoId);
  const prevVideo = VIDEO_PROJECTS[currentIndex - 1] || null;
  const nextVideo = VIDEO_PROJECTS[currentIndex + 1] || null;

  return (
    <div className="min-h-screen bg-white text-[#111] font-sans flex flex-col page-enter">
      <Header />
      <ProjectAnimationWrapper>
      <main className="px-6 sm:px-10 lg:px-16 pt-14 sm:pt-18 pb-24 max-w-[1400px] mx-auto w-full">
        <button onClick={() => navigate("/projects/video-editing")}
          className="inline-flex items-center gap-2 text-sm text-black/40 hover:text-black transition-colors mb-10 group animate-slide-r">
          <span className="flex items-center justify-center w-7 h-7 rounded-full bg-black/5 group-hover:bg-black/10 group-hover:-translate-x-1 transition-all duration-200"><ArrowLeft size={14} /></span>
          Back to Videos
        </button>
        <div className="mb-12 reveal">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-medium bg-[#7FFF00] text-black px-3 py-1.5 rounded-full">{video.tag}</span>
            <span className="text-black/40 text-sm">{video.date}</span>
          </div>
          <h1 className="text-[3rem] sm:text-[4.5rem] lg:text-[5.5rem] leading-[0.95] font-normal tracking-tight">{video.title}</h1>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-12 lg:gap-20">
          <aside className="lg:sticky lg:top-24 self-start flex flex-col gap-8 h-max">
            <div className="reveal from-left">
              <p className="text-black/40 text-xs font-semibold uppercase tracking-wider mb-2">Client</p>
              <p className="text-[17px] font-medium">{video.client}</p>
            </div>
            <div className="reveal from-left delay-1 border-t border-black/10 pt-8">
              <p className="text-black/40 text-xs font-semibold uppercase tracking-wider mb-3">Tools Used</p>
              <div className="flex flex-col gap-2">
                {video.tools.map((tool) => (
                  <span key={tool} className="inline-flex items-center gap-2 text-sm font-medium text-[#111]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#7FFF00] shrink-0" />{tool}
                  </span>
                ))}
              </div>
            </div>
            <div className="reveal from-left delay-2 border-t border-black/10 pt-8">
              <p className="text-black/40 text-xs font-semibold uppercase tracking-wider mb-3">Featured</p>
              <div className="flex flex-col gap-2">
                {video.featured.map((f) => (
                  <span key={f} className="inline-flex items-center gap-2 text-sm text-black/70">
                    <Asterisk size={12} className="text-[#7FFF00] shrink-0" />{f}
                  </span>
                ))}
              </div>
            </div>
            <div className="reveal from-left delay-3 border-t border-black/10 pt-8">
              <a href="https://drive.google.com/drive/u/0/folders/1rgtLiLGtY3se8F-en8OQe3U2CL2Qm1GQ" target="_blank" rel="noopener noreferrer"
                className="group bg-[#7FFF00] text-black rounded-full px-6 py-3 font-medium hover:bg-[#66cc00] transition-all duration-200 hover:-translate-y-1 inline-flex items-center gap-3 w-max">
                View All Projects
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white text-black group-hover:rotate-45 transition-transform duration-300 shrink-0"><ArrowUpRight size={16} /></span>
              </a>
            </div>
          </aside>
          <div className="flex flex-col gap-10">
            <div className="reveal zoom"><ScrollPlayVideo src={video.src} poster={video.thumbnail} /></div>
            <div className="reveal from-left delay-1 flex flex-col gap-5">
              <h2 className="text-2xl sm:text-3xl font-semibold">About this project</h2>
              <p className="text-black/60 text-[17px] sm:text-[19px] leading-[1.7]">{video.description}</p>
            </div>
            <div className="reveal delay-2 border-t border-black/10 pt-10">
              <h3 className="text-lg font-semibold mb-6">Project Highlights</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {video.featured.map((f, i) => (
                  <div key={f} className={`reveal delay-${i + 1} flex items-start gap-4 bg-[#f8f8f8] rounded-2xl p-5 hover:bg-[#f0f0f0] hover:-translate-y-1 transition-all duration-200`}>
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#7FFF00] text-black font-bold text-xs shrink-0 mt-0.5">{String(i + 1).padStart(2, "0")}</span>
                    <p className="text-sm font-medium text-[#111] leading-relaxed">{f}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="reveal delay-3 border-t border-black/10 pt-10 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {prevVideo ? (
                <Link to={`/projects/video-editing/${prevVideo.id}`} className="group flex flex-col gap-2 p-5 rounded-2xl border border-black/10 hover:border-black/20 hover:bg-black/[0.02] hover:-translate-y-1 transition-all duration-200">
                  <span className="text-xs text-black/40 font-medium flex items-center gap-1"><ArrowLeft size={12} /> Previous</span>
                  <span className="font-semibold text-[#111] group-hover:text-black/70 transition-colors">{prevVideo.title}</span>
                  <span className="text-xs text-black/40">{prevVideo.tag}</span>
                </Link>
              ) : <div />}
              {nextVideo ? (
                <Link to={`/projects/video-editing/${nextVideo.id}`} className="group flex flex-col gap-2 p-5 rounded-2xl border border-black/10 hover:border-black/20 hover:bg-black/[0.02] hover:-translate-y-1 transition-all duration-200 text-right">
                  <span className="text-xs text-black/40 font-medium flex items-center gap-1 justify-end">Next <ArrowUpRight size={12} /></span>
                  <span className="font-semibold text-[#111] group-hover:text-black/70 transition-colors">{nextVideo.title}</span>
                  <span className="text-xs text-black/40">{nextVideo.tag}</span>
                </Link>
              ) : <div />}
            </div>
          </div>
        </div>
      </main>
      </ProjectAnimationWrapper>

      <FinalCTA />
    </div>
  );
}

/* ==================== GRAPHIC DESIGN PROJECT ==================== */
function GraphicDesignProject() {
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, []);
  useReveal();
  const navigate = useNavigate();
  const GRAPHIC_DESIGN_IMAGES = [
    "https://framerusercontent.com/images/8kjEi7kPovqSZRtEBN0dcUQDJtk.jpg",
    "https://framerusercontent.com/images/lBIfrXjFcn8JTic5xBrwTVdzwQs.jpeg",
    "https://framerusercontent.com/images/9b3T9kJdMO03XpxhyFc5GopJrxk.png",
  ];
  return (
    <div className="min-h-screen bg-white text-[#111] font-sans flex flex-col page-enter">
      <Header />
      
      <ProjectAnimationWrapper>
      <main className="px-6 sm:px-10 lg:px-16 pt-16 sm:pt-20 pb-24 max-w-[1400px] mx-auto w-full">
        <button onClick={() => navigate("/")}
          className="inline-flex items-center gap-2 text-sm text-black/40 hover:text-black transition-colors mb-6 group animate-slide-r">
          <span className="flex items-center justify-center w-7 h-7 rounded-full bg-black/5 group-hover:bg-black/10 group-hover:-translate-x-1 transition-all duration-200"><ArrowLeft size={14} /></span>
          Back to Home
        </button>
        <h1 className="reveal text-[4rem] sm:text-[5rem] lg:text-[6.5rem] leading-[0.95] font-normal tracking-tight mb-16">Graphic Design</h1>
        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-12 lg:gap-20">
          <ProjectSidebar />
          <div className="flex flex-col gap-10">
            <ProjectIntroCopy />
            <div className="flex flex-col gap-10 sm:gap-12">
              {GRAPHIC_DESIGN_IMAGES.map((src, i) => (
                <div key={src} className={`reveal zoom delay-${i + 1}`}>
                  <img src={src} alt="Graphic design poster" className="w-full rounded-[20px] sm:rounded-[28px] object-cover hover:shadow-[0_12px_40px_rgba(0,0,0,0.1)] transition-shadow duration-400 hover:scale-[1.01] transition-transform" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      </ProjectAnimationWrapper>

      <FinalCTA />
    </div>
  );
}

/* ==================== SUBTRACK PROJECT ==================== */
function SubtrackProject() {
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, []);
  useReveal();
  return (
    <div className="min-h-screen bg-white text-[#111] font-sans flex flex-col page-enter">
      <Header />
      
      <ProjectAnimationWrapper>
      <main className="px-6 sm:px-10 lg:px-16 pt-16 sm:pt-20 pb-24 max-w-[1400px] mx-auto w-full">
        <h1 className="reveal text-[4rem] sm:text-[5rem] lg:text-[6.5rem] leading-[0.95] font-normal tracking-tight mb-16">SUBTRACK</h1>
        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-12 lg:gap-20">
          <ProjectSidebar />
          <div className="flex flex-col gap-10">
            <ProjectIntroCopy />
            <div className="reveal zoom"><img src="https://framerusercontent.com/images/3Xc2c5A9llPKui1hrV5r1hGiAJg.jpeg" alt="SUBTRACK app" className="w-full rounded-[24px] sm:rounded-[32px] object-cover hover:shadow-[0_12px_40px_rgba(0,0,0,0.1)] transition-shadow duration-400" /></div>
            <div className="reveal from-left delay-1 flex flex-col gap-6">
              <p className="text-black/60 text-[17px] sm:text-[19px] leading-[1.6]">The Subscription Management App project is about designing a user-friendly digital solution that helps individuals keep track of all their recurring payments in one place.</p>
            </div>
          </div>
        </div>
      </main>
      </ProjectAnimationWrapper>

      <FinalCTA />
    </div>
  );
}

/* ==================== WANDERLYST PROJECT ==================== */
function WanderlystProject() {
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, []);
  useReveal();
  return (
    <div className="min-h-screen bg-white text-[#111] font-sans flex flex-col page-enter">
      <Header />
      
      <ProjectAnimationWrapper>
      <main className="px-6 sm:px-10 lg:px-16 pt-16 sm:pt-20 pb-24 max-w-[1400px] mx-auto w-full">
        <h1 className="reveal text-[4rem] sm:text-[5rem] lg:text-[6.5rem] leading-[0.95] font-normal tracking-tight mb-16">Wanderlyst Travels</h1>
        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-12 lg:gap-20">
          <ProjectSidebar />
          <div className="flex flex-col gap-10">
            <ProjectIntroCopy />
            <div className="reveal zoom"><img src="https://framerusercontent.com/images/aLMBPQSAkB53dOJFeiT43tB7Nk.jpg" alt="Wanderlyst Travels" className="w-full rounded-[24px] sm:rounded-[32px] object-cover hover:shadow-[0_12px_40px_rgba(0,0,0,0.1)] transition-shadow duration-400" /></div>
            <div className="reveal from-left delay-1 flex flex-col gap-6">
              <p className="text-black/60 text-[17px] sm:text-[19px] leading-[1.6]">Wanderlyst is a visually engaging travel website designed to inspire and guide users in planning their perfect getaway, blending stunning visuals with smooth navigation.</p>
            </div>
          </div>
        </div>
      </main>
      </ProjectAnimationWrapper>

      <FinalCTA />
    </div>
  );
}

/* ==================== VIDEO EDITING FOLDERS PAGE ==================== */
function VideoEditingFoldersPage() {
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, []);
  useReveal();
  const navigate = useNavigate();
  
  const folders = [
    { title: "UGC / Talking head", subtitle: "7 Projects", to: "/video-editing-folders/ugc", images: [ugcImg3, ugcImg2, ugcImg1] },
    { title: "AI Video", subtitle: "5 Projects", to: "/video-editing-folders/ai-video", images: [aiImg3, aiImg2, aiImg1] },
    { title: "Motion Graphic", subtitle: "5 Projects", to: "/video-editing-folders/motion-graphic", images: [mg3, mg2, mg1] },
    { title: "Commercial", subtitle: "5 Projects", to: "/video-editing-folders/commercial", images: [c3, c2, c1] },
    { title: "Logo Animation", subtitle: "5 Projects", to: "/video-editing-folders/logo-animation", images: ["https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/Abirami_Traders_Logo_Animation_eefh9w.jpg", "https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/Dyman_Logo_Animation_jtdas4.jpg", "https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/kfc_logo_animation_htdp94.jpg"] },
  ];

  return (
    <div className="min-h-screen bg-white text-[#111] font-sans flex flex-col page-enter">
      <Header />
      <main className="px-6 sm:px-10 lg:px-16 pt-16 sm:pt-20 pb-24 max-w-[1400px] mx-auto w-full">
        <button onClick={() => navigate("/projects/video-editing")}
          className="inline-flex items-center gap-2 text-sm text-black/40 hover:text-black transition-colors mb-6 group animate-slide-r">
          <span className="flex items-center justify-center w-7 h-7 rounded-full bg-black/5 group-hover:bg-black/10 group-hover:-translate-x-1 transition-all duration-200"><ArrowLeft size={14} /></span>
          Back to Projects
        </button>
        <h1 className="reveal text-[4rem] sm:text-[5rem] lg:text-[6.5rem] leading-[0.95] font-normal tracking-tight mb-16">Video Editing</h1>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 sm:gap-12 mt-10">
          {folders.map((folder, idx) => (
            <div key={idx} className={`reveal zoom delay-${idx % 3}`}>
              <AnimatedFolder 
                to={folder.to}
                title={folder.title} 
                subtitle={folder.subtitle}
                bgClass="bg-[#00e075]" 
                tabBgClass="bg-[#00c065]" 
                frontBgClass="bg-gradient-to-br from-[#00ff87] to-[#60efff]"
                images={folder.images}
              />
            </div>
          ))}
        </div>
      </main>
      <FinalCTA />
    </div>
  );
}

/* ==================== UGC VIDEO PAGE ==================== */
function UgcVideoPage() {
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, []);
  useReveal();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white text-[#111] font-sans flex flex-col page-enter">
      <Header />
      
      <ProjectAnimationWrapper>
      <main className="px-6 sm:px-10 lg:px-16 pt-14 sm:pt-18 pb-24 max-w-[1400px] mx-auto w-full flex-grow">
        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-12 lg:gap-20">
          <aside className="lg:sticky lg:top-24 self-start flex flex-col gap-8 h-max">
            <div>
              <button onClick={() => navigate("/video-editing-folders")}
                className="inline-flex items-center gap-2 text-sm text-black/40 hover:text-black transition-colors mb-6 group animate-slide-r">
                <span className="flex items-center justify-center w-7 h-7 rounded-full bg-black/5 group-hover:bg-black/10 group-hover:-translate-x-1 transition-all duration-200"><ArrowLeft size={14} /></span>
                Back to Folders
              </button>
              <div className="reveal flex flex-col items-start gap-4">
                <h1 className="text-[3rem] sm:text-[4.5rem] lg:text-[5.5rem] leading-[0.95] font-normal tracking-tight break-words">Video Editing</h1>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-medium bg-[#7FFF00] text-black px-3 py-1.5 rounded-full">UGC / Talking Head</span>
                  <span className="text-black/40 text-sm">Latest</span>
                </div>
              </div>
            </div>
            
            <div className="reveal from-left pt-6 border-t border-black/10 mt-2">
              <p className="text-black/40 text-xs font-semibold uppercase tracking-wider mb-2">Brands We've Worked With</p>
              <div className="flex flex-col gap-1 mt-1">
                <p className="text-[17px] font-medium">MogoEats</p>
                <p className="text-[17px] font-medium">Dyman Dental Clinic</p>
                <p className="text-[17px] font-medium">Go Adem</p>
                <p className="text-[17px] font-medium">Nearlook</p>
                <p className="text-[17px] font-medium">Magizhvanam Sports</p>
              </div>
            </div>
            <div className="reveal from-left delay-1 border-t border-black/10 pt-8">
              <p className="text-black/40 text-xs font-semibold uppercase tracking-wider mb-3">Softwares Used</p>
              <div className="flex flex-col gap-2">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#7FFF00] shrink-0" />Premiere Pro</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#7FFF00] shrink-0" />After Effects</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#7FFF00] shrink-0" />DaVinci Resolve</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#7FFF00] shrink-0" />CapCut</span>
              </div>
            </div>
            <div className="reveal from-left delay-2 border-t border-black/10 pt-8">
              <p className="text-black/40 text-xs font-semibold uppercase tracking-wider mb-3">AI Tools</p>
              <div className="flex flex-col gap-2">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#7FFF00] shrink-0" />ChatGPT</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#7FFF00] shrink-0" />Gemini AI</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#7FFF00] shrink-0" />Google Flow</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#7FFF00] shrink-0" />Higgsfield</span>
              </div>
            </div>
          </aside>
          <div className="flex flex-col gap-10 lg:pt-2">
            <div className="reveal slide-up -mt-2">
              <h2 className="text-2xl font-bold mb-4">Authentic Storytelling</h2>
              <p className="text-black/60 text-lg leading-relaxed mb-2">
                User-Generated Content (UGC) is the driving force behind modern social media marketing. In these projects, I transform raw, authentic footage into high-performing, scroll-stopping videos. By utilizing dynamic captions, fast-paced jump cuts, and trendy audio elements, I ensure the content feels native to platforms like TikTok, Instagram Reels, and YouTube Shorts while maintaining a polished, brand-safe aesthetic that drives conversions and maximizes viewer retention.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="reveal zoom flex justify-center bg-gray-50 rounded-[24px] py-10 px-4">
                <div className="relative w-full max-w-[400px] aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl">
                  <video preload="none" 
                    className="w-full h-full bg-black"
                    src="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/v1784017777/Copy_of_nearlook_ai_2_hqguss.mp4"
                    poster="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/v1784017777/Copy_of_nearlook_ai_2_hqguss.jpg" 
                    controls
                    playsInline>
                  </video>
                </div>
              </div>
              <div className="reveal zoom delay-1 flex justify-center bg-gray-50 rounded-[24px] py-10 px-4">
                <div className="relative w-full max-w-[400px] aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl">
                  <video preload="none" 
                    className="w-full h-full bg-black"
                    src="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/v1784021877/Copy_of_NL_Intern_Video_oqzwz4.mp4" poster="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/v1784021877/Copy_of_NL_Intern_Video_oqzwz4.jpg" 
                    controls
                    playsInline>
                  </video>
                </div>
              </div>
              <div className="reveal zoom delay-2 flex justify-center bg-gray-50 rounded-[24px] py-10 px-4">
                <div className="relative w-full max-w-[400px] aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl">
                  <video preload="none" 
                    className="w-full h-full bg-black"
                    src="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/Copy_of_nl_ai4_1_tgzuiq.mp4" 
                    poster="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/Copy_of_nl_ai4_1_tgzuiq.jpg" 
                    controls
                    playsInline>
                  </video>
                </div>
              </div>
              <div className="reveal zoom flex justify-center bg-gray-50 rounded-[24px] py-10 px-4">
                <div className="relative w-full max-w-[400px] aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl">
                  <video preload="none" 
                    className="w-full h-full bg-black"
                    src="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/Copy_of_video7_1_xwe2oj.mp4" 
                    poster="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/Copy_of_video7_1_xwe2oj.jpg" 
                    controls
                    playsInline>
                  </video>
                </div>
              </div>
              <div className="reveal zoom delay-1 flex justify-center bg-gray-50 rounded-[24px] py-10 px-4">
                <div className="relative w-full max-w-[400px] aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl">
                  <video preload="none" 
                    className="w-full h-full bg-black"
                    src="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/Copy_of_video_9_wonnjn.mp4" 
                    poster="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/Copy_of_video_9_wonnjn.jpg" 
                    controls
                    playsInline>
                  </video>
                </div>
              </div>
              <div className="reveal zoom delay-2 flex justify-center bg-gray-50 rounded-[24px] py-10 px-4">
                <div className="relative w-full max-w-[400px] aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl">
                  <video preload="none" 
                    className="w-full h-full bg-black"
                    src="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/Copy_of_video_10_mngz3c.mp4" 
                    poster="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/Copy_of_video_10_mngz3c.jpg" 
                    controls
                    playsInline>
                  </video>
                </div>
              </div>
              <div className="reveal zoom flex justify-center bg-gray-50 rounded-[24px] py-10 px-4 sm:col-span-2 lg:col-span-1">
                <div className="relative w-full max-w-[400px] aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl">
                  <video preload="none" 
                    className="w-full h-full bg-black"
                    src="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/Copy_of_NL_AI3_i070vf.mp4" 
                    poster="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/Copy_of_NL_AI3_i070vf.jpg" 
                    controls
                    playsInline>
                  </video>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      </ProjectAnimationWrapper>
      <FinalCTA />
    </div>
  );
}

/* ==================== COMMERCIAL VIDEO PAGE ==================== */
function CommercialVideoPage() {
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, []);
  useReveal();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white text-[#111] font-sans flex flex-col page-enter">
      <Header />
      
      <ProjectAnimationWrapper>
      <main className="px-6 sm:px-10 lg:px-16 pt-14 sm:pt-18 pb-24 max-w-[1400px] mx-auto w-full flex-grow">
        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-12 lg:gap-20">
          <aside className="lg:sticky lg:top-24 self-start flex flex-col gap-8 h-max">
            <div>
              <button onClick={() => navigate("/video-editing-folders")}
                className="inline-flex items-center gap-2 text-sm text-black/40 hover:text-black transition-colors mb-6 group animate-slide-r">
                <span className="flex items-center justify-center w-7 h-7 rounded-full bg-black/5 group-hover:bg-black/10 group-hover:-translate-x-1 transition-all duration-200"><ArrowLeft size={14} /></span>
                Back to Folders
              </button>
              <div className="reveal flex flex-col items-start gap-4">
                <h1 className="text-[3rem] sm:text-[4.5rem] lg:text-[5.5rem] leading-[0.95] font-normal tracking-tight break-words">Video Editing</h1>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-medium bg-[#7FFF00] text-black px-3 py-1.5 rounded-full">Commercial</span>
                  <span className="text-black/40 text-sm">Latest</span>
                </div>
              </div>
            </div>
            
            <div className="reveal from-left pt-6 border-t border-black/10 mt-2">
              <p className="text-black/40 text-xs font-semibold uppercase tracking-wider mb-2">Brands We've Worked With</p>
              <div className="flex flex-col gap-1 mt-1">
                <p className="text-[17px] font-medium">MogoEats</p>
                <p className="text-[17px] font-medium">Dyman Dental Clinic</p>
                <p className="text-[17px] font-medium">Go Adem</p>
                <p className="text-[17px] font-medium">Nearlook</p>
                <p className="text-[17px] font-medium">Magizhvanam Sports</p>
              </div>
            </div>
            <div className="reveal from-left delay-1 border-t border-black/10 pt-8">
              <p className="text-black/40 text-xs font-semibold uppercase tracking-wider mb-3">Softwares Used</p>
              <div className="flex flex-col gap-2">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#7FFF00] shrink-0" />Premiere Pro</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#7FFF00] shrink-0" />After Effects</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#7FFF00] shrink-0" />DaVinci Resolve</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#7FFF00] shrink-0" />CapCut</span>
              </div>
            </div>
            <div className="reveal from-left delay-2 border-t border-black/10 pt-8">
              <p className="text-black/40 text-xs font-semibold uppercase tracking-wider mb-3">AI Tools</p>
              <div className="flex flex-col gap-2">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#7FFF00] shrink-0" />ChatGPT</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#7FFF00] shrink-0" />Gemini AI</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#7FFF00] shrink-0" />Google Flow</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#7FFF00] shrink-0" />Higgsfield</span>
              </div>
            </div>
          </aside>
          <div className="flex flex-col gap-10 lg:pt-2">
            <div className="reveal slide-up -mt-2">
              <h2 className="text-2xl font-bold mb-4">Driving Brand Success</h2>
              <p className="text-black/60 text-lg leading-relaxed mb-2">
                Commercial video editing is all about conveying a brand's message with clarity, impact, and high production value. These projects involve meticulously weaving together high-quality visuals, professional voiceovers, and precise color grading to craft narratives that resonate with target audiences. From promotional campaigns to product launches, my commercial editing process ensures that every frame aligns perfectly with the brand's identity and marketing objectives.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">

              <div className="reveal zoom flex justify-center bg-gray-50 rounded-[24px] py-10 px-4">
                <div className="relative w-full max-w-[400px] aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl">
                  <video preload="none" 
                    className="w-full h-full bg-black"
                    src="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/v1784026560/zoro_garments1_zanphg.mp4" poster="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/v1784026560/zoro_garments1_zanphg.jpg" 
                    controls
                    playsInline>
                  </video>
                </div>
              </div>
              <div className="reveal zoom delay-1 flex justify-center bg-gray-50 rounded-[24px] py-10 px-4">
                <div className="relative w-full max-w-[400px] aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl">
                  <video preload="none" 
                    className="w-full h-full bg-black"
                    src="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/v1784026577/video_3_final_qc_ujd389.mp4" poster="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/v1784026577/video_3_final_qc_ujd389.jpg" 
                    controls
                    playsInline>
                  </video>
                </div>
              </div>
              <div className="reveal zoom delay-2 flex justify-center bg-gray-50 rounded-[24px] py-10 px-4">
                <div className="relative w-full max-w-[400px] aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl">
                  <video preload="none" 
                    className="w-full h-full bg-black"
                    src="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/v1784030913/video_4_final_oobajm.mp4" poster="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/v1784030913/video_4_final_oobajm.jpg" 
                    controls
                    playsInline>
                  </video>
                </div>
              </div>
              <div className="reveal zoom flex justify-center bg-gray-50 rounded-[24px] py-10 px-4">
                <div className="relative w-full max-w-[400px] aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl">
                  <video preload="none" 
                    className="w-full h-full bg-black"
                    src="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/Copy_of_video11_1_lipuly.mp4" 
                    poster="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/Copy_of_video11_1_lipuly.jpg" 
                    controls
                    playsInline>
                  </video>
                </div>
              </div>
              <div className="reveal zoom delay-1 flex justify-center bg-gray-50 rounded-[24px] py-10 px-4 sm:col-span-2 lg:col-span-1">
                <div className="relative w-full max-w-[400px] aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl">
                  <video preload="none" 
                    className="w-full h-full bg-black"
                    src="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/Copy_of_video13_1_soyoik.mp4" 
                    poster="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/Copy_of_video13_1_soyoik.jpg" 
                    controls
                    playsInline>
                  </video>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      </ProjectAnimationWrapper>
      <FinalCTA />
    </div>
  );
}

/* ==================== MOTION GRAPHIC VIDEO PAGE ==================== */
function MotionGraphicVideoPage() {
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, []);
  useReveal();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white text-[#111] font-sans flex flex-col page-enter">
      <Header />
      
      <ProjectAnimationWrapper>
      <main className="px-6 sm:px-10 lg:px-16 pt-14 sm:pt-18 pb-24 max-w-[1400px] mx-auto w-full flex-grow">
        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-12 lg:gap-20">
          <aside className="lg:sticky lg:top-24 self-start flex flex-col gap-8 h-max">
            <div>
              <button onClick={() => navigate("/video-editing-folders")}
                className="inline-flex items-center gap-2 text-sm text-black/40 hover:text-black transition-colors mb-6 group animate-slide-r">
                <span className="flex items-center justify-center w-7 h-7 rounded-full bg-black/5 group-hover:bg-black/10 group-hover:-translate-x-1 transition-all duration-200"><ArrowLeft size={14} /></span>
                Back to Folders
              </button>
              <div className="reveal flex flex-col items-start gap-4">
                <h1 className="text-[3rem] sm:text-[4.5rem] lg:text-[5.5rem] leading-[0.95] font-normal tracking-tight break-words">Video Editing</h1>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-medium bg-[#7FFF00] text-black px-3 py-1.5 rounded-full">Motion Graphic</span>
                  <span className="text-black/40 text-sm">Latest</span>
                </div>
              </div>
            </div>
            
            <div className="reveal from-left pt-6 border-t border-black/10 mt-2">
              <p className="text-black/40 text-xs font-semibold uppercase tracking-wider mb-2">Brands We've Worked With</p>
              <div className="flex flex-col gap-1 mt-1">
                <p className="text-[17px] font-medium">MogoEats</p>
                <p className="text-[17px] font-medium">Dyman Dental Clinic</p>
                <p className="text-[17px] font-medium">Go Adem</p>
                <p className="text-[17px] font-medium">Nearlook</p>
                <p className="text-[17px] font-medium">Magizhvanam Sports</p>
              </div>
            </div>
            <div className="reveal from-left delay-1 border-t border-black/10 pt-8">
              <p className="text-black/40 text-xs font-semibold uppercase tracking-wider mb-3">Softwares Used</p>
              <div className="flex flex-col gap-2">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#7FFF00] shrink-0" />Premiere Pro</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#7FFF00] shrink-0" />After Effects</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#7FFF00] shrink-0" />DaVinci Resolve</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#7FFF00] shrink-0" />CapCut</span>
              </div>
            </div>
            <div className="reveal from-left delay-2 border-t border-black/10 pt-8">
              <p className="text-black/40 text-xs font-semibold uppercase tracking-wider mb-3">AI Tools</p>
              <div className="flex flex-col gap-2">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#7FFF00] shrink-0" />ChatGPT</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#7FFF00] shrink-0" />Gemini AI</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#7FFF00] shrink-0" />Google Flow</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#7FFF00] shrink-0" />Higgsfield</span>
              </div>
            </div>
          </aside>
          <div className="flex flex-col gap-10 lg:pt-2">
            <div className="reveal slide-up -mt-2">
              <h2 className="text-2xl font-bold mb-4">Visualizing Concepts</h2>
              <p className="text-black/60 text-lg leading-relaxed mb-2">
                Motion graphics breathe life into static concepts, transforming complex ideas into easily digestible and visually stunning animations. In these projects, I leverage keyframing, typography, and vector animation to create dynamic visual sequences. Whether it's an explainer video, a title sequence, or engaging social media assets, motion graphics add a layer of professionalism and excitement that captures attention immediately.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">

              <div className="reveal zoom flex justify-center bg-gray-50 rounded-[24px] py-10 px-4">
                <div className="relative w-full max-w-[400px] aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl">
                  <video preload="none" 
                    className="w-full h-full bg-black"
                    src="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/Copy_of_iPhone_17_Pro_Motion_Graphics_zcmlzf.mp4" 
                    poster="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/Copy_of_iPhone_17_Pro_Motion_Graphics_zcmlzf.jpg" 
                    controls
                    playsInline>
                  </video>
                </div>
              </div>
              <div className="reveal zoom delay-1 flex justify-center bg-gray-50 rounded-[24px] py-10 px-4">
                <div className="relative w-full max-w-[400px] aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl">
                  <video preload="none" 
                    className="w-full h-full bg-black"
                    src="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/Copy_of_kfc_final_1_fbaxst.mp4" 
                    poster="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/Copy_of_kfc_final_1_fbaxst.jpg" 
                    controls
                    playsInline>
                  </video>
                </div>
              </div>
              <div className="reveal zoom delay-2 flex justify-center bg-gray-50 rounded-[24px] py-10 px-4">
                <div className="relative w-full max-w-[400px] aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl">
                  <video preload="none" 
                    className="w-full h-full bg-black"
                    src="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/Copy_of_zoro_5_gmifts.mp4" 
                    poster="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/Copy_of_zoro_5_gmifts.jpg" 
                    controls
                    playsInline>
                  </video>
                </div>
              </div>
              <div className="reveal zoom flex justify-center bg-gray-50 rounded-[24px] py-10 px-4">
                <div className="relative w-full max-w-[400px] aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl">
                  <video preload="none" 
                    className="w-full h-full bg-black"
                    src="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/Copy_of_zoro4_rj21b8.mp4" 
                    poster="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/Copy_of_zoro4_rj21b8.jpg" 
                    controls
                    playsInline>
                  </video>
                </div>
              </div>
              <div className="reveal zoom delay-1 flex justify-center bg-gray-50 rounded-[24px] py-10 px-4 sm:col-span-2 lg:col-span-1">
                <div className="relative w-full max-w-[400px] aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl">
                  <video preload="none" 
                    className="w-full h-full bg-black"
                    src="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/Copy_of_Nearlook_Motion_Graphic_Reels_xaytkp.mp4" 
                    poster="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/Copy_of_Nearlook_Motion_Graphic_Reels_xaytkp.jpg" 
                    controls
                    playsInline>
                  </video>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      </ProjectAnimationWrapper>
      <FinalCTA />
    </div>
  );
}

/* ==================== AI VIDEO PAGE ==================== */
function AiVideoPage() {
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, []);
  useReveal();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white text-[#111] font-sans flex flex-col page-enter">
      <Header />
      
      <ProjectAnimationWrapper>
      <main className="px-6 sm:px-10 lg:px-16 pt-14 sm:pt-18 pb-24 max-w-[1400px] mx-auto w-full flex-grow">
        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-12 lg:gap-20">
          <aside className="lg:sticky lg:top-24 self-start flex flex-col gap-8 h-max">
            <div>
              <button onClick={() => navigate("/video-editing-folders")}
                className="inline-flex items-center gap-2 text-sm text-black/40 hover:text-black transition-colors mb-6 group animate-slide-r">
                <span className="flex items-center justify-center w-7 h-7 rounded-full bg-black/5 group-hover:bg-black/10 group-hover:-translate-x-1 transition-all duration-200"><ArrowLeft size={14} /></span>
                Back to Folders
              </button>
              <div className="reveal flex flex-col items-start gap-4">
                <h1 className="text-[3rem] sm:text-[4.5rem] lg:text-[5.5rem] leading-[0.95] font-normal tracking-tight break-words">Video Editing</h1>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-medium bg-[#7FFF00] text-black px-3 py-1.5 rounded-full">AI Video</span>
                  <span className="text-black/40 text-sm">Latest</span>
                </div>
              </div>
            </div>
            
            <div className="reveal from-left pt-6 border-t border-black/10 mt-2">
              <p className="text-black/40 text-xs font-semibold uppercase tracking-wider mb-2">Brands We've Worked With</p>
              <div className="flex flex-col gap-1 mt-1">
                <p className="text-[17px] font-medium">MogoEats</p>
                <p className="text-[17px] font-medium">Dyman Dental Clinic</p>
                <p className="text-[17px] font-medium">Go Adem</p>
                <p className="text-[17px] font-medium">Nearlook</p>
                <p className="text-[17px] font-medium">Magizhvanam Sports</p>
              </div>
            </div>
            <div className="reveal from-left delay-1 border-t border-black/10 pt-8">
              <p className="text-black/40 text-xs font-semibold uppercase tracking-wider mb-3">Softwares Used</p>
              <div className="flex flex-col gap-2">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#7FFF00] shrink-0" />Premiere Pro</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#7FFF00] shrink-0" />After Effects</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#7FFF00] shrink-0" />DaVinci Resolve</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#7FFF00] shrink-0" />CapCut</span>
              </div>
            </div>
            <div className="reveal from-left delay-2 border-t border-black/10 pt-8">
              <p className="text-black/40 text-xs font-semibold uppercase tracking-wider mb-3">AI Tools</p>
              <div className="flex flex-col gap-2">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#7FFF00] shrink-0" />ChatGPT</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#7FFF00] shrink-0" />Gemini AI</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#7FFF00] shrink-0" />Google Flow</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#7FFF00] shrink-0" />Higgsfield</span>
              </div>
            </div>
          </aside>
          <div className="flex flex-col gap-10 lg:pt-2">
            <div className="reveal slide-up -mt-2">
              <h2 className="text-2xl font-bold mb-4">The Future of Media</h2>
              <p className="text-black/60 text-lg leading-relaxed mb-2">
                AI Video production represents the cutting edge of digital content creation. By integrating advanced artificial intelligence tools into the editing workflow, I can generate hyper-realistic visuals, synthesize voiceovers, and enhance footage in ways previously unimaginable. These projects showcase how AI can be harnessed to streamline production, create unique visual styles, and push the boundaries of traditional video editing.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">

              <div className="reveal zoom delay-1 flex justify-center bg-gray-50 rounded-[24px] py-10 px-4">
                <div className="relative w-full max-w-[400px] aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl">
                  <video preload="none" 
                    className="w-full h-full bg-black"
                    src="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/v1784024728/led_video_ikiux2.mp4" poster="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/v1784024728/led_video_ikiux2.jpg" 
                    controls
                    playsInline>
                  </video>
                </div>
              </div>
              <div className="reveal zoom delay-2 flex justify-center bg-gray-50 rounded-[24px] py-10 px-4">
                <div className="relative w-full max-w-[400px] aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl">
                  <video preload="none" 
                    className="w-full h-full bg-black"
                    src="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/v1784024470/nearlook_ai_2_oopxiy.mp4" poster="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/v1784024470/nearlook_ai_2_oopxiy.jpg" 
                    controls
                    playsInline>
                  </video>
                </div>
              </div>
              <div className="reveal zoom delay-3 flex justify-center bg-gray-50 rounded-[24px] py-10 px-4">
                <div className="relative w-full max-w-[400px] aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl">
                  <video preload="none" 
                    className="w-full h-full bg-black"
                    src="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/v1784025603/NL_Intern_Video_wsxc0f.mp4" poster="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/v1784025603/NL_Intern_Video_wsxc0f.jpg" 
                    controls
                    playsInline>
                  </video>
                </div>
              </div>
              <div className="reveal zoom delay-1 flex justify-center bg-gray-50 rounded-[24px] py-10 px-4">
                <div className="relative w-full max-w-[400px] aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl">
                  <video preload="none" 
                    className="w-full h-full bg-black"
                    src="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/Copy_of_NL_AI3_i070vf.mp4" 
                    poster="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/Copy_of_NL_AI3_i070vf.jpg" 
                    controls
                    playsInline>
                  </video>
                </div>
              </div>
              <div className="reveal zoom delay-2 flex justify-center bg-gray-50 rounded-[24px] py-10 px-4">
                <div className="relative w-full max-w-[400px] aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl">
                  <video preload="none" 
                    className="w-full h-full bg-black"
                    src="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/Copy_of_nl_ai4_1_tgzuiq.mp4" 
                    poster="https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/Copy_of_nl_ai4_1_tgzuiq.jpg" 
                    controls
                    playsInline>
                  </video>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      </ProjectAnimationWrapper>
      <FinalCTA />
    </div>
  );
}

/* ==================== LOGO ANIMATION VIDEO PAGE ==================== */
function LogoAnimationVideoPage() {
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, []);
  useReveal();
  const navigate = useNavigate();

  const logoVideos = [
    {
      id: "abirami-traders",
      title: "Abirami Traders Logo Animation",
      brand: "Abirami Traders",
      src: "https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/Abirami_Traders_Logo_Animation_eefh9w.mp4",
      poster: "https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/Abirami_Traders_Logo_Animation_eefh9w.jpg",
    },
    {
      id: "dyman-logo",
      title: "Dyman Logo Animation",
      brand: "Dyman Dental Clinic",
      src: "https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/Dyman_Logo_Animation_jtdas4.mp4",
      poster: "https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/Dyman_Logo_Animation_jtdas4.jpg",
    },
    {
      id: "kfc-logo",
      title: "KFC Logo Animation",
      brand: "KFC",
      src: "https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/kfc_logo_animation_htdp94.mp4",
      poster: "https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/kfc_logo_animation_htdp94.jpg",
    },
    {
      id: "nl-logo",
      title: "Nearlook Logo Animation",
      brand: "Nearlook",
      src: "https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/NL_Logo_Animation_xu717w.mp4",
      poster: "https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/NL_Logo_Animation_xu717w.jpg",
    },
    {
      id: "sr-sports",
      title: "SR Sports Logo Animation",
      brand: "SR Sports",
      src: "https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/SR_Sports_Logo_Animation_y5a09t.mp4",
      poster: "https://res.cloudinary.com/lckwwchm/video/upload/w_500,q_auto/SR_Sports_Logo_Animation_y5a09t.jpg",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-[#111] font-sans flex flex-col page-enter">
      <Header />
      
      <ProjectAnimationWrapper>
      <main className="px-6 sm:px-10 lg:px-16 pt-14 sm:pt-18 pb-24 max-w-[1400px] mx-auto w-full flex-grow">
        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-12 lg:gap-20">
          <aside className="lg:sticky lg:top-24 self-start flex flex-col gap-8 h-max">
            <div>
              <button onClick={() => navigate("/video-editing-folders")}
                className="inline-flex items-center gap-2 text-sm text-black/40 hover:text-black transition-colors mb-6 group animate-slide-r">
                <span className="flex items-center justify-center w-7 h-7 rounded-full bg-black/5 group-hover:bg-black/10 group-hover:-translate-x-1 transition-all duration-200"><ArrowLeft size={14} /></span>
                Back to Folders
              </button>
              <div className="reveal flex flex-col items-start gap-4">
                <h1 className="text-[3rem] sm:text-[4.5rem] lg:text-[5.5rem] leading-[0.95] font-normal tracking-tight break-words">Video Editing</h1>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-medium bg-[#7FFF00] text-black px-3 py-1.5 rounded-full">Logo Animation</span>
                  <span className="text-black/40 text-sm">Latest</span>
                </div>
              </div>
            </div>
            
            <div className="reveal from-left pt-6 border-t border-black/10 mt-2">
              <p className="text-black/40 text-xs font-semibold uppercase tracking-wider mb-2">Brands We've Worked With</p>
              <div className="flex flex-col gap-1 mt-1">
                <p className="text-[17px] font-medium">Abirami Traders</p>
                <p className="text-[17px] font-medium">Dyman Dental Clinic</p>
                <p className="text-[17px] font-medium">KFC</p>
                <p className="text-[17px] font-medium">Nearlook</p>
                <p className="text-[17px] font-medium">SR Sports</p>
              </div>
            </div>
            <div className="reveal from-left delay-1 border-t border-black/10 pt-8">
              <p className="text-black/40 text-xs font-semibold uppercase tracking-wider mb-3">Softwares Used</p>
              <div className="flex flex-col gap-2">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#7FFF00] shrink-0" />After Effects</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#7FFF00] shrink-0" />Premiere Pro</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#7FFF00] shrink-0" />Illustrator</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#7FFF00] shrink-0" />DaVinci Resolve</span>
              </div>
            </div>
            <div className="reveal from-left delay-2 border-t border-black/10 pt-8">
              <p className="text-black/40 text-xs font-semibold uppercase tracking-wider mb-3">AI Tools</p>
              <div className="flex flex-col gap-2">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#7FFF00] shrink-0" />ChatGPT</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#7FFF00] shrink-0" />Gemini AI</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#7FFF00] shrink-0" />Google Flow</span>
              </div>
            </div>
          </aside>
          <div className="flex flex-col gap-10 lg:pt-2">
            <div className="reveal slide-up -mt-2">
              <h2 className="text-2xl font-bold mb-4">Branding in Motion</h2>
              <p className="text-black/60 text-lg leading-relaxed mb-2">
                Logo animation brings brand identities to life with fluid movement, emotion, and visual depth. In these projects, I craft custom motion sequences, sleek stings, and dynamic transitions tailored to each brand's aesthetic. From corporate visual idents to high-impact promotional intros, these logo animations ensure a memorable brand presence across all media formats.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-start">
              {logoVideos.map((vid, idx) => (
                <div key={idx} className={`reveal zoom delay-${(idx % 3) + 1} flex flex-col items-center justify-center bg-gray-50 rounded-[24px] py-10 px-4 ${idx === logoVideos.length - 1 && logoVideos.length % 2 !== 0 ? 'sm:col-span-2 lg:col-span-1' : ''}`}>
                  <div className="relative w-full max-w-[400px] aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl bg-black">
                    <video preload="none" 
                      className="w-full h-full bg-black object-contain"
                      src={vid.src} 
                      poster={vid.poster} 
                      controls
                      playsInline>
                    </video>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      </ProjectAnimationWrapper>
      <FinalCTA />
    </div>
  );
}

/* ==================== GRAPHIC DESIGN FOLDERS PAGE ==================== */
function GraphicDesignFoldersPage() {
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, []);
  useReveal();
  const navigate = useNavigate();
  
  const folders = [
    { title: "Poster", subtitle: "14 Projects", to: "/graphic-design-folders/poster", images: [ademImg1, gulfImg1, mogoImg1] },
    { title: "Logo", subtitle: "8 Projects", to: "/graphic-design-folders/logo", images: [avatarMockup, glysMockup, sasanMockup] },
    { title: "Bussiness Card", subtitle: "4 Projects", to: "/graphic-design-folders/business-card", images: ["/business-cards/red-scoop-visiting-card.png", avatarMockup, glysMockup] },
    { title: "Packaging Design", subtitle: "8 Projects", to: "/graphic-design-folders/packaging-design", images: [gheeMockup, indhuSalt, korkaiPuffRice] },
  ];

  return (
    <div className="min-h-screen bg-white text-[#111] font-sans flex flex-col page-enter">
      <Header />
      <main className="px-6 sm:px-10 lg:px-16 pt-16 sm:pt-20 pb-24 max-w-[1400px] mx-auto w-full">
        <button onClick={() => navigate("/projects/video-editing")}
          className="inline-flex items-center gap-2 text-sm text-black/40 hover:text-black transition-colors mb-6 group animate-slide-r">
          <span className="flex items-center justify-center w-7 h-7 rounded-full bg-black/5 group-hover:bg-black/10 group-hover:-translate-x-1 transition-all duration-200"><ArrowLeft size={14} /></span>
          Back to Folders
        </button>
        <h1 className="reveal text-[4rem] sm:text-[5rem] lg:text-[6.5rem] leading-[0.95] font-normal tracking-tight mb-16">Graphic Design</h1>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 sm:gap-12 mt-10">
          {folders.map((folder, idx) => (
            <div key={idx} className={`reveal zoom delay-${idx % 3}`}>
              <AnimatedFolder 
                to={folder.to}
                title={folder.title} 
                subtitle={folder.subtitle}
                bgClass="bg-[#00e075]" 
                tabBgClass="bg-[#00c065]" 
                frontBgClass="bg-gradient-to-br from-[#00ff87] to-[#60efff]"
                images={folder.images}
              />
            </div>
          ))}
        </div>
      </main>
      <FinalCTA />
    </div>
  );
}

/* ==================== POSTER FOLDERS PAGE ==================== */
function PosterFoldersPage() {
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, []);
  useReveal();
  const navigate = useNavigate();
  
  const folders = [
    { title: "Adem", subtitle: "9 Projects", to: "/graphic-design-folders/poster/adem", images: [ademImg1, ademImg2, ademImg3] },
    { title: "Gulf Medical University", subtitle: "5 Projects", to: "/graphic-design-folders/poster/gulf-medical", images: [gulfImg1, gulfImg2, gulfImg3] },
    { title: "IBT", subtitle: "11 Projects", to: "/graphic-design-folders/poster/ibt", images: [ibtImg1, ibtImg2, ibtImg3] },
    { title: "Mogo Eats", subtitle: "11 Projects", to: "/graphic-design-folders/poster/mogo-eats", images: [mogoImg1, mogoImg2, mogoImg3] },
    { title: "Mystic Media", subtitle: "11 Projects", to: "/graphic-design-folders/poster/mystic-media", images: [mysticImg1, mysticImg2, mysticImg3] },
  ];

  return (
    <div className="min-h-screen bg-white text-[#111] font-sans flex flex-col page-enter">
      <Header />
      <main className="px-6 sm:px-10 lg:px-16 pt-16 sm:pt-20 pb-24 max-w-[1400px] mx-auto w-full">
        <button onClick={() => navigate("/graphic-design-folders")}
          className="inline-flex items-center gap-2 text-sm text-black/40 hover:text-black transition-colors mb-6 group animate-slide-r">
          <span className="flex items-center justify-center w-7 h-7 rounded-full bg-black/5 group-hover:bg-black/10 group-hover:-translate-x-1 transition-all duration-200"><ArrowLeft size={14} /></span>
          Back to Graphic Design
        </button>
        <h1 className="reveal text-[4rem] sm:text-[5rem] lg:text-[6.5rem] leading-[0.95] font-normal tracking-tight mb-16">Poster Design</h1>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 sm:gap-12 mt-10">
          {folders.map((folder, idx) => (
            <div key={idx} className={`reveal zoom delay-${idx % 3}`}>
              <AnimatedFolder 
                to={folder.to}
                title={folder.title} 
                subtitle={folder.subtitle}
                bgClass="bg-[#95ecb0]" 
                tabBgClass="bg-[#7ad598]" 
                frontBgClass="bg-gradient-to-br from-[#95ecb0] to-[#f3f98a]"
                images={folder.images}
              />
            </div>
          ))}
        </div>
      </main>
      <FinalCTA />
    </div>
  );
}

/* ==================== LOGO PAGE ==================== */
function LogoPage() {
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, []);
  useReveal();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white text-[#111] font-sans flex flex-col page-enter">
      <Header />
      
      <ProjectAnimationWrapper>
      <main className="px-6 sm:px-10 lg:px-16 pt-14 sm:pt-18 pb-24 max-w-[1400px] mx-auto w-full flex-grow">
        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-12 lg:gap-20">
          <aside className="lg:sticky lg:top-24 self-start flex flex-col gap-8 h-max">
            <div>
              <button onClick={() => navigate("/graphic-design-folders")}
                className="inline-flex items-center gap-2 text-sm text-black/40 hover:text-black transition-colors mb-6 group animate-slide-r">
                <span className="flex items-center justify-center w-7 h-7 rounded-full bg-black/5 group-hover:bg-black/10 group-hover:-translate-x-1 transition-all duration-200"><ArrowLeft size={14} /></span>
                Back to Graphic Design
              </button>
              <div className="reveal flex flex-col items-start gap-4">
                <h1 className="text-[3rem] sm:text-[4.5rem] lg:text-[5.5rem] leading-[0.95] font-normal tracking-tight">Logo Design</h1>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-medium bg-[#00e075] text-black px-3 py-1.5 rounded-full">Brand Identity</span>
                  <span className="text-black/40 text-sm">Logo</span>
                </div>
              </div>
            </div>
            
            <div className="reveal from-left pt-6 border-t border-black/10 mt-2">
              <p className="text-black/40 text-xs font-semibold uppercase tracking-wider mb-2">Projects</p>
              <div className="flex flex-col gap-1 mt-1">
                <p className="text-[17px] font-medium">Multiple Brands</p>
              </div>
            </div>
            <div className="reveal from-left delay-1 border-t border-black/10 pt-8">
              <p className="text-black/40 text-xs font-semibold uppercase tracking-wider mb-3">Project Scope</p>
              <div className="flex flex-col gap-2">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#00e075] shrink-0" />Graphic Design</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#00e075] shrink-0" />Logo Design</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#00e075] shrink-0" />Mockups</span>
              </div>
            </div>
          </aside>
          <div className="flex flex-col gap-10 lg:pt-2">
            <div className="reveal slide-up -mt-2">
              <h2 className="text-2xl font-bold mb-4">Crafting Unique Identities</h2>
              <p className="text-black/60 text-lg leading-relaxed mb-2">A strong logo is the cornerstone of any brand. I work closely with clients to distill their core values, mission, and target audience into a simple yet impactful visual mark.</p>
              <p className="text-black/60 text-lg leading-relaxed mb-4">Through thoughtful typography, color theory, and versatile layouts, these logo designs ensure that the brands are recognizable, memorable, and stand out in their respective industries.</p>
            </div>
            <div className="grid grid-cols-1 gap-12 max-w-[550px] mx-auto">

              <div className="reveal zoom delay-1 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={avatarLogo} alt="AVATAR Logo" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-2 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={avatarMockup} alt="Avatar Mockup" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-3 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={avatarMockup1} alt="Avatar Mockup 2" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-4 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={glysLogo} alt="GLYS Logo" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-5 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={glysMockup} alt="GLYS Mockup" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-6 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={glysMockup1} alt="GLYS Mockup 2" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-7 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={sasanLogo} alt="Sasan Logo" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-8 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={sasanMockup} alt="Sasan Mockup" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-9 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={sasanMockup1} alt="Sasan Mockup 2" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-1 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={veerapandiLogo} alt="Veerapandi Tex Logo" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-2 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={veerapandiMockup} alt="Veerapandi Tex Mockup" className="w-full h-auto" />
              </div>
            </div>
          </div>
        </div>
      </main>
      </ProjectAnimationWrapper>
      <FinalCTA />
    </div>
  );
}


/* ==================== BUSINESS CARD PAGE ==================== */
function BusinessCardPage() {
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, []);
  useReveal();
  const navigate = useNavigate();

  const cards = [
    {
      id: "avatar-petro",
      title: "Avatar Petro Group",
      subtitle: "Corporate ID / Visiting Card",
      type: "pdf",
      pdfUrl: "/business-cards/avatar-petro.pdf",
    },
    {
      id: "bojaraj",
      title: "Bojaraj Textile Mills",
      subtitle: "Executive Business Card",
      type: "pdf",
      pdfUrl: "/business-cards/Bojaraj.pdf",
    },
    {
      id: "red-scoop",
      title: "Red Scoop",
      subtitle: "Brand Visiting Card",
      type: "image",
      imgUrl: "/business-cards/red-scoop-visiting-card.png",
    },
    {
      id: "tbf-front",
      title: "TBF Business Forum (Front)",
      subtitle: "Membership / Visiting Card",
      type: "pdf",
      pdfUrl: "/business-cards/TBF-visiting-card-front.pdf",
    },
    {
      id: "tbf-back",
      title: "TBF Business Forum (Back)",
      subtitle: "Membership / Visiting Card",
      type: "pdf",
      pdfUrl: "/business-cards/TBF-visiting-card-back.pdf",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-[#111] font-sans flex flex-col page-enter">
      <Header />
      
      <ProjectAnimationWrapper>
      <main className="px-6 sm:px-10 lg:px-16 pt-14 sm:pt-18 pb-24 max-w-[1400px] mx-auto w-full flex-grow">
        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-12 lg:gap-20">
          <aside className="lg:sticky lg:top-24 self-start flex flex-col gap-8 h-max">
            <div>
              <button onClick={() => navigate("/graphic-design-folders")}
                className="inline-flex items-center gap-2 text-sm text-black/40 hover:text-black transition-colors mb-6 group animate-slide-r">
                <span className="flex items-center justify-center w-7 h-7 rounded-full bg-black/5 group-hover:bg-black/10 group-hover:-translate-x-1 transition-all duration-200"><ArrowLeft size={14} /></span>
                Back to Graphic Design
              </button>
              <div className="reveal flex flex-col items-start gap-4">
                <h1 className="text-[3rem] sm:text-[4.5rem] lg:text-[5.5rem] leading-[0.95] font-normal tracking-tight">Business Cards</h1>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-medium bg-[#00e075] text-black px-3 py-1.5 rounded-full">Print & Identity</span>
                  <span className="text-black/40 text-sm">PDF & Print</span>
                </div>
              </div>
            </div>
            
            <div className="reveal from-left pt-6 border-t border-black/10 mt-2">
              <p className="text-black/40 text-xs font-semibold uppercase tracking-wider mb-2">Brands Included</p>
              <div className="flex flex-col gap-1 mt-1">
                <p className="text-[17px] font-medium">Avatar Petro Group</p>
                <p className="text-[17px] font-medium">Bojaraj Textile Mills</p>
                <p className="text-[17px] font-medium">Red Scoop</p>
                <p className="text-[17px] font-medium">The Business Forum (TBF)</p>
              </div>
            </div>
            <div className="reveal from-left delay-1 border-t border-black/10 pt-8">
              <p className="text-black/40 text-xs font-semibold uppercase tracking-wider mb-3">Softwares & Format</p>
              <div className="flex flex-col gap-2">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#00e075] shrink-0" />Adobe Illustrator</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#00e075] shrink-0" />Photoshop</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#00e075] shrink-0" />Vector PDF / Print Ready</span>
              </div>
            </div>
          </aside>
          <div className="flex flex-col gap-10 lg:pt-2">
            <div className="reveal slide-up -mt-2">
              <h2 className="text-2xl font-bold mb-4">Professional Business Cards</h2>
              <p className="text-black/60 text-lg leading-relaxed mb-2">
                A business card is a tangible extension of a brand's visual identity. These designs balance typography, layout structure, and print-ready precision to leave a lasting professional impression.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              {cards.map((card, idx) => (
                <div key={card.id} className={`reveal zoom delay-${(idx % 3) + 1} flex flex-col bg-gray-50 rounded-[24px] overflow-hidden p-6 border border-black/5 shadow-md hover:shadow-xl transition-all duration-300`}>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-[#111]">{card.title}</h3>
                      <p className="text-xs text-black/50 font-medium">{card.subtitle}</p>
                    </div>
                    <span className="text-[11px] font-semibold tracking-wider uppercase bg-black/5 text-black/70 px-2.5 py-1 rounded-full">
                      {card.type === 'pdf' ? 'PDF Document' : 'PNG Image'}
                    </span>
                  </div>

                  <div className="relative w-full aspect-[16/10] bg-white rounded-xl overflow-hidden shadow-inner border border-black/10 mb-4 flex items-center justify-center">
                    {card.type === 'pdf' ? (
                      <iframe 
                        src={`${card.pdfUrl}#toolbar=0&navpanes=0&scrollbar=0`}
                        title={card.title}
                        className="w-full h-full border-none"
                      />
                    ) : (
                      <img 
                        src={card.imgUrl} 
                        alt={card.title} 
                        className="w-full h-full object-contain p-2"
                      />
                    )}
                  </div>

                  <div className="flex items-center gap-3 mt-auto pt-2">
                    <a 
                      href={card.type === 'pdf' ? card.pdfUrl : card.imgUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 text-xs font-semibold text-white bg-black hover:bg-black/80 px-4 py-2.5 rounded-full transition-all duration-200 w-full"
                    >
                      {card.type === 'pdf' ? 'Open Full PDF' : 'View Full Image'} ↗
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      </ProjectAnimationWrapper>
      <FinalCTA />
    </div>
  );
}

/* ==================== PROJECT ANIMATION WRAPPER ==================== */
function ProjectAnimationWrapper({ children }) {
  useEffect(() => {
    const main = document.querySelector('main');
    if (!main) return;
    
    // Animate images inside right section
    const right = main.querySelector('aside + div');
    if (right) {
      setTimeout(() => {
        const images = right.querySelectorAll('.zoom, img');
        let idx = 0;
        images.forEach(img => {
          const target = img.classList.contains('zoom') ? img : img.closest('.zoom') || img;
          if (target.dataset.animProject) return;
          target.dataset.animProject = 'true';
          target.className = target.className.replace(/reveal|zoom|delay-\d+/g, '').trim();
          target.classList.add('anim-project-img');
          target.style.animationDelay = `${(idx * 0.15) + 0.2}s`;
          idx++;
        });
      }, 50);
    }
  }, []);
  
  return <>{children}</>;
}

/* ==================== ADEM PAGE ==================== */
function AdemPage() {
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, []);
  useReveal();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white text-[#111] font-sans flex flex-col page-enter">
      <Header />
      
      <ProjectAnimationWrapper>
      <main className="px-6 sm:px-10 lg:px-16 pt-14 sm:pt-18 pb-24 max-w-[1400px] mx-auto w-full flex-grow">
        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-12 lg:gap-20">
          <aside className="lg:sticky lg:top-24 self-start flex flex-col gap-8 h-max">
            <div>
              <button onClick={() => navigate("/graphic-design-folders/poster")}
                className="inline-flex items-center gap-2 text-sm text-black/40 hover:text-black transition-colors mb-6 group animate-slide-r">
                <span className="flex items-center justify-center w-7 h-7 rounded-full bg-black/5 group-hover:bg-black/10 group-hover:-translate-x-1 transition-all duration-200"><ArrowLeft size={14} /></span>
                Back to Posters
              </button>
              <div className="reveal flex flex-col items-start gap-4">
                <h1 className="text-[3rem] sm:text-[4.5rem] lg:text-[5.5rem] leading-[0.95] font-normal tracking-tight">Adem</h1>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-medium bg-[#95ecb0] text-black px-3 py-1.5 rounded-full">Educational Content</span>
                  <span className="text-black/40 text-sm">Posters</span>
                </div>
              </div>
            </div>
            
            <div className="reveal from-left pt-6 border-t border-black/10 mt-2">
              <p className="text-black/40 text-xs font-semibold uppercase tracking-wider mb-2">Client</p>
              <div className="flex flex-col gap-1 mt-1">
                <p className="text-[17px] font-medium">ADEM Education</p>
              </div>
            </div>
            <div className="reveal from-left delay-1 border-t border-black/10 pt-8">
              <p className="text-black/40 text-xs font-semibold uppercase tracking-wider mb-3">Project Scope</p>
              <div className="flex flex-col gap-2">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#95ecb0] shrink-0" />Graphic Design</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#95ecb0] shrink-0" />Social Media Posters</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#95ecb0] shrink-0" />Hiring Campaigns</span>
              </div>
            </div>
          </aside>
          <div className="flex flex-col gap-10 lg:pt-2">
            <div className="reveal slide-up -mt-2">
              <h2 className="text-2xl font-bold mb-4">Designing for Educational Impact</h2>
              <p className="text-black/60 text-lg leading-relaxed mb-2">For this project, I developed a series of impactful poster designs for ADEM, a premier educational institute focused on preparing students for highly competitive exams like NEET and JEE.</p>
              <p className="text-black/60 text-lg leading-relaxed mb-2">The goal was to visually communicate the institute's commitment to conceptual clarity and foundational knowledge through bold, engaging, and professional graphics.</p>
              <p className="text-black/60 text-lg leading-relaxed mb-2">I focused on creating a visual language that inspires curiosity and discipline, catering both to prospective students aiming for academic excellence and educators looking to join the faculty.</p>
              <p className="text-black/60 text-lg leading-relaxed mb-4">Through thoughtful layout, typography, and color theory, these poster campaigns successfully amplify ADEM's mission and connect with their target audience in a highly competitive educational landscape.</p>
            </div>
            <div className="grid grid-cols-1 gap-12 max-w-[550px] mx-auto">

              <div className="reveal zoom delay-1 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={ademImg1} alt="ADEM Poster 1" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-2 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={ademImg2} alt="ADEM Poster 2" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-3 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={ademImg3} alt="ADEM Poster 3" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-4 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={ademImg4} alt="ADEM Poster 4" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-5 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={ademImg5} alt="ADEM Poster 5" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-6 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={ademImg6} alt="ADEM Poster 6" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-7 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={ademImg7} alt="ADEM Poster 7" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-8 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={ademImg8} alt="ADEM Poster 8" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-9 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={ademImg9} alt="ADEM Poster 9" className="w-full h-auto" />
              </div>
            </div>
          </div>
        </div>
      </main>
      </ProjectAnimationWrapper>
      <FinalCTA />
    </div>
  );
}

/* ==================== GULF MEDICAL UNIVERSITY PAGE ==================== */
function GulfMedicalPage() {
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, []);
  useReveal();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white text-[#111] font-sans flex flex-col page-enter">
      <Header />
      
      <ProjectAnimationWrapper>
      <main className="px-6 sm:px-10 lg:px-16 pt-14 sm:pt-18 pb-24 max-w-[1400px] mx-auto w-full flex-grow">
        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-12 lg:gap-20">
          <aside className="lg:sticky lg:top-24 self-start flex flex-col gap-8 h-max">
            <div>
              <button onClick={() => navigate("/graphic-design-folders/poster")}
                className="inline-flex items-center gap-2 text-sm text-black/40 hover:text-black transition-colors mb-6 group animate-slide-r">
                <span className="flex items-center justify-center w-7 h-7 rounded-full bg-black/5 group-hover:bg-black/10 group-hover:-translate-x-1 transition-all duration-200"><ArrowLeft size={14} /></span>
                Back to Posters
              </button>
              <div className="reveal flex flex-col items-start gap-4">
                <h1 className="text-[3rem] sm:text-[4rem] lg:text-[4.5rem] leading-[0.95] font-normal tracking-tight">Gulf Medical</h1>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-medium bg-[#95ecb0] text-black px-3 py-1.5 rounded-full">Healthcare Marketing</span>
                  <span className="text-black/40 text-sm">Posters</span>
                </div>
              </div>
            </div>
            
            <div className="reveal from-left pt-6 border-t border-black/10 mt-2">
              <p className="text-black/40 text-xs font-semibold uppercase tracking-wider mb-2">Client</p>
              <div className="flex flex-col gap-1 mt-1">
                <p className="text-[17px] font-medium">Gulf Medical University (Dubai)</p>
              </div>
            </div>
            <div className="reveal from-left delay-1 border-t border-black/10 pt-8">
              <p className="text-black/40 text-xs font-semibold uppercase tracking-wider mb-3">Project Scope</p>
              <div className="flex flex-col gap-2">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#95ecb0] shrink-0" />Graphic Design</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#95ecb0] shrink-0" />AI Integration Themes</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#95ecb0] shrink-0" />Admission Campaigns</span>
              </div>
            </div>
          </aside>
          <div className="flex flex-col gap-10 lg:pt-2">
            <div className="reveal slide-up -mt-2">
              <h2 className="text-2xl font-bold mb-4">Visualizing the Future of Medicine</h2>
              <p className="text-black/60 text-lg leading-relaxed mb-2">I collaborated with a prominent international client based in Dubai, Gulf Medical University (Thumbay), to create a highly visual admission campaign for their B.Sc. in Applied AI in Healthcare program.</p>
              <p className="text-black/60 text-lg leading-relaxed mb-2">The core challenge was to design posters that beautifully merge the intricate worlds of modern medicine and artificial intelligence. My concept focused on high-tech diagnostics, glowing anatomical interfaces, and futuristic laboratory settings to capture the essence of "Where AI Meets Medicine."</p>
              <p className="text-black/60 text-lg leading-relaxed mb-2">By utilizing bold typography alongside hyper-realistic, glowing healthcare visuals, I crafted an aesthetic that appeals to the next generation of tech-savvy healthcare innovators.</p>
              <p className="text-black/60 text-lg leading-relaxed mb-4">These posters successfully establish Gulf Medical University as a cutting-edge institution leading the charge in transforming diagnostics, treatment, and patient care through AI.</p>
            </div>
            <div className="grid grid-cols-1 gap-12 max-w-[550px] mx-auto">

              <div className="reveal zoom delay-1 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={gulfImg1} alt="Gulf Medical Poster 1" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-2 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={gulfImg2} alt="Gulf Medical Poster 2" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-3 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={gulfImg3} alt="Gulf Medical Poster 3" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-4 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={gulfImg4} alt="Gulf Medical Poster 4" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-5 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={gulfImg5} alt="Gulf Medical Poster 5" className="w-full h-auto" />
              </div>
            </div>
          </div>
        </div>
      </main>
      </ProjectAnimationWrapper>
      <FinalCTA />
    </div>
  );
}

/* ==================== IBT PAGE ==================== */
function IBTPage() {
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, []);
  useReveal();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white text-[#111] font-sans flex flex-col page-enter">
      <Header />
      
      <ProjectAnimationWrapper>
      <main className="px-6 sm:px-10 lg:px-16 pt-14 sm:pt-18 pb-24 max-w-[1400px] mx-auto w-full flex-grow">
        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-12 lg:gap-20">
          <aside className="lg:sticky lg:top-24 self-start flex flex-col gap-8 h-max">
            <div>
              <button onClick={() => navigate("/graphic-design-folders/poster")}
                className="inline-flex items-center gap-2 text-sm text-black/40 hover:text-black transition-colors mb-6 group animate-slide-r">
                <span className="flex items-center justify-center w-7 h-7 rounded-full bg-black/5 group-hover:bg-black/10 group-hover:-translate-x-1 transition-all duration-200"><ArrowLeft size={14} /></span>
                Back to Posters
              </button>
              <div className="reveal flex flex-col items-start gap-4">
                <h1 className="text-[3rem] sm:text-[4rem] lg:text-[4.5rem] leading-[0.95] font-normal tracking-tight">IBT</h1>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-medium bg-[#ffd700] text-black px-3 py-1.5 rounded-full">Brain Training</span>
                  <span className="text-black/40 text-sm">Posters</span>
                </div>
              </div>
            </div>
            
            <div className="reveal from-left pt-6 border-t border-black/10 mt-2">
              <p className="text-black/40 text-xs font-semibold uppercase tracking-wider mb-2">Client</p>
              <div className="flex flex-col gap-1 mt-1">
                <p className="text-[17px] font-medium">Institute of Brain Training (IBT)</p>
              </div>
            </div>
            <div className="reveal from-left delay-1 border-t border-black/10 pt-8">
              <p className="text-black/40 text-xs font-semibold uppercase tracking-wider mb-3">Project Scope</p>
              <div className="flex flex-col gap-2">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#ffd700] shrink-0" />Graphic Design</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#ffd700] shrink-0" />Educational Marketing</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#ffd700] shrink-0" />Social Media Campaigns</span>
              </div>
            </div>
          </aside>
          <div className="flex flex-col gap-10 lg:pt-2">
            <div className="reveal slide-up -mt-2">
              <h2 className="text-2xl font-bold mb-4">Unlocking Potential Through Design</h2>
              <p className="text-black/60 text-lg leading-relaxed mb-2">For the Institute of Brain Training (IBT), I designed a series of promotional posters focused on their scientifically backed cognitive development programs.</p>
              <p className="text-black/60 text-lg leading-relaxed mb-4">The visual direction utilizes vibrant blues and energetic yellows to grab attention, featuring imagery of students and abstract glowing brain graphics to effectively illustrate concepts like unlocking a "Super Brain" and improving academic performance.</p>
            </div>
            <div className="grid grid-cols-1 gap-12 max-w-[550px] mx-auto">

              <div className="reveal zoom delay-1 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={ibtImg1} alt="IBT Poster 1" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-2 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={ibtImg2} alt="IBT Poster 2" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-3 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={ibtImg3} alt="IBT Poster 3" className="w-full h-auto" />
              </div>
            </div>
          </div>
        </div>
      </main>
      </ProjectAnimationWrapper>
      <FinalCTA />
    </div>
  );
}

/* ==================== MOGO EATS PAGE ==================== */
function MogoEatsPage() {
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, []);
  useReveal();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white text-[#111] font-sans flex flex-col page-enter">
      <Header />
      
      <ProjectAnimationWrapper>
      <main className="px-6 sm:px-10 lg:px-16 pt-14 sm:pt-18 pb-24 max-w-[1400px] mx-auto w-full flex-grow">
        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-12 lg:gap-20">
          <aside className="lg:sticky lg:top-24 self-start flex flex-col gap-8 h-max">
            <div>
              <button onClick={() => navigate("/graphic-design-folders/poster")}
                className="inline-flex items-center gap-2 text-sm text-black/40 hover:text-black transition-colors mb-6 group animate-slide-r">
                <span className="flex items-center justify-center w-7 h-7 rounded-full bg-black/5 group-hover:bg-black/10 group-hover:-translate-x-1 transition-all duration-200"><ArrowLeft size={14} /></span>
                Back to Posters
              </button>
              <div className="reveal flex flex-col items-start gap-4">
                <h1 className="text-[3rem] sm:text-[4rem] lg:text-[4.5rem] leading-[0.95] font-normal tracking-tight">Mogo Eats</h1>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-medium bg-[#ff6b6b] text-white px-3 py-1.5 rounded-full">Food Delivery</span>
                  <span className="text-black/40 text-sm">Posters</span>
                </div>
              </div>
            </div>
            
            <div className="reveal from-left pt-6 border-t border-black/10 mt-2">
              <p className="text-black/40 text-xs font-semibold uppercase tracking-wider mb-2">Client</p>
              <div className="flex flex-col gap-1 mt-1">
                <p className="text-[17px] font-medium">Mogo Eats (Madurai)</p>
              </div>
            </div>
            <div className="reveal from-left delay-1 border-t border-black/10 pt-8">
              <p className="text-black/40 text-xs font-semibold uppercase tracking-wider mb-3">Project Scope</p>
              <div className="flex flex-col gap-2">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#ff6b6b] shrink-0" />Brand Launch</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#ff6b6b] shrink-0" />App Marketing</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#ff6b6b] shrink-0" />Social Media Creatives</span>
              </div>
            </div>
          </aside>
          <div className="flex flex-col gap-10 lg:pt-2">
            <div className="reveal slide-up -mt-2">
              <h2 className="text-2xl font-bold mb-4">Launching a Culinary Revolution</h2>
              <p className="text-black/60 text-lg leading-relaxed mb-2">For the highly anticipated launch of Mogo Eats, a premier food delivery app in Madurai, I spearheaded the visual design for their promotional poster campaign. The goal was to ignite local excitement and drive immediate app downloads.</p>
              <p className="text-black/60 text-lg leading-relaxed mb-4">I crafted an energetic and vibrant visual identity, utilizing striking typography and mouth-watering imagery to capture the rich culinary heritage of Madurai. The designs focus on speed, reliability, and local flavor—perfectly encapsulating the core value proposition of the Mogo Eats platform.</p>
            </div>
            <div className="grid grid-cols-1 gap-12 max-w-[550px] mx-auto">

              <div className="reveal zoom delay-1 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={mogoImg1} alt="Mogo Eats Poster 1" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-2 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={mogoImg2} alt="Mogo Eats Poster 2" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-3 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={mogoImg3} alt="Mogo Eats Poster 3" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-4 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={mogoImg4} alt="Mogo Eats Poster 4" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-5 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={mogoImg5} alt="Mogo Eats Poster 5" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-6 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={mogoImg6} alt="Mogo Eats Poster 6" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-1 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={mogoImg7} alt="Mogo Eats Poster 7" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-2 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={mogoImg8} alt="Mogo Eats Poster 8" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-3 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={mogoImg9} alt="Mogo Eats Poster 9" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-4 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={mogoImg10} alt="Mogo Eats Poster 10" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-5 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={mogoImg11} alt="Mogo Eats Poster 11" className="w-full h-auto" />
              </div>
            </div>
          </div>
        </div>
      </main>
      </ProjectAnimationWrapper>
      <FinalCTA />
    </div>
  );
}

/* ==================== MYSTIC MEDIA PAGE ==================== */
function MysticMediaPage() {
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, []);
  useReveal();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white text-[#111] font-sans flex flex-col page-enter">
      <Header />
      
      <ProjectAnimationWrapper>
      <main className="px-6 sm:px-10 lg:px-16 pt-14 sm:pt-18 pb-24 max-w-[1400px] mx-auto w-full flex-grow">
        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-12 lg:gap-20">
          <aside className="lg:sticky lg:top-24 self-start flex flex-col gap-8 h-max">
            <div>
              <button onClick={() => navigate("/graphic-design-folders/poster")}
                className="inline-flex items-center gap-2 text-sm text-black/40 hover:text-black transition-colors mb-6 group animate-slide-r">
                <span className="flex items-center justify-center w-7 h-7 rounded-full bg-black/5 group-hover:bg-black/10 group-hover:-translate-x-1 transition-all duration-200"><ArrowLeft size={14} /></span>
                Back to Posters
              </button>
              <div className="reveal flex flex-col items-start gap-4">
                <h1 className="text-[3rem] sm:text-[4rem] lg:text-[4.5rem] leading-[0.95] font-normal tracking-tight">Mystic Media</h1>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-medium bg-[#8a2be2] text-white px-3 py-1.5 rounded-full">Digital Marketing</span>
                  <span className="text-black/40 text-sm">Posters</span>
                </div>
              </div>
            </div>
            
            <div className="reveal from-left pt-6 border-t border-black/10 mt-2">
              <p className="text-black/40 text-xs font-semibold uppercase tracking-wider mb-2">Client</p>
              <div className="flex flex-col gap-1 mt-1">
                <p className="text-[17px] font-medium">Mystic Media</p>
              </div>
            </div>
            <div className="reveal from-left delay-1 border-t border-black/10 pt-8">
              <p className="text-black/40 text-xs font-semibold uppercase tracking-wider mb-3">Project Scope</p>
              <div className="flex flex-col gap-2">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#8a2be2] shrink-0" />Brand Identity</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#8a2be2] shrink-0" />Social Media Engagement</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#8a2be2] shrink-0" />Campaign Graphics</span>
              </div>
            </div>
          </aside>
          <div className="flex flex-col gap-10 lg:pt-2">
            <div className="reveal slide-up -mt-2">
              <h2 className="text-2xl font-bold mb-4">Elevating Digital Presence</h2>
              <p className="text-black/60 text-lg leading-relaxed mb-2">As the primary graphic designer for Mystic Media, a dynamic digital marketing agency, I created a wide variety of engaging visual assets designed to captivate audiences across multiple social platforms. The goal was to establish a strong, recognizable, and deeply creative brand identity that sets them apart from the competition.</p>
              <p className="text-black/60 text-lg leading-relaxed mb-4">I focused on producing high-impact, trend-setting designs that utilize bold colors, playful typography, and cinematic imagery. Each poster was meticulously crafted not just to look beautiful, but to drive meaningful engagement, convey marketing insights, and showcase the agency's innovative approach to digital growth.</p>
            </div>
            <div className="grid grid-cols-1 gap-12 max-w-[550px] mx-auto">

              <div className="reveal zoom delay-1 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={mysticImg1} alt="Mystic Media Poster 1" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-2 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={mysticImg2} alt="Mystic Media Poster 2" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-3 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={mysticImg3} alt="Mystic Media Poster 3" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-4 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={mysticImg4} alt="Mystic Media Poster 4" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-5 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={mysticImg5} alt="Mystic Media Poster 5" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-6 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={mysticImg6} alt="Mystic Media Poster 6" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-1 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={mysticImg7} alt="Mystic Media Poster 7" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-2 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={mysticImg8} alt="Mystic Media Poster 8" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-3 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={mysticImg9} alt="Mystic Media Poster 9" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-4 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={mysticImg10} alt="Mystic Media Poster 10" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-5 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={mysticImg11} alt="Mystic Media Poster 11" className="w-full h-auto" />
              </div>
            </div>
          </div>
        </div>
      </main>
      </ProjectAnimationWrapper>
      <FinalCTA />
    </div>
  );
}

/* ==================== PACKAGING DESIGN PAGE ==================== */
function PackagingDesignPage() {
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, []);
  useReveal();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white text-[#111] font-sans flex flex-col page-enter">
      <Header />
      
      <ProjectAnimationWrapper>
      <main className="px-6 sm:px-10 lg:px-16 pt-14 sm:pt-18 pb-24 max-w-[1400px] mx-auto w-full flex-grow">
        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-12 lg:gap-20">
          <aside className="lg:sticky lg:top-24 self-start flex flex-col gap-8 h-max">
            <div>
              <button onClick={() => navigate("/graphic-design-folders")}
                className="inline-flex items-center gap-2 text-sm text-black/40 hover:text-black transition-colors mb-6 group animate-slide-r">
                <span className="flex items-center justify-center w-7 h-7 rounded-full bg-black/5 group-hover:bg-black/10 group-hover:-translate-x-1 transition-all duration-200"><ArrowLeft size={14} /></span>
                Back to Graphic Design
              </button>
              <div className="reveal flex flex-col items-start gap-4">
                <h1 className="text-[3rem] sm:text-[3.5rem] lg:text-[4rem] leading-[0.95] font-normal tracking-tight break-words">Packaging<br />Design</h1>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-medium bg-[#ffb800] text-black px-3 py-1.5 rounded-full">Product Design</span>
                  <span className="text-black/40 text-sm">Packaging</span>
                </div>
              </div>
            </div>
            
            <div className="reveal from-left pt-6 border-t border-black/10 mt-2">
              <p className="text-black/40 text-xs font-semibold uppercase tracking-wider mb-2">Projects</p>
              <div className="flex flex-col gap-1 mt-1">
                <p className="text-[17px] font-medium">Multiple Brands</p>
              </div>
            </div>
            <div className="reveal from-left delay-1 border-t border-black/10 pt-8">
              <p className="text-black/40 text-xs font-semibold uppercase tracking-wider mb-3">Project Scope</p>
              <div className="flex flex-col gap-2">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#ffb800] shrink-0" />Graphic Design</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#ffb800] shrink-0" />Packaging Design</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#111]"><span className="w-1.5 h-1.5 rounded-full bg-[#ffb800] shrink-0" />3D Mockups</span>
              </div>
            </div>
          </aside>
          <div className="flex flex-col gap-10 lg:pt-2">
            <div className="reveal slide-up -mt-2">
              <h2 className="text-2xl font-bold mb-4">Elevating Products</h2>
              <p className="text-black/60 text-lg leading-relaxed mb-2">Packaging design is where a brand truly meets the consumer. I design packaging that is visually striking, functional, and aligns with the brand's identity to stand out on the shelves.</p>
              <p className="text-black/60 text-lg leading-relaxed mb-4">From initial concepts to realistic 3D mockups, these designs ensure the product makes a lasting impression before the customer even opens it.</p>
            </div>
            <div className="grid grid-cols-1 gap-12 max-w-[550px] mx-auto">

              <div className="reveal zoom delay-1 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={gheeMockup1} alt="Ghee Mockup 1" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-2 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={gheeMockup} alt="Ghee Mockup" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-3 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={indhuSalt} alt="Indhu Salt" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-4 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={indhuSaltMockup} alt="Indhu Salt Mockup" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-5 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={korkaiPuffRice} alt="Korkai Puff Rice" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-6 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={korkaiMockup2} alt="Korkai Mockup 2" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-7 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={korkaiSnacks} alt="Korkai Snacks" className="w-full h-auto" />
              </div>
              <div className="reveal zoom delay-8 rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img src={korkaiMockup1} alt="Korkai Mockup 1" className="w-full h-auto" />
              </div>
            </div>
          </div>
        </div>
      </main>
      </ProjectAnimationWrapper>
      <FinalCTA />
    </div>
  );
}

/* ==================== ROOT ==================== */
function Portfolio() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/projects" element={<ProjectsPage />} />
      <Route path="/projects/video-editing" element={<VideoEditingProject />} />
      <Route path="/video-editing-folders" element={<VideoEditingFoldersPage />} />
      <Route path="/video-editing-folders/ugc" element={<UgcVideoPage />} />
      <Route path="/video-editing-folders/commercial" element={<CommercialVideoPage />} />
      <Route path="/video-editing-folders/motion-graphic" element={<MotionGraphicVideoPage />} />
      <Route path="/video-editing-folders/ai-video" element={<AiVideoPage />} />
      <Route path="/video-editing-folders/logo-animation" element={<LogoAnimationVideoPage />} />
      <Route path="/graphic-design-folders" element={<GraphicDesignFoldersPage />} />
      <Route path="/graphic-design-folders/poster" element={<PosterFoldersPage />} />
      <Route path="/graphic-design-folders/logo" element={<LogoPage />} />
      <Route path="/graphic-design-folders/business-card" element={<BusinessCardPage />} />
      <Route path="/graphic-design-folders/packaging-design" element={<PackagingDesignPage />} />
      <Route path="/graphic-design-folders/poster/adem" element={<AdemPage />} />
      <Route path="/graphic-design-folders/poster/gulf-medical" element={<GulfMedicalPage />} />
      <Route path="/graphic-design-folders/poster/ibt" element={<IBTPage />} />
      <Route path="/graphic-design-folders/poster/mogo-eats" element={<MogoEatsPage />} />
      <Route path="/graphic-design-folders/poster/mystic-media" element={<MysticMediaPage />} />
      <Route path="/projects/video-editing/:videoId" element={<VideoDetailPage />} />
      <Route path="/projects/poster-design" element={<GraphicDesignProject />} />
      <Route path="/projects/application-design" element={<SubtrackProject />} />
      <Route path="/projects/website-design" element={<WanderlystProject />} />
      <Route path="/contact" element={<ContactPage />} />
    </Routes>
  );
}

export default Portfolio;
