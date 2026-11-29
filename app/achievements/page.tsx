import AchievementsList from "./components/achievements-list";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Achievements",
  description:
    "Education, certifications and hackathons by Artur Kamus, a software developer in Toronto.",
};
export default function Achievements() {
  return (
    <main className="flex-1 px-0 py-8 md:px-5">
      <div className="space-y-8">
        <h1 className="font-heading font-extrabold text-4xl sm:text-6xl">Achievements</h1>
        <AchievementsList />
      </div>
    </main>
  );
}
