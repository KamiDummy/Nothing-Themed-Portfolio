import AchievementCard from "@/components/achievement-card";
import type { Achievement } from "../types";
import PixelSeparator from "@/components/pixel-separator";

export default function Achievements() {
  const education: Achievement[] = [
    {
      title: "Ontario Advanced Diploma in Computer Programming and Analysis",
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
  const certifications: Achievement[] = [
    {
      title: "AMD AI Hackathon",
      liveUrl:
        "https://lablab.build/u/@KamiDummy/ai-hackathons/amd-developer-hackathon-act-iii/certificate",
      year: "2026",
      issuer: "LabLab",
    },
    {
      title: "Responsive Web Design",
      liveUrl: "https://www.freecodecamp.org/certification/kamidummy/responsive-web-design-v9",
      issuer: "freeCodeCamp",
      year: "2026",
    },
    {
      title: "JavaScript",
      liveUrl: "https://www.freecodecamp.org/certification/kamidummy/javascript-v9",
      issuer: "freeCodeCamp",
      year: "2026",
    },
    {
      title: "Front-End Development Libraries",
      liveUrl:
        "https://www.freecodecamp.org/certification/kamidummy/front-end-development-libraries-v9",
      issuer: "freeCodeCamp",
      year: "2026",
    },
    {
      title: "Python",
      liveUrl: "https://www.freecodecamp.org/certification/kamidummy/python-v9",
      issuer: "freeCodeCamp",
      year: "2026",
    },
    {
      title: "Back-End Development and APIs",
      liveUrl:
        "https://www.freecodecamp.org/certification/kamidummy/back-end-development-and-apis-v9",
      issuer: "freeCodeCamp",
      year: "2026",
    },
    {
      title: "Relational Database",
      liveUrl: "https://www.freecodecamp.org/certification/kamidummy/relational-databases-v9",
      issuer: "freeCodeCamp",
      year: "2026",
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
        <h1 className="font-heading font-extrabold text-4xl sm:text-6xl">Achievements</h1>
        <div className="flex flex-col gap-12">
          <div>
            <div className="flex items-center  mb-2">
              <h2 className="font-heading font-extrabold text-3xl">Education</h2>
              <PixelSeparator className="flex-1 w-auto" />
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {renderAchievements(education)}
            </div>
          </div>
          <div>
            <div className="flex items-center  mb-2">
              <h2 className="font-heading font-extrabold text-3xl">Certifications</h2>
              <PixelSeparator className="flex-1 w-auto" />
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {renderAchievements(certifications)}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
