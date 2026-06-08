import HomeHashScroll from "@/components/home/home-hash-scroll";
import HeroSection from "@/components/sections/hero/hero";
import FoundingCommittee from "@/components/sections/committee/founding-committee";
import NewsEvents from "@/components/sections/news-events/news-events";
import Facilities from "@/components/sections/facilities/facilities";
import OurMembers from "@/components/sections/members/our-members";
import Gallery from "@/components/sections/gallery/gallery";
import Location from "@/components/sections/location/location";

export default function Home() {
  return (
    <main className="min-w-0 overflow-x-clip bg-white">
      <HomeHashScroll />
      <HeroSection />
      <FoundingCommittee />
      <NewsEvents />
      <Facilities />
      <OurMembers />
      <Gallery />
      <Location />
    </main>
  );
}
