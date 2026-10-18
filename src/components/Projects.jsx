import { useRef, useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Maximize2, X, Github, ExternalLink } from "lucide-react";
import AnimatedTitle from "./AnimatedTitle";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    title: "Chennai Land Cover Change Detection: Siamese Swin Transformer",
    shortDesc: "Siamese Swin-Tiny model on 9-band Sentinel-2 imagery transferring 2021 labels to 2017–2025 scenes with 85.64% accuracy and 0.6422 mIoU.",
    description: "Built a Siamese Swin-Tiny LULC model with bottleneck self-attention, ASPP, and bidirectional cross-attention. Engineered 9-band Sentinel-2 representations and unsupervised Water-Gated Change Vector Analysis. Bio-inspired GWO hyperparameter optimization.",
    tags: ["Swin Transformer", "PyTorch", "Sentinel-2", "Change Detection", "Grad-CAM"],
    category: "Remote Sensing / DL",
    badgeClass: "badge-dl",
    image: "/assets/projects/proj-lulc.png",
    github: "https://github.com/Hareeshreddyvaka/lulc-chennai",
    accent: "#06FFA5",
  },
  {
    id: 2,
    title: "Face Shape Classification & Hairstyle Try-On",
    shortDesc: "3-model ensemble (EfficientNet-B3, MobileNetV2, CoAtNet-Tiny) achieving 89.6% accuracy across 5 face shape categories.",
    description: "Built a weighted soft-voting ensemble of three architectures. Added a virtual hairstyle try-on pipeline using MediaPipe facial landmarks and alpha compositing to overlay hairstyle images onto input photos.",
    tags: ["EfficientNet-B3", "MobileNetV2", "PyTorch", "MediaPipe", "OpenCV"],
    category: "Deep Learning",
    badgeClass: "badge-dl",
    image: "/assets/projects/proj-face-shape.png",
    github: "https://github.com/Hareeshreddyvaka/Face-Shape-TryOn",
    accent: "#00F5FF",
  },
  {
    id: 3,
    title: "Multi-Agent Warehouse Robot Coordination",
    shortDesc: "MAPPO system coordinating multiple warehouse robots with curriculum learning across 10×10 to 20×20 grid environments.",
    description: "Centralized critic architecture where each agent acts independently but the critic sees the full state during training. Applied Generalized Advantage Estimation (GAE) to reduce gradient variance.",
    tags: ["MAPPO", "PyTorch", "Curriculum Learning", "GAE", "MARL"],
    category: "Reinforcement Learning",
    badgeClass: "badge-rl",
    image: "/assets/projects/proj-marl.png",
    github: "https://github.com/Hareeshreddyvaka/warehouse-rl-mappo",
    accent: "#06FFA5",
  },
  {
    id: 4,
    title: "DeepHealthX — Explainable Cardiac Detection",
    shortDesc: "Multi-modal deep learning model fusing clinical lab data, ECG signals, and cardiac MRI with full XAI layer.",
    description: "Three-input model with SHAP for tabular attribution, Grad-CAM for MRI spatial attention, and temporal gradient saliency for ECG decisions. Written up as an IEEE Access-format paper.",
    tags: ["SHAP", "Grad-CAM", "TensorFlow", "Multi-modal", "XAI"],
    category: "Explainable AI",
    badgeClass: "badge-xai",
    image: "/assets/projects/proj-deephealthx.png",
    github: "https://github.com/Hareeshreddyvaka/DeepHealthX_XAI",
    accent: "#A855F7",
  },
  {
    id: 5,
    title: "SecureDocs — Cryptographic File Sharing",
    shortDesc: "Flask web app with AES-256-GCM file encryption, RSA-2048 key exchange, and TOTP-based 2FA login.",
    description: "Every file operation is written to an audit log. Document owners can grant or revoke recipient access with expiry controls. Simulated cloud storage and KMS demo pages included.",
    tags: ["AES-256-GCM", "RSA-2048", "Flask", "TOTP", "Python"],
    category: "Security",
    badgeClass: "badge-sec",
    image: "/assets/projects/proj-securedocs.png",
    github: "https://github.com/Hareeshreddyvaka/SecureOffice",
    accent: "#F87171",
  },
  {
    id: 6,
    title: "Automated Placement & Internship Tracker",
    shortDesc: "n8n workflow watching Gmail via OAuth2, using Google Gemini to extract structured fields from placement emails.",
    description: "Handled base64-encoded MIME payloads and routed parsed data into a centralized tracker. Extracts company, role, deadline, CTC, and eligibility automatically — no manual checking needed.",
    tags: ["n8n", "Gmail API", "Google Gemini", "OAuth2", "Automation"],
    category: "Automation",
    badgeClass: "badge-auto",
    image: "/assets/projects/proj-placement.png",
    github: "#",
    accent: "#FBBF24",
  },
  {
    id: 7,
    title: "Car Rental Customer Feedback Analyzer",
    shortDesc: "IBM watsonx.ai-powered sentiment analysis dashboard identifying recurring complaint patterns in customer reviews.",
    description: "Classified reviews as positive, neutral, or negative, then visualized the sentiment breakdown to find recurring complaint patterns. Reduced manual review time by 68%.",
    tags: ["IBM watsonx.ai", "Sentiment Analysis", "Python", "NLP"],
    category: "NLP",
    badgeClass: "badge-nlp",
    image: "/assets/projects/proj-feedback.png",
    github: "#",
    accent: "#60A5FA",
  },
];

