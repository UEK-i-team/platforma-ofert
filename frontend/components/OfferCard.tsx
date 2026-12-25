import type { Offer } from "@/types/offer";

export default function OfferCard({ offer }: { offer: Offer }) {
  return (
    <article className="rounded-lg border p-4">
      <h2 className="font-semibold">{offer.title}</h2>
      <p>{offer.company}</p>
      <p>{offer.location}</p>
    </article>
  );
}
