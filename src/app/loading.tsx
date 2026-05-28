import Sidebar from "@/components/sidebar";
import HeroCard from "@/components/HeroCard";
import ActivityCard from "@/components/activityCard";
import BentoGrid from "@/components/BentoGrid";

export default function Loading() {
  return (
    <main className="relative flex min-h-screen overflow-hidden bg-black text-white max-md:flex-col">
      <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-violet-500/20 blur-[120px]" />
      <Sidebar />
      <section className="flex-1 p-6 pb-28 md:pb-6 overflow-y-auto">
        <BentoGrid>
          <HeroCard />
          <ActivityCard />
          {/* Skeleton Loaders for Course Cards */}
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl animate-pulse"
            >
              <div className="mb-6 flex items-center justify-between">
                <div className="h-10 w-10 rounded-2xl bg-white/10" />
                <div className="h-4 w-12 rounded bg-white/10" />
              </div>
              <div className="h-6 w-3/4 rounded bg-white/10 mb-6" />
              <div className="mt-6">
                <div className="h-2 rounded-full bg-white/10 w-full" />
                <div className="mt-3 flex items-center justify-between">
                  <div className="h-4 w-16 rounded bg-white/10" />
                  <div className="h-4 w-8 rounded bg-white/10" />
                </div>
              </div>
            </div>
          ))}
        </BentoGrid>
      </section>
    </main>
  );
}
