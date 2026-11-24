import AchievementCard from "@/components/achievement-card";
import type { Achievement } from "../types";

export default function Achievements() {
  const achievements: Achievement[] = [
    {
      imageUrl: "/achievements/diploma.webp",
      alt: "Diploma preview",
      title: "Computer Programming diploma",
      liveUrl: "/achievements/diploma.webp",
    },
    {
      imageUrl: "/projects/snoopify.webp",
      alt: "snoopify preview",
      title: "Diploma",
      liveUrl: "https://google.com",
    },
  ];
  return (
    <div className="space-y-8">
      <h1 className="font-heading font-extrabold text-6xl">Achievements</h1>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {achievements.map(({ imageUrl, alt, title, liveUrl }) => (
          <AchievementCard
            title={title}
            alt={alt}
            imageUrl={imageUrl}
            key={title}
            liveUrl={liveUrl}
          />
        ))}
      </div>
    </div>
  );
}
