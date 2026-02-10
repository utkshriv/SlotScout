import { Hero } from "./components/Hero";
import { EmailCapture } from "./components/EmailCapture";
import { HeatmapTeaser } from "./components/HeatmapTeaser";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-scout-green/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-trust-blue/5 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 z-10 flex flex-col items-center gap-12">
        <Hero />
        <EmailCapture />
        <HeatmapTeaser />
      </div>

      <footer className="absolute bottom-4 text-center text-xs text-gray-700 w-full">
        &copy; {new Date().getFullYear()} SlotScout. All rights reserved.
      </footer>
    </main>
  );
}
