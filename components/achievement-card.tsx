import Image from "next/image";

interface AchievementProps {
  imageUrl: string;
  alt: string;
  name: string;
  liveUrl: string;
}

export default function AchievementCard({ imageUrl, alt, name, liveUrl }: AchievementProps) {
  return (
    <a
      href={liveUrl}
      className="border-foreground border-dotted border-2  group block overflow-hidden rounded-xl shadow-lg transition-all duration-300 hover:shadow-xl focus:outline-none  p-5"
    >
      <div className="overflow-hidden ">
        <Image
          src={imageUrl}
          alt={alt}
          height={550}
          width={300}
          className="aspect-video w-full border-dotted border border-foreground"
        />
      </div>

      <h3 className=" font-heading font-extrabold text-3xl my-3">{name}</h3>
    </a>
  );
}
