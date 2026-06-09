import Link from "next/link";
import Image from "next/image";
import { FiArrowRight } from "react-icons/fi";
import { FACILITIES } from "@/data/facilities";

export const metadata = {
  title: "Facilities | CKCL Entertainment Club",
  description: "Explore all facilities at Chittagong Khulshi Club Ltd.",
};

export default function FacilitiesPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-10 md:py-14">
      <div className="maaleen-container">
        <Link
          href="/"
          className="mb-6 inline-block text-sm font-semibold text-primary hover:underline"
        >
          ← Back to Home
        </Link>

        <div className="mb-10 flex flex-col gap-3 border-b border-black/8 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
              Amenities
            </p>
            <h1 className="mt-2 text-3xl font-bold text-black md:text-4xl">
              All Facilities
            </h1>
          </div>
          <p className="max-w-md text-sm text-black/55">
            Dining, leisure, events, and member amenities at CKCL.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {FACILITIES.map((item) => (
            <article
              key={item.id}
              className="overflow-hidden rounded-2xl border border-black/8 bg-white shadow-sm"
            >
              <div className="relative aspect-[16/10] bg-gray-100">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <div className="p-5 sm:p-6">
                <h2 className="text-xl font-bold text-black">{item.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-black/60">
                  {item.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                  Learn more
                  <FiArrowRight />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
