import type { OfferFilters as Filters } from "@/lib/filterOffers";

type OfferFiltersProps = {
  majors: string[];
  filters: Filters;
  onChange: (key: keyof Filters, value: string) => void;
  onClear: () => void;
};

export default function OfferFilters({
  majors,
  filters,
  onChange,
  onClear,
}: OfferFiltersProps) {
  const filterOptions = [
    {
      key: "major",
      label: "Kierunek studiów",
      options: majors.map((major) => ({
        value: major,
        label: major,
      })),
    },
    {
      key: "workMode",
      label: "Tryb pracy",
      options: [
        { value: "remote", label: "Zdalnie" },
        { value: "hybrid", label: "Hybrydowo (Kraków)" },
        { value: "onsite", label: "Stacjonarnie" },
      ],
    },
    {
      key: "schedule",
      label: "Wymiar godzin",
      options: [
        { value: "part-time", label: "Niepełny etat" },
        { value: "full-time", label: "Pełny etat" },
        { value: "flexible", label: "Elastyczny czas pracy" },
      ],
    },
    {
      key: "experienceLevel",
      label: "Doświadczenie",
      options: [
        { value: "intern", label: "Stażysta" },
        { value: "junior", label: "Junior" },
      ],
    },
  ] as const;

  const activeFilters = filterOptions.filter(
    (filter) => filters[filter.key]
  );

  return (
    <section
      aria-label="Filtrowanie ofert"
      className="mt-6 rounded-lg border p-4"
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold">Filtry</h2>

        <button
          type="button"
          onClick={onClear}
          disabled={activeFilters.length === 0}
          className="cursor-pointer text-sm underline
            disabled:cursor-default disabled:opacity-40"
        >
          Wyczyść filtry
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {filterOptions.map((filter) => (
          <label
            key={filter.key}
            className="flex min-w-0 flex-col gap-2"
          >
            <span className="text-sm font-medium">
              {filter.label}
            </span>

            <select
              value={filters[filter.key] ?? ""}
              onChange={(event) =>
                onChange(filter.key, event.target.value)
              }
              className="w-full cursor-pointer rounded-lg border
                bg-background px-3 py-2 text-sm text-foreground"
            >
              <option value="">Wszystkie</option>

              {filter.options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>

      {activeFilters.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium">
            Aktywne filtry:
          </span>

          {activeFilters.map((filter) => {
            const selectedOption = filter.options.find(
              (option) => option.value === filters[filter.key]
            );

            return (
              <button
                key={filter.key}
                type="button"
                onClick={() => onChange(filter.key, "")}
                aria-label={`Usuń filtr: ${selectedOption?.label}`}
                className="flex cursor-pointer items-center gap-2
                  rounded-full border px-3 py-1 text-sm
                  hover:bg-foreground hover:text-background"
              >
                {selectedOption?.label}
                <span aria-hidden="true">×</span>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}