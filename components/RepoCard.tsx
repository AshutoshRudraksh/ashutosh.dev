type Repo = {
  name: string;
  desc: string;
  tags: string[];
  stars: number;
  forks: number;
  watchers: number;
};

export function RepoCard({ repo }: { repo: Repo }) {
  return (
    <div style={card}>
      <div style={titleRow}>
        <div style={title}>{repo.name}</div>
        <span className="label">★ {repo.stars}</span>
      </div>

      <div style={desc} className="muted">
        {repo.desc}
      </div>

      <div style={tagsRow}>
        {repo.tags.map((t) => (
          <span key={t} className="label">{t}</span>
        ))}
      </div>

      <div style={meta} className="muted">
        <span>⑂ {repo.forks}</span>
        <span>👁 {repo.watchers}</span>
      </div>
    </div>
  );
}

const card: React.CSSProperties = {
  borderRadius: 14,
  border: "2px double rgba(43,30,20,.45)",
  padding: "16px",
  background:
    "linear-gradient(180deg, rgba(255,255,255,.18), rgba(0,0,0,.03))",
  boxShadow: "0 10px 18px rgba(0,0,0,.14)",
};

const titleRow: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: 12,
};

const title: React.CSSProperties = {
  fontWeight: 700,
  letterSpacing: 0.22,
  fontSize: 16,
};

const desc: React.CSSProperties = {
  marginTop: 8,
  fontSize: 14.5,
  lineHeight: 1.55,
};

const tagsRow: React.CSSProperties = {
  marginTop: 12,
  display: "flex",
  gap: 8,
  flexWrap: "wrap",
};

const meta: React.CSSProperties = {
  marginTop: 12,
  display: "flex",
  gap: 16,
  fontSize: 13,
};
