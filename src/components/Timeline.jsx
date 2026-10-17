import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AnimatedTitle from "./AnimatedTitle";

gsap.registerPlugin(ScrollTrigger);

const timelineItems = [
  {
    id: "proj_lulc",
    period: "2026",
    type: "Project",
    category: "projects",
    title: "Chennai Land Cover Change Detection: Siamese Swin Transformer",
    org: "Remote Sensing & DL Research",
    detail: "Built a Siamese Swin-Tiny model on 9-band Sentinel-2 imagery transferring 2021 labels to 2017–2025 scenes (85.64% OA, 0.6422 mIoU, 0.8145 Kappa). Unsupervised Water-Gated CVA + GWO optimizer. Research paper in preparation.",
    tags: ["Swin Transformer", "Sentinel-2", "Remote Sensing", "PyTorch", "Grad-CAM"],
    color: "#06FFA5",
    icon: "🛰️",
  },
  {
    id: "edu_vitt",
    period: "Aug 2023 – Present",
    type: "Education",
    category: "education",
    title: "B.Tech CSE — Artificial Intelligence & Machine Learning",
    org: "Vellore Institute of Technology (VIT), Chennai",
    detail: "CGPA: 7.82/10 | No active backlogs. Focus on Deep Learning, Reinforcement Learning, Explainable AI, & Compiler Design.",
    tags: ["AI/ML Specialization", "Deep Learning", "Reinforcement Learning", "XAI"],
    color: "#00F5FF",
    icon: "🎓",
  },
  {
    id: "proj_dhx",
    period: "Jan – May 2025",
    type: "Project",
    category: "projects",
    title: "DeepHealthX — Explainable Cardiac Disease Detection",
    org: "Academic Research",
    detail: "Multi-modal DL model fusing clinical lab data, ECG signals, and cardiac MRI with SHAP + Grad-CAM + Temporal Saliency. IEEE Access format paper.",
    tags: ["Multi-modal AI", "XAI", "Research Paper", "TensorFlow"],
    color: "#A855F7",
    icon: "🔬",
  },
  {
    id: "proj_marl",
    period: "Jan – May 2025",
    type: "Project",
    category: "projects",
    title: "Multi-Agent Warehouse Robot Coordination (MARL)",
    org: "Deep Learning Coursework",
    detail: "MAPPO system with centralized critic coordinating warehouse robots across 10×10 to 20×20 grids with curriculum learning and GAE.",
    tags: ["MARL", "MAPPO", "Curriculum Learning", "PyTorch"],
    color: "#06FFA5",
    icon: "🤖",
  },
  {
    id: "proj_face",
    period: "Jan – May 2025",
    type: "Project",
    category: "projects",
    title: "Face Shape Classification & Virtual Hairstyle Try-On",
    org: "Computer Vision Coursework",
    detail: "Weighted soft-voting ensemble (EfficientNet-B3, MobileNetV2, CoAtNet-Tiny) hitting ~89.6% accuracy with MediaPipe try-on pipeline.",
    tags: ["EfficientNet", "Ensemble", "MediaPipe", "OpenCV"],
    color: "#00F5FF",
    icon: "👁️",
  },
  {
    id: "proj_sec",
    period: "2025",
    type: "Project",
    category: "projects",
    title: "SecureDocs — Cryptographic File Sharing",
    org: "Compiler Design Course Project",
    detail: "Flask web app featuring AES-256-GCM file encryption, RSA-2048 key exchange, TOTP 2FA login, and immutable audit logs.",
    tags: ["Cryptography", "AES-256-GCM", "RSA-2048", "Flask"],
    color: "#F87171",
    icon: "🔐",
  },
  {
    id: "proj_n8n",
    period: "2025",
    type: "Project",
    category: "projects",
    title: "Automated Placement & Internship Tracker",
    org: "Personal Project",
    detail: "n8n workflow watching Gmail via OAuth2, leveraging Google Gemini API to extract structured opportunity fields automatically.",
    tags: ["n8n", "Gmail API", "Google Gemini", "Automation"],
    color: "#FBBF24",
    icon: "⚡",
  },
  {
    id: "cert_mcp",
    period: "2026",
    type: "Certification",
    category: "certifications",
    title: "Introduction to MCP",
    org: "Anthropic Academy",
    detail: "Mastered Model Context Protocol (MCP) concepts, server & client integration, tool creation, and prompt context optimization.",
    tags: ["MCP", "Anthropic", "Model Context Protocol", "AI Tools"],
    color: "#F59E0B",
    icon: "🏆",
  },
  {
    id: "cert_ibm",
    period: "2025",
    type: "Certification",
    category: "certifications",
    title: "IBM Generative AI Certification",
    org: "IBM SkillsBuild",
    detail: "Mastered Generative AI fundamentals, IBM watsonx.ai platform, prompt engineering, and enterprise AI application development.",
    tags: ["IBM watsonx", "GenAI", "Prompt Engineering", "LLMs"],
    color: "#60A5FA",
    icon: "🏆",
  },
  {
    id: "proj_watsonx",
    period: "2024",
    type: "Project",
    category: "projects",
    title: "Car Rental Customer Feedback Analyzer",
    org: "NLP Project",
    detail: "Leveraged IBM watsonx.ai to classify customer reviews and visualize sentiment breakdown, uncovering actionable service gaps.",
    tags: ["IBM watsonx.ai", "Sentiment Analysis", "Python", "NLP"],
    color: "#60A5FA",
    icon: "📊",
  },
  {
    id: "edu_xii",
    period: "2023",
    type: "Education",
    category: "education",
    title: "Class XII (Intermediate) — 97.5%",
    org: "Narayana Junior College, Vijayawada",
    detail: "Board of Intermediate Education, AP. Achieved 975/1000 (97.5%) with distinction in Mathematics, Physics, and Chemistry.",
    tags: ["Intermediate", "MPC", "97.5% Score", "AP Board"],
    color: "#06FFA5",
    icon: "📜",
  },
  {
    id: "proj_rest",
    period: "2023",
    type: "Project",
    category: "projects",
    title: "Responsive Restaurant Website",
    org: "Web Development",
    detail: "Multi-page responsive site with table booking, feedback form, and contact page tested across mobile & desktop browsers.",
    tags: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
    color: "#A855F7",
    icon: "🌐",
  },
  {
    id: "edu_x",
    period: "2021",
    type: "Education",
    category: "education",
    title: "Class X (Secondary School Certificate) — 100%",
    org: "Sri Surya Vidyaniketan, Ongole",
    detail: "Board of Secondary Education, AP. Perfect score of 600/600 (100%), building strong foundational mathematical and analytical skills.",
    tags: ["Class X", "100% Perfect Score", "AP State Board"],
    color: "#00F5FF",
    icon: "🎖️",
  },
];

