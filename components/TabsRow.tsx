export type TabsRowProps = {
  active: string;
  onSelect: (tab: string) => void;
};

const tabs = ["Overview", "Repositories", "Projects", "Packages", "Stars"];

export function TabsRow({ active, onSelect }: TabsRowProps) {
  return (
    <div className="leo-tabs" role="tablist" aria-label="Profile sections">
      {tabs.map((t) => (
        <button
          key={t}
          type="button"
          role="tab"
          aria-selected={t === active}
          className={`leo-tab${t === active ? " active" : ""}`}
          onClick={() => onSelect(t)}
        >
          {t}
        </button>
      ))}
    </div>
  );
}
