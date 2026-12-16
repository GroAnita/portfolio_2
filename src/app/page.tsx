import Hero from "@/components/Hero";
import SelectedWork from "@/components/SelectedWork";
import SiteHeader from "@/components/SiteHeader";

export default function Home() {
  return (
    <div className="relative">
      <SiteHeader />
      <main>
        <Hero />
        <SelectedWork />
      </main>
    </div>
  );
}