const categories = [
  { id: "all", label: "All Milestones", icon: "✨" },
  { id: "education", label: "Education", icon: "🎓" },
  { id: "projects", label: "Projects & Builds", icon: "🚀" },
  { id: "certifications", label: "Certifications", icon: "🏆" },
];

const Timeline = () => {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredItems = timelineItems.filter(
    (item) => activeCategory === "all" || item.category === activeCategory
  );

  useGSAP(
    () => {
      const ctx = gsap.context(() => {
        // Animate timeline line growth
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            transformOrigin: "top center",
            ease: "none",
            scrollTrigger: {
              trigger: lineRef.current,
              start: "top 80%",
              end: "bottom 20%",
              scrub: true,
            },
          }
        );

        // Animate timeline items
        gsap.fromTo(
          ".tl-item",
          { opacity: 0, x: -24 },
          {
            opacity: 1,
            x: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: "power2.out",
          }
        );
      }, sectionRef);

      return () => ctx.revert();
    },
    { scope: sectionRef, dependencies: [activeCategory] }
  );

  return (
    <section id="journey" ref={sectionRef} className="relative bg-neural-black py-24 px-6 sm:px-12">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <span className="section-tag mb-4 inline-flex">04 / Journey</span>
          <AnimatedTitle
            title="THE <br /> JOURNEY"
            containerClass="!text-left text-white"
          />
          <p className="mt-4 max-w-xl text-sm font-general text-[#8892a4] leading-relaxed">
            From scoring 100% in Class X to B.Tech at VIT Chennai and building complex multi-agent AI systems —
            explore my academic foundation and project evolution.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-12 border-b border-white/10 pb-4">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-mono transition-all duration-300 ${
                  isActive
                    ? "bg-cyan-glow/15 border border-cyan-glow/50 text-cyan-glow shadow-[0_0_15px_rgba(0,245,255,0.2)]"
                    : "bg-white/5 border border-white/10 text-white/60 hover:border-white/20 hover:text-white"
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
                <span className="ml-1 rounded-full bg-white/10 px-1.5 py-0.2 text-[9px] text-white/50">
                  {cat.id === "all"
                    ? timelineItems.length
                    : timelineItems.filter((i) => i.category === cat.id).length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Timeline */}
        <div className="tl-container relative min-h-[400px]">
          {/* Vertical line */}
          <div
            ref={lineRef}
            className="timeline-line absolute left-[18px] top-0 bottom-0"
            style={{
              background: "linear-gradient(180deg, #00F5FF, #7C3AED, transparent)",
              width: "1px",
              opacity: 0.5,
            }}
          />

          <div className="space-y-6 pl-12">
            {filteredItems.map((item) => (
              <div key={item.id} className="tl-item relative">
                {/* Dot */}
                <div
                  className="absolute -left-12 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-transform duration-300 hover:scale-125"
                  style={{
                    borderColor: item.color,
                    background: `${item.color}15`,
                    boxShadow: `0 0 12px ${item.color}40`,
                    top: "2px",
                    left: "-39px",
                  }}
                >
                  <div
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: item.color }}
                  />
                </div>

                {/* Card */}
                <div className="neural-card rounded-xl p-5 hover:border-white/20 transition-all duration-300">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-base">{item.icon}</span>
                      <span
                        className="text-[10px] font-mono uppercase tracking-widest rounded-full px-2.5 py-0.5 border"
                        style={{
                          color: item.color,
                          borderColor: `${item.color}35`,
                          background: `${item.color}12`,
                        }}
                      >
                        {item.type}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-white/40">{item.period}</span>
                  </div>

                  <h3 className="font-general font-semibold text-base text-white mb-0.5">
                    {item.title}
                  </h3>
                  <p className="text-xs font-mono text-cyan-glow/80 mb-2">{item.org}</p>
                  <p className="text-xs font-general text-[#8892a4] leading-relaxed mb-3">
                    {item.detail}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] font-mono text-white/60"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
