import type { Offer } from "@/types/offer";

export type OfferFilters = Partial<
  Pick<Offer, "workMode" | "schedule" | "experienceLevel">
> & {
  major?: string;
};

export function filterOffers(
  offers: Offer[],
  filters: OfferFilters
): Offer[] {
  const { major, workMode, schedule, experienceLevel } = filters;

  return offers.filter((offer) => {
    if (major && !offer.tags.includes(major)) return false;

    if (workMode && offer.workMode !== workMode) return false;

    if (workMode === "hybrid" && offer.location !== "Kraków")
      return false;

    if (schedule && offer.schedule !== schedule) return false;

    if (experienceLevel && offer.experienceLevel !== experienceLevel)
      return false;

    return true;
  });
}