import AchievementCard from "@/components/achievement-card";
import type { Achievement } from "../types";

export default function Achievements() {
  const education: Achievement[] = [
    {
      title: "Ontario advanced diploma in Computer Programming and Analysis",
      liveUrl: "/achievements/diploma.webp",
      issuer: "George Brown Polytechnic",
      year: "2026",
    },
    {
      title: "Dean Honour Letters",
      liveUrl: "/achievements/dean_letters.pdf",
      issuer: "George Brown Polytechnic",
      year: "2024-2026",
    },
  ];
  function renderAchievements(achievements: Achievement[]) {
    return achievements.map(({ title, liveUrl, issuer, year }) => (
      <AchievementCard key={title} title={title} liveUrl={liveUrl} issuer={issuer} year={year} />
    ));
  }

  return (
    <main className="flex-1 px-0 py-8 md:px-5">
      <div className="space-y-8">
        <h1 className="font-heading font-extrabold text-6xl">Achievements</h1>
        <div>
          <p className="font-heading font-extrabold text-3xl">Education</p>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {renderAchievements(education)}
          </div>
        </div>
      </div>
    </main>
  );
}
