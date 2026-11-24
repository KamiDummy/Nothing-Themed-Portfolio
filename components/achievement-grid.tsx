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
          imageUrl="/projects/snoopify.webp"
          alt="snoopify preview"
          title="Diploma"
          liveUrl="https://google.com"
        />
        <AchievementCard
          imageUrl="/projects/snoopify.webp"
          alt="snoopify preview"
          title="FCC"
          liveUrl="https://google.com"
        />
      </div>
    </section>
  );
}
