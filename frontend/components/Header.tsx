import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b">
      <div className="mx-auto w-full max-w-5xl px-4 py-4 md:px-8">
        <Link href="/" className="text-xl font-bold">
          Platforma Ofert
        </Link>
      </div>
    </header>
  );
}
