"use client";

import { useSearchParams } from "next/navigation";
import OfferCard from "@/components/OfferCard";
import OfferFilters from "@/components/OfferFilters";
import {
  filterOffers,
  type OfferFilters as Filters,
} from "@/lib/filterOffers";
import type { Offer } from "@/types/offer";

type OfferListProps = {
  offers: Offer[];
};

export default function OfferList({ offers }: OfferListProps) {
  const searchParams = useSearchParams();

  const majors = [
    ...new Set(offers.flatMap((offer) => offer.tags)),
  ].sort((a, b) => a.localeCompare(b, "pl"));

  const major = searchParams.get("major");
  const workMode = searchParams.get("workMode");
  const schedule = searchParams.get("schedule");
  const experienceLevel = searchParams.get("experienceLevel");

  const filters: Filters = {
    major: major && majors.includes(major) ? major : undefined,

    workMode:
      workMode === "remote" ||
      workMode === "hybrid" ||
      workMode === "onsite"
        ? workMode
        : undefined,

    schedule:
      schedule === "part-time" ||
      schedule === "full-time" ||
      schedule === "flexible"
        ? schedule
        : undefined,

    experienceLevel:
      experienceLevel === "intern" || experienceLevel === "junior"
        ? experienceLevel
        : undefined,
  };

  function updateFilter(key: keyof Filters, value: string) {
    const url = new URL(window.location.href);

    if (value) {
      url.searchParams.set(key, value);
    } else {
      url.searchParams.delete(key);
    }

    window.history.pushState(null, "", url.toString());
  }

  function clearFilters() {
    const url = new URL(window.location.href);

    url.searchParams.delete("major");
    url.searchParams.delete("workMode");
    url.searchParams.delete("schedule");
    url.searchParams.delete("experienceLevel");

    window.history.pushState(null, "", url.toString());
  }

  const filteredOffers = filterOffers(offers, filters);

  return (
    <>
      <OfferFilters
        majors={majors}
        filters={filters}
        onChange={updateFilter}
        onClear={clearFilters}
      />

      <p className="mt-4 text-sm" aria-live="polite">
        Liczba ofert: {filteredOffers.length}
      </p>

      {filteredOffers.length === 0 ? (
        <div className="mt-6 rounded-lg border p-6 text-center">
          <p>Brak ofert spełniających wybrane kryteria.</p>

          <button
            type="button"
            onClick={clearFilters}
            className="mt-3 cursor-pointer text-sm underline"
          >
            Wyczyść filtry
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {filteredOffers.map((offer) => (
            <OfferCard key={offer.id} offer={offer} />
          ))}
        </div>
      )}
    </>
  );
}