const ProjectCard = ({ project, index, onOpenPreview }) => {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(cardRef.current, {
      rotateX: -y * 8,
      rotateY: x * 8,
      duration: 0.4,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = () => {
    gsap.to(cardRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.6,
      ease: "power2.out",
    });
    setIsHovered(false);
  };

  return (
    <div
      ref={cardRef}
      className="project-card neural-card rounded-2xl overflow-hidden flex-shrink-0 w-[300px] sm:w-[350px] md:w-[380px] flex flex-col justify-between border border-white/10 bg-[#0d1220]/90 backdrop-blur-md transition-all duration-300"
      style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      {/* Image container with click-to-preview */}
      <div
        className="relative h-40 sm:h-44 overflow-hidden group/img cursor-pointer"
        onClick={() => onOpenPreview(project)}
      >
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover/img:scale-105"
          onError={(e) => {
            e.target.style.display = "none";
            e.target.parentElement.style.background = `linear-gradient(135deg, rgba(0,0,0,0.8), ${project.accent}22)`;
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d1220] via-transparent to-transparent opacity-80" />

        {/* Category badge */}
        <div className={`absolute top-2.5 left-2.5 flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-mono backdrop-blur-md bg-[#0d1220]/80 ${project.badgeClass}`}>
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: project.accent }} />
          {project.category}
        </div>

        {/* Zoom badge indicator */}
        <div className="absolute top-2.5 right-2.5 flex items-center gap-1 rounded-full bg-black/60 px-2 py-1 text-[10px] font-mono text-white/80 border border-white/15 opacity-0 group-hover/img:opacity-100 transition-opacity duration-200">
          <Maximize2 className="w-3 h-3" />
          <span>Zoom</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between">
        <div>
          <h3 className="font-zentry text-sm sm:text-base font-bold uppercase text-white leading-snug mb-1.5 line-clamp-2 min-h-[2.5rem]">
            {project.title}
          </h3>
          <p className="text-xs font-general text-[#8892a4] leading-relaxed mb-3 line-clamp-3 min-h-[3.25rem]">
            {project.shortDesc}
          </p>
        </div>

        <div>
          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            {project.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] font-mono text-white/70"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between pt-2 border-t border-white/5">
            {project.github && project.github !== "#" ? (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-mono font-medium transition-colors duration-200 hover:brightness-125"
                style={{ color: project.accent }}
                onClick={(e) => e.stopPropagation()}
              >
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                <span>GitHub</span>
              </a>
            ) : (
              <span className="text-xs font-mono text-white/30">Private Repo</span>
            )}

            <button
              onClick={() => onOpenPreview(project)}
              className="flex items-center gap-1 text-[11px] font-mono text-white/60 hover:text-white transition-colors"
            >
              <Maximize2 className="w-3 h-3" />
              <span>Details</span>
            </button>
          </div>
        </div>
      </div>

      {/* Glow border on hover */}
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          boxShadow: `inset 0 0 30px ${project.accent}15, 0 0 30px ${project.accent}10`,
        }}
      />
    </div>
  );
};

