import Link from "next/link";
import AchievementCard from "./achievement-card";

export default function AchievementGrid() {
  return (
    <section>
      <div className="flex justify-between mb-2">
        <h2 className="text-3xl font-extrabold font-heading">My achievements</h2>
        <Link
          href="/achievements"
          className="underline text-xl flex items-center  font-mono hover:text-primary"
        >
          View more
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <AchievementCard
          imageUrl="/achievements/diploma.webp"
          alt="diploma preview"
          title="Diploma in Computer Programming And Analysis"
          liveUrl="/achievements/diploma.webp"
        />
        <AchievementCard
          imageUrl="/achievements/amd-hackathon.webp"
          alt="amd hackathon preview"
          title="AMD AI HACKATHON"
          liveUrl="https://lablab.build/u/@KamiDummy/ai-hackathons/amd-developer-hackathon-act-iii/certificate"
        />
      </div>
    </section>
  );
}
