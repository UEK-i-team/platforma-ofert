import type { Offer } from "@/types/offer";

const workModeLabels = {
  remote: "Zdalnie",
  hybrid: "Hybrydowo",
  onsite: "Stacjonarnie",
};

const scheduleLabels = {
  "part-time": "Niepełny etat",
  "full-time": "Pełny etat",
  flexible: "Elastyczny czas pracy",
};

export default function OfferCard({ offer }: { offer: Offer }) {
  return (
    <article className="rounded-lg border p-4">
      <h2 className="font-semibold">{offer.title}</h2>
      <p>{offer.company}</p>
      <p>{offer.location}</p>
      <p>{workModeLabels[offer.workMode]}</p>
      <p>{scheduleLabels[offer.schedule]}</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {offer.tags.map((tag) => (
          <li key={tag} className="rounded-full border px-2 py-1 text-xs">
            {tag}
          </li>
        ))}
      </ul>
    </article>
  );
}
