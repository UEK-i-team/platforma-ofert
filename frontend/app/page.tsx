import OfferCard from "@/components/OfferCard";
import { offers } from "@/data/offers";

export default function Home() {
  return (
    <>
      <h1 className="text-2xl font-bold">Oferty</h1>
      {offers.length === 0 ? (
        <p className="mt-6">Brak ofert. Zajrzyj tu później.</p>
      ) : (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {offers.map((offer) => (
            <OfferCard key={offer.id} offer={offer} />
          ))}
        </div>
      )}
    </>
  );
}
