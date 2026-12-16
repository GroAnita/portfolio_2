import Hero from "@/components/Hero";
import SelectedWork from "@/components/SelectedWork";

export default function Home() {
  return (
    <div className="relative">
      <main>
        <Hero />
        <SelectedWork />
      </main>
    </div>
  );
}
