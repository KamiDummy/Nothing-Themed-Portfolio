interface AchievementProps {
  year: string;
  title: string;
  issuer: string;
  liveUrl: string;
}

export default function AchievementCard({ year, title, issuer, liveUrl }: AchievementProps) {
  return (
    <a
      href={liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="bg-card hover:border-foreground flex flex-col justify-between gap-4 border-card  border hover:scale-101 overflow-hidden rounded-xl shadow-lg transition-all duration-300 hover:shadow-xl p-5"
    >
      <h3 className="text-2xl sm:text-3xl  font-heading font-extrabold">{title}</h3>
      <div className="flex justify-between">
        <p>{issuer}</p>
        <p className="font-mono">{year}</p>
      </div>
    </a>
  );
}
