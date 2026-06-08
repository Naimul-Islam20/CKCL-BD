import Image from "next/image";
import Link from "next/link";

export default function ClubLogo({
  className = "",
  onClick,
}) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className="inline-flex shrink-0 items-center self-center"
    >
      <Image
        src="/ckcl-logo.png"
        alt="Chittagong Khulshi Club Ltd."
        width={280}
        height={72}
        className={`w-auto object-contain object-left transition-[height] duration-300 ease-in-out ${className}`}
        priority
      />
    </Link>
  );
}
