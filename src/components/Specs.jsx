import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Marquee } from "@/components/marquee";
import { projects } from "../data/projectsData";

const skillLogos = [
  { src: "/logos/python.svg", alt: "Python", projectSlugs: ["n8n-automations"] },
  { src: "/logos/cplusplus.svg", alt: "C++", projectSlugs: [], fallback: "Core Logic & DSA" },
  { src: "/logos/n8n.svg", alt: "n8n", projectSlugs: ["n8n-automations"] },
  { src: "/logos/langchain.svg", alt: "LangChain", projectSlugs: ["n8n-automations"] },
  { src: "/logos/react.svg", alt: "React", projectSlugs: ["policypay"] },
  { src: "/logos/nodejs.svg", alt: "Node.js", projectSlugs: ["policypay"] },
  { src: "/logos/express.svg", alt: "Express", projectSlugs: ["policypay"] },
  { src: "/logos/mongodb.svg", alt: "MongoDB", projectSlugs: ["policypay"] },
  { src: "/logos/html5.svg", alt: "HTML5", projectSlugs: ["policypay"] },
  { src: "/logos/css.svg", alt: "CSS3", projectSlugs: ["policypay"] },
  { src: "/logos/javascript.svg", alt: "JavaScript", projectSlugs: ["policypay"] },
  { src: "/logos/bootstrap.svg", alt: "Bootstrap", projectSlugs: [], fallback: "UI Prototyping" },
  { src: "/logos/tailwindcss.svg", alt: "Tailwind CSS", projectSlugs: ["policypay"] },
];

const POPUP_MAX_WIDTH = 330;

export default function Specs({ onSelectProject }) {
  const sectionRef = useRef(null);
  const closeTimerRef = useRef(null);
  const [activeSkill, setActiveSkill] = useState(null);

  const cancelClose = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimerRef.current = setTimeout(() => {
      setActiveSkill(null);
    }, 150);
  };

  const handleSkillEnter = (logo, event) => {
    cancelClose();
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const sectionRect = sectionEl.getBoundingClientRect();
    const itemRect = event.currentTarget.getBoundingClientRect();

    // Position the connected-tab popup right above the hovered skill logo
    const rawLeft = itemRect.left - sectionRect.left - 8;
    const maxLeft = Math.max(16, sectionRect.width - POPUP_MAX_WIDTH - 16);
    const clampedLeft = Math.min(Math.max(16, rawLeft), maxLeft);
    const bottomFromSectionBottom = sectionRect.bottom - itemRect.top + 8;

    const matchedProjects = logo.projectSlugs
      .map((slug) => projects.find((p) => p.slug === slug))
      .filter(Boolean);

    setActiveSkill({
      logo,
      projects: matchedProjects,
      left: clampedLeft,
      bottom: bottomFromSectionBottom,
    });
  };

  return (
    <section
      ref={sectionRef}
      className="relative py-16 md:py-24 px-8 md:px-16 lg:px-24 border-b border-white/10"
      id="specs"
    >
      <div className="mb-12">
        <h2 className="font-headline-md text-headline-md text-white dot-matrix">
          SPECIFICATIONS
        </h2>
      </div>

      <Marquee
        className="flex py-4"
        duration={35}
        pauseOnHover
        paused={Boolean(activeSkill)}
      >
        {skillLogos.map((logo) => {
          const isHovered = activeSkill?.logo.src === logo.src;
          return (
            <div
              key={logo.src}
              onMouseEnter={(e) => handleSkillEnter(logo, e)}
              onMouseLeave={scheduleClose}
              className="mx-8 md:mx-10 flex flex-col items-center gap-3 group select-none cursor-pointer"
            >
              <img
                src={logo.src}
                alt={logo.alt}
                width={64}
                height={64}
                className={`h-14 w-14 md:h-16 md:w-16 object-contain transition-all duration-200 ${
                  isHovered
                    ? "opacity-100 scale-110"
                    : "opacity-70 group-hover:opacity-100"
                }`}
              />
              <span
                className={`font-mono text-xs uppercase tracking-wider transition-colors ${
                  isHovered
                    ? "text-white"
                    : "text-white/60 group-hover:text-white"
                }`}
              >
                {logo.alt}
              </span>
            </div>
          );
        })}
      </Marquee>

      {/* Connected-Tab Project Popup (sketched silhouette) */}
      <AnimatePresence>
        {activeSkill && (
          <motion.div
            key={activeSkill.logo.src}
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 420, damping: 30 }}
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
            style={{
              left: activeSkill.left,
              bottom: activeSkill.bottom,
              maxWidth: POPUP_MAX_WIDTH,
            }}
            className="absolute z-40 w-max min-w-[260px] pb-2"
          >
            <div className="flex flex-col items-start drop-shadow-[0_14px_34px_rgba(0,0,0,0.9)]">
              {/* Top Main Rounded Pill Card */}
              <div className="w-full bg-[#0b0b0b] border border-white/25 rounded-t-[26px] rounded-br-[26px] rounded-bl-none px-5 py-3.5 flex flex-col gap-2.5">
                {activeSkill.projects.length > 0 ? (
                  activeSkill.projects.map((project) => (
                    <div
                      key={project.slug}
                      className="flex items-center justify-between gap-4"
                    >
                      <span className="font-mono text-sm font-medium text-white truncate max-w-[190px]">
                        {project.title.split("—")[0].trim()}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveSkill(null);
                          onSelectProject?.(project);
                        }}
                        className="shrink-0 px-3.5 py-1 rounded-full border border-white/30 bg-white text-black font-mono text-xs font-semibold tracking-wider uppercase hover:bg-white/85 active:scale-95 transition-all cursor-pointer"
                      >
                        View
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs text-white/70">
                      {activeSkill.logo.fallback || "Core Skill"}
                    </span>
                    <span className="shrink-0 px-2.5 py-0.5 rounded-full border border-white/15 font-mono text-[10px] uppercase tracking-wider text-white/50">
                      Stack
                    </span>
                  </div>
                )}
              </div>

              {/* Bottom-Left Seamlessly Attached Skill Tab + Concave Inner Corner */}
              <div className="flex items-start -mt-px">
                <div className="bg-[#0b0b0b] border-x border-b border-white/25 rounded-b-[18px] px-4 py-1.5 inline-flex items-center gap-2">
                  <img
                    src={activeSkill.logo.src}
                    alt=""
                    className="w-3.5 h-3.5 object-contain opacity-90"
                  />
                  <span className="font-mono text-[11px] uppercase tracking-wider text-white">
                    {activeSkill.logo.alt}
                  </span>
                </div>
                {/* Smooth concave corner fillet joining tab to main pill */}
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="-ml-px pointer-events-none"
                  aria-hidden="true"
                >
                  <path d="M0 0H16C7.163 0 0 7.163 0 16V0Z" fill="#0b0b0b" />
                  <path
                    d="M0.5 16C0.5 7.44 7.44 0.5 16 0.5"
                    stroke="rgba(255,255,255,0.25)"
                    strokeWidth="1"
                  />
                </svg>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
