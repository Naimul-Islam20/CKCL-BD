import Link from "next/link";
import { HiOutlineBell, HiOutlineClipboardDocumentList } from "react-icons/hi2";
import { NOTICES } from "@/data/newsEvents";

export const metadata = {
  title: "Notices | CKCL Entertainment Club",
  description: "All entertainment club notices and announcements",
};

export default function NoticesPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-10 md:py-14">
      <div className="maaleen-container max-w-3xl">
        <Link
          href="/"
          className="mb-6 inline-block text-sm font-semibold text-primary hover:underline"
        >
          ← Back to Home
        </Link>

        <div className="mb-8 flex items-center justify-between gap-4 border-b border-gray-200 pb-6">
          <h1 className="text-2xl font-bold uppercase text-secondary md:text-3xl">
            Notice
          </h1>
          <HiOutlineClipboardDocumentList
            className="shrink-0 text-3xl text-primary md:text-4xl"
            aria-hidden
          />
        </div>

        <ul className="divide-y divide-gray-200 overflow-hidden rounded-lg border border-gray-200 bg-white">
          {NOTICES.map((notice) => (
            <li key={notice.id}>
              <Link
                href={notice.href}
                className="flex gap-4 px-5 py-4 transition-colors hover:bg-gray-50 sm:px-6 sm:py-5"
              >
                <HiOutlineBell
                  className="mt-0.5 shrink-0 text-xl text-primary"
                  aria-hidden
                />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-gray-500">
                    {notice.date}
                  </p>
                  <p className="mt-1 text-base font-bold leading-snug text-secondary">
                    {notice.title}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