const Projects = () => {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const titleRef = useRef(null);
  const progressRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);

  // Close modal on Escape and lock background scroll
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    if (selectedProject) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      // Title entrance
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );

      // Horizontal scroll for project track
      const track = trackRef.current;
      if (!track) return;

      const getScrollAmount = () => track.scrollWidth - track.parentElement.clientWidth;

      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${getScrollAmount() + 250}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressRef.current) {
              progressRef.current.style.width = `${Math.min(100, Math.max(0, self.progress * 100))}%`;
            }
          },
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative bg-neural-black h-screen max-h-screen min-h-[580px] w-full flex flex-col justify-between py-5 sm:py-7 px-4 sm:px-8 lg:px-12 overflow-hidden"
    >
      {/* Header */}
      <div ref={titleRef} className="w-full max-w-7xl mx-auto flex-shrink-0 mb-2 sm:mb-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="section-tag !text-[10px] !py-0.5 !px-3">02 / Projects</span>
            </div>
            <AnimatedTitle
              title="WHAT I'VE BUILT"
              containerClass="!text-left !text-2xl sm:!text-4xl lg:!text-5xl text-white [&_.flex-center]:!justify-start [&_.flex-center]:!px-0"
            />
          </div>
          <div className="flex items-center gap-4 sm:gap-6">
            <p className="max-w-md text-xs sm:text-sm font-general text-[#8892a4] leading-relaxed hidden md:block">
              From multi-agent reinforcement learning systems to explainable medical AI — engineered for real-world impact.
            </p>
            <div className="flex items-center gap-2 text-[11px] sm:text-xs font-mono text-[#00F5FF]/80 whitespace-nowrap border border-[#00F5FF]/30 rounded-full px-3 py-1 bg-[#00F5FF]/5">
              <span>Scroll to explore</span>
              <span className="animate-pulse">→</span>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal scroll track */}
      <div className="overflow-hidden w-full max-w-7xl mx-auto flex-1 flex items-center">
        <div
          ref={trackRef}
          className="flex gap-4 sm:gap-6 will-change-transform py-2"
          style={{ width: "max-content" }}
        >
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onOpenPreview={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Bottom status & scroll indicator */}
      <div className="w-full max-w-7xl mx-auto flex-shrink-0 pt-2 flex items-center justify-between text-[11px] font-mono text-white/40">
        <div className="flex items-center gap-3">
          <span className="text-[#00F5FF] font-semibold">01</span>
          <div className="w-24 sm:w-48 h-1 bg-white/10 rounded-full overflow-hidden">
            <div
              ref={progressRef}
              className="h-full bg-gradient-to-r from-[#00F5FF] to-[#06FFA5] rounded-full w-0 transition-all duration-75"
            />
          </div>
          <span>07</span>
        </div>
        <span className="text-[10px] sm:text-[11px] text-white/40">
          Click any card to inspect architecture schematic & results
        </span>
      </div>

      {/* Full-view Project Lightbox Modal */}
      {selectedProject &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-md animate-fadeIn"
            onClick={() => setSelectedProject(null)}
          >
            <div
              className="relative bg-[#0d1220] border border-white/20 rounded-2xl max-w-3xl w-full max-h-[88vh] overflow-y-auto p-5 sm:p-7 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Header */}
              <div className="flex items-center gap-2 mb-3">
                <div className={`flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-xs font-mono ${selectedProject.badgeClass}`}>
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: selectedProject.accent }} />
                  {selectedProject.category}
                </div>
              </div>

              <h3 className="font-zentry text-xl sm:text-2xl font-bold uppercase text-white mb-4 pr-10">
                {selectedProject.title}
              </h3>

              {/* High-res Image preview */}
              <div className="relative rounded-xl overflow-hidden border border-white/10 bg-black/50 mb-5">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-auto max-h-[50vh] object-contain mx-auto"
                />
              </div>

              {/* Deep Description */}
              <div className="mb-5">
                <h4 className="text-xs font-mono uppercase tracking-widest text-[#00F5FF] mb-2">Technical Overview</h4>
                <p className="text-sm font-general text-[#b0bac9] leading-relaxed mb-3">
                  {selectedProject.description}
                </p>
                <p className="text-xs font-general text-[#8892a4] leading-relaxed">
                  {selectedProject.shortDesc}
                </p>
              </div>

              {/* Tags & Links */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-mono text-white/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {selectedProject.github && selectedProject.github !== "#" ? (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-full px-4 py-2 text-xs font-mono font-semibold transition-all shadow-lg"
                    style={{
                      background: `${selectedProject.accent}20`,
                      color: selectedProject.accent,
                      border: `1px solid ${selectedProject.accent}50`,
                    }}
                  >
                    <Github className="w-4 h-4" />
                    <span>View Repository</span>
                    <ExternalLink className="w-3.5 h-3.5 ml-0.5" />
                  </a>
                ) : (
                  <span className="text-xs font-mono text-white/40">Private Academic Repository</span>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};

export default Projects;

