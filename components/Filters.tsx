export type PlannerFilter = "today" | "thisWeek" | "cat" | "gate" | "mocks" | "backlog" | "all";

type FiltersProps = {
  active: PlannerFilter;
  search: string;
  onFilterChange: (filter: PlannerFilter) => void;
  onSearchChange: (search: string) => void;
};

const filters: { label: string; value: PlannerFilter }[] = [
  { label: "Today", value: "today" },
  { label: "This Week", value: "thisWeek" },
  { label: "CAT", value: "cat" },
  { label: "GATE ME", value: "gate" },
  { label: "Mocks", value: "mocks" },
  { label: "Backlog", value: "backlog" },
  { label: "All", value: "all" }
];

export function Filters({ active, search, onFilterChange, onSearchChange }: FiltersProps) {
  return (
    <section className="sticky top-0 z-20 -mx-4 border-y border-slate-200 bg-slate-50/95 px-4 py-3 backdrop-blur print:hidden md:mx-0 md:rounded-lg md:border">
      <div className="grid gap-3 lg:grid-cols-[1fr_auto]">
        <input
          className="min-h-11 rounded-md border border-slate-300 bg-white px-3 text-sm outline-none ring-emerald-500 focus:ring-2"
          placeholder="Search Thermodynamics, LRDI, JAM, mock..."
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
        <div className="flex gap-2 overflow-x-auto pb-1 lg:pb-0">
          {filters.map((filter) => (
            <button
              key={filter.value}
              className={`shrink-0 rounded-md border px-3 py-2 text-sm font-black ${
                active === filter.value
                  ? "border-slate-950 bg-slate-950 text-white"
                  : "border-slate-300 bg-white text-slate-700"
              }`}
              onClick={() => onFilterChange(filter.value)}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
