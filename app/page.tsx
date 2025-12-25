'use client'
import Image from "next/image";
import { useState } from "react";
import { VintageFrame } from "@/components/VintageFrame";
import { TabsRow } from "@/components/TabsRow";
import { RepoCard } from "@/components/RepoCard";
import { Heatmap } from "@/components/Heatmap";

const repos = [
  {
    name: "NAVAI",
    desc: "Vision-to-voice navigation engine improving accessibility while eliminating $12K in hardware cost.",
    tags: ["Computer Vision", "LLMs", "Accessibility"],
    stars: 231,
    forks: 54,
    watchers: 54,
  },
  {
    name: "Multimodal AI Health Assistant",
    desc: "HIPAA-compliant clinical intelligence system for image, text, and voice-based diagnosis.",
    tags: ["Healthcare AI", "Multimodal Systems", "Cloud Architecture"],
    stars: 182,
    forks: 40,
    watchers: 40,
  },
  {
    name: "Agentic Financial Automation",
    desc: "Market-aware advisory system with autonomous decision pipelines and serverless execution.",
    tags: ["Agentic AI", "Serverless", "Financial Systems"],
    stars: 375,
    forks: 67,
    watchers: 67,
  },
];

export default function Page() {
  const [activeTab, setActiveTab] = useState("Overview");

  return (
    <VintageFrame>
      <header className="leo-header">
        <div className="leo-content">
          <h1 className="leo-name ink">Ashutosh Rudraksh</h1>

          <div className="leo-handle">
            @ashutosh
            <button className="leo-follow">Follow</button>
          </div>

          <p className="leo-bio">
            Engineer of intelligent systems, architect of scalable cloud infrastructure, and builder of applied machine intelligence.
          </p>

          <div className="leo-meta">
            <span className="leo-meta-item">
              <Image className="vintage-icon" src="/engraved-icons/globe.svg" alt="" width={14} height={14} />
              ashutoshr.dev
            </span>
            <span className="leo-meta-item">
              <Image className="vintage-icon" src="/engraved-icons/map-pin.svg" alt="" width={14} height={14} />
              San Jose, California
            </span>
            <span className="leo-meta-item">
              <Image className="vintage-icon" src="/engraved-icons/scroll.svg" alt="" width={14} height={14} />
              Joined Anno MMXXV
            </span>
          </div>

          <div className="leo-motto ink">
            In Service of Scalable Intelligence
          </div>
        </div>
      </header>

      <TabsRow active={activeTab} onSelect={setActiveTab} />

      {activeTab === "Overview" && (
        <main style={main} className="layout-main">
          <section style={left}>
            <div style={subSection}>
              <h3 style={h3} className="ink">Formal Training & Scholastic Study</h3>
              <div style={{ fontSize: 13.5, lineHeight: 1.5 }}>
                <div><strong>Master of Science in Computer Engineering</strong></div>
                <div>The Ohio State University — Honor Society of Phi Kappa Phi</div>
                <div>Specialization in Machine Learning, Computer Vision, and Natural Language Processing</div>
                <div>Graduated May 2025 · GPA: 3.8 / 4.0</div>
              </div>
            </div>

            <div className="hr" />

            <div style={subSection}>
              <h3 style={h3} className="ink">Professional Appointments</h3>
              <div style={{ fontSize: 13.5, lineHeight: 1.5 }}>
                <div><strong>Software Engineer Intern — Wexner Medical Center</strong></div>
                <div className="muted">
                  Designed and deployed an AI-driven clinical document processing platform, automating medical data entry and reducing manual effort by sixty percent. Fine-tuned language models for precision and efficiency, improving classification accuracy while reducing computational cost.
                </div>
              </div>
            </div>
          </section>

          <aside style={right} className="layout-side">
            <h2 style={h2} className="ink">Scholarly & Professional Record</h2>
            <div className="muted" style={{ fontSize: 13, marginTop: 4 }}>
              53 documented contributions in the previous year across research, production systems, and applied machine intelligence.
            </div>

            <div style={{ marginTop: 10 }}>
              <Heatmap seed={1452} />
            </div>

            <ul style={bullets}>
              <li>Architected AI-driven clinical data systems, saving 100+ staff hours per week (~$250K annually).</li>
              <li>Deployed distributed financial microservices processing 2M transactions/month with 99.99% uptime.</li>
              <li>Designed real-time navigation intelligence reducing market development cost by $12,000.</li>
            </ul>

            <div style={subSection}>
              <h3 style={h3} className="ink">Domains of Mastery</h3>
              <div style={{ fontSize: 13.5, lineHeight: 1.6 }}>
                <div><strong>Languages:</strong> Python, Java</div>
                <div><strong>Intelligent Systems:</strong> Machine Learning, NLP, Computer Vision, RAG, LLM Fine-Tuning</div>
                <div><strong>Frameworks:</strong> FastAPI, Spring Boot, React (Next.js), PyTorch, LangChain</div>
                <div><strong>Cloud & Infrastructure:</strong> AWS, Docker, Kubernetes, Serverless Architectures</div>
                <div><strong>Data & Systems:</strong> MongoDB, DynamoDB, Kafka, Neo4j, Spark</div>
              </div>
            </div>

            <div className="hr" />

            <div style={followersBox}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <h3 style={h3} className="ink">Followers</h3>
                <span className="muted" style={{ fontSize: 12 }}>1,323</span>
              </div>

              <div style={followerIcons}>
                {["☉", "✶", "✹", "❖"].map((c, i) => (
                  <span key={i} style={icon}>{c}</span>
                ))}
              </div>

              <div className="muted" style={{ fontSize: 12, marginTop: 8 }}>
                • Hidden Knowledge<br/>
                • RenaissanceScript<br/>
                • NeoMachine
              </div>
            </div>
          </aside>
        </main>
      )}

      {activeTab === "Repositories" && (
        <section style={{ ...panel, marginTop: 14 }}>
          <div style={sectionTitleRow}>
            <h2 style={h2} className="ink">Repositories</h2>
          </div>
          <div style={repoList} className="repo-list">
            {repos.map((r) => (
              <RepoCard key={r.name} repo={r} />
            ))}
          </div>
        </section>
      )}

      {activeTab === "Projects" && (
        <section style={{ ...panel, marginTop: 14 }}>
          <h2 style={h2} className="ink">Projects & Mechanical Inventions</h2>
          <p className="muted" style={{ fontSize: 13.5, marginTop: 8 }}>
            Selected works are cataloged under Repositories; additional project briefs will be penned here.
          </p>
        </section>
      )}

      {activeTab === "Packages" && (
        <section style={{ ...panel, marginTop: 14 }}>
          <h2 style={h2} className="ink">Packages</h2>
          <p className="muted" style={{ fontSize: 13.5, marginTop: 8 }}>
            No packages are shelved yet—the workshop awaits its first sealed bundles.
          </p>
        </section>
      )}

      {activeTab === "Stars" && (
        <section style={{ ...panel, marginTop: 14 }}>
          <h2 style={h2} className="ink">Stars</h2>
          <p className="muted" style={{ fontSize: 13.5, marginTop: 8 }}>
            Starred works will be cataloged here when marked for special study.
          </p>
        </section>
      )}

      {/* faint sketch background (optional) */}
      <div style={bgSketch} aria-hidden />
    </VintageFrame>
  );
}

