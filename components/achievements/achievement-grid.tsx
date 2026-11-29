import Link from "next/link";
import AchievementCard from "@/components/achievements/achievement-card";

export default function AchievementGrid() {
  return (
    <section>
      <div className="flex justify-between mb-2">
        <h2 className="text-3xl sm:text-4xl font-extrabold font-heading">Achievements</h2>
        <Link
          href="/achievements"
          className="underline text-xl sm:text-2xl flex items-center  font-mono hover:text-primary"
        >
          view more
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <AchievementCard
          title="Diploma in Computer Programming And Analysis"
          liveUrl="/achievements/diploma.webp"
          issuer="George Brown Polytechnic"
          year="2026"
        />
        <AchievementCard
          title="AMD AI Hackathon"
          liveUrl="https://lablab.build/u/@KamiDummy/ai-hackathons/amd-developer-hackathon-act-iii/certificate"
          year="2026"
          issuer="LabLab"
        />
      </div>
    </section>
  );
}
