import AchievementCard from "@/components/achievement-card";
import type { Achievement } from "../types";

export default function Achievements() {
  const achievements: Achievement[] = [
    {
      imageUrl: "/projects/snoopify.webp",
      alt: "snoopify preview",
      name: "FCC",
      liveUrl: "https://google.com",
    },
    {
      imageUrl: "/projects/snoopify.webp",
      alt: "snoopify preview",
      name: "Diploma",
      liveUrl: "https://google.com",
    },
  ];
  return (
    <div className="space-y-8">
      <h1 className="font-heading font-extrabold text-6xl">Achievements</h1>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {achievements.map(({ imageUrl, alt, name, liveUrl }) => (
          <AchievementCard name={name} alt={alt} imageUrl={imageUrl} key={name} liveUrl={liveUrl} />
        ))}
      </div>
    </div>
  );
}
