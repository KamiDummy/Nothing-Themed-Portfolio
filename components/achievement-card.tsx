import Image from "next/image";

interface AchievementProps {
  imageUrl: string;
  alt: string;
  title: string;
  liveUrl: string;
}

export default function AchievementCard({ imageUrl, alt, title, liveUrl }: AchievementProps) {
  return (
    <a
      href={liveUrl}
      className="bg-card hover:border-foreground border-card  border  block hover:scale-101 overflow-hidden rounded-xl shadow-lg transition-all duration-300 hover:shadow-xl focus:outline-none  p-5"
    >
      <div className="overflow-hidden ">
        <Image src={imageUrl} alt={alt} height={550} width={300} className="aspect-video w-full " />
      </div>

      <h3 className="font-heading font-extrabold text-3xl mt-5">{title}</h3>
    </a>
  );
}
