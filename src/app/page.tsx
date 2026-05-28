import Sidebar from "@/components/sidebar";
import HeroCard from "@/components/HeroCard";
import ActivityCard from "@/components/activityCard";
import CourseCard from "@/components/courseCard";
import BentoGrid from "@/components/BentoGrid";

import { supabase } from "@/lib/supabase";
import { Course } from "@/types/course";

export default async function Home() {

  const { data: courses, error } = await supabase
    .from("courses")
    .select("*");

  if (error) {
    throw new Error(error.message);
  }

  return (
    <main className="relative flex min-h-screen overflow-hidden bg-black text-white max-md:flex-col">

      <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-violet-500/20 blur-[120px]" />

      <Sidebar />

      <section className="flex-1 p-6 pb-28 md:pb-6 overflow-y-auto">

        <BentoGrid>

          <HeroCard />

          <ActivityCard />

          {courses?.map((course: Course) => (
            <CourseCard
              key={course.id}
              title={course.title}
              progress={course.progress}
              icon_name={course.icon_name}
            />
          ))}

        </BentoGrid>

      </section>
    </main>
  );
}