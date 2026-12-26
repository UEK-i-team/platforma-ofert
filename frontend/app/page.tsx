import { Suspense } from "react";
import OfferList from "@/components/OfferList";
import { getOffers } from "@/data/offers";

export default async function Home() {
  const offers = await getOffers();

  return (
    <>
      <h1 className="text-2xl font-bold">Oferty</h1>

      {offers.length === 0 ? (
        <p className="mt-6">Brak ofert. Zajrzyj tu później.</p>
      ) : (
        <Suspense fallback={<p className="mt-6">Ładowanie ofert...</p>}>
          <OfferList offers={offers} />
        </Suspense>
      )}
    </>
  );
}