const main: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: 22,
  paddingTop: 18,
  position: "relative",
  zIndex: 1,
};

const left: React.CSSProperties = { minWidth: 0 };

const right: React.CSSProperties = {
  borderLeft: "1px solid rgba(42,31,22,.18)",
  paddingLeft: 20,
};

const sectionTitleRow: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 10,
};

const h2: React.CSSProperties = { margin: 0, fontSize: 20 };
const h3: React.CSSProperties = { margin: 0, fontSize: 16 };

const panel: React.CSSProperties = {
  borderRadius: 12,
  padding: 16,
  border: "1px solid rgba(42,31,22,.18)",
  background: "rgba(255,255,255,.14)",
};

const repoList: React.CSSProperties = {
  marginTop: 14,
  display: "grid",
  gap: 16,
  gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
};

const subSection: React.CSSProperties = {
  borderRadius: 12,
  padding: 16,
  marginBottom: 14,
  border: "1px solid rgba(42,31,22,.18)",
  background: "rgba(255,255,255,.14)",
};

const bullets: React.CSSProperties = {
  margin: "14px 0 0",
  paddingLeft: 20,
  color: "rgba(42,31,22,.78)",
  fontSize: 14,
  lineHeight: 1.7,
};

const followersBox: React.CSSProperties = {
  borderRadius: 12,
  padding: 14,
  border: "1px solid rgba(42,31,22,.18)",
  background: "rgba(255,255,255,.14)",
};

const followerIcons: React.CSSProperties = {
  display: "flex",
  gap: 10,
  marginTop: 10,
};

const icon: React.CSSProperties = {
  width: 34,
  height: 34,
  display: "grid",
  placeItems: "center",
  borderRadius: 10,
  border: "1px solid rgba(42,31,22,.22)",
  background: "rgba(255,255,255,.16)",
};

const bgSketch: React.CSSProperties = {
  position: "absolute",
  inset: 0,
  pointerEvents: "none",
  opacity: 0.12,
  backgroundImage:
    "radial-gradient(2px 2px at 20% 30%, rgba(42,31,22,.8) 45%, transparent 48%)," +
    "radial-gradient(2px 2px at 65% 35%, rgba(42,31,22,.8) 45%, transparent 48%)," +
    "radial-gradient(2px 2px at 70% 70%, rgba(42,31,22,.8) 45%, transparent 48%)," +
    "radial-gradient(2px 2px at 35% 80%, rgba(42,31,22,.8) 45%, transparent 48%)",
  backgroundRepeat: "no-repeat",
};
