import ProfessionalCard from "@/components/projects/professional-card";
import type { ProfessionalProject } from "@/types";

export default function ProfessionalList() {
  const projects: ProfessionalProject[] = [
    {
      title: "Open Pathways Foundation",
      year: "2026",
      description: "a website for a nonprofit that offers training and support to get hired",
      details: [
        {
          label: "content",
          text: "wrote the content that presents the foundation and its programs",
        },
        { label: "design", text: "designed the whole site myself" },
        { label: "status", text: "live, and still in active development" },
      ],
      tags: ["next.js", "tailwind"],
      liveUrl: "https://www.openpathways.ca",
    },
    {
      title: "AI Content Studio",
      year: "2026",
      description:
        "a full-stack app that turns an idea or an exact script into a finished ai video",
      details: [
        {
          label: "script",
          text: "an exact script is voiced first, then images are staged on the voiceover timestamps and animated",
        },
        {
          label: "idea",
          text: "an llm writes the script, and the characters you provide or generate carry through the whole video",
        },
        {
          label: "audio",
          text: "comes from the video model itself or an elevenlabs voice",
        },
        {
          label: "editing",
          text: "ffmpeg puts the scenes together and adds subtitles to the video",
        },
        {
          label: "remake",
          text: "popular videos are scraped with apify and can be remade through the same flow",
        },
        {
          label: "single",
          text: "one-off images and clips can be created on their own",
        },
        {
          label: "agents",
          text: "has its own mcp server, and the same workflow is also packaged as a claude skill",
        },
      ],
      tags: [
        "next.js",
        "express",
        "postgres",
        "ffmpeg",
        "mcp",
        "elevenlabs",
        "higgsfield",
        "kie.ai",
        "apify",
      ],
    },
    {
      title: "Car Rental Inventory",
      year: "2026",
      description: "an inventory system that helps a car rental company manage its cars",
      details: [
        {
          label: "cars",
          text: "keeps the whole fleet in one place",
        },
        {
          label: "schedule",
          text: "shows which cars are available and when",
        },
        {
          label: "ai",
          text: "connected to an ai support assistant that answers from live availability",
        },
      ],
      tags: ["next.js", "express", "postgres"],
    },
    {
      title: "Car Rental AI Support",
      year: "2026",
      description:
        "an ai assistant that uses rag to answer customer questions for a car rental company",
      details: [
        {
          label: "rag",
          text: "finds the relevant company information first, so the answers are based on it",
        },
        {
          label: "ai",
          text: "a chatgpt model understands the question and writes the reply",
        },
        {
          label: "data",
          text: "looks things up in postgres, so it knows which cars are available at what time",
        },
        {
          label: "channels",
          text: "works across messaging apps",
        },
      ],
      tags: ["rag", "openai", "postgres"],
    },
    {
      title: "Video Remake API",
      year: "2026",
      description: "an api that turns one video into as many unique versions as you need",
      details: [
        { label: "options", text: "choose how many versions to make and whether to use ai" },
        {
          label: "no ai",
          text: "changes small things like subtitles, sound and saturation, so every version is unique",
        },
        {
          label: "with ai",
          text: "remakes the video with ai, then varies that one or regenerates each version",
        },
        {
          label: "delivery",
          text: "runs as a background job and sends the videos to your webhook when it is done",
        },
      ],
      tags: ["express", "ffmpeg", "whisper", "elevenlabs", "higgsfield"],
    },
    {
      title: "Indoor Golf Controls",
      year: "2026",
      description: "a visual control panel for the screens at an indoor golf venue",
      details: [
        {
          label: "map",
          text: "shows where each screen is, so there is no need to remember outlets by name",
        },
        { label: "control", text: "turns screens on or off one at a time or all together" },
        { label: "hardware", text: "each screen is powered through a tp-link smart outlet" },
      ],
      tags: ["next.js", "express", "tp-link"],
    },
    {
      title: "Lead Finder",
      year: "2026",
      description: "a lead generation tool that finds local businesses and helps you contact them",
      details: [
        { label: "search", text: "finds businesses in a chosen area with the google maps api" },
        {
          label: "collect",
          text: "visits each website, looks for a public email and stores it in postgres",
        },
        { label: "contact", text: "emails the leads from a simple react interface" },
      ],
      tags: ["python", "react", "postgres", "google maps"],
    },
    {
      title: "Voice Translator",
      year: "2026",
      description: "a telegram bot that translates voice messages into another language",
      details: [
        { label: "listen", text: "takes a voice message sent in telegram" },
        { label: "translate", text: "turns it into the chosen language with chatgpt" },
        { label: "reply", text: "sends back a new voice message made with elevenlabs" },
      ],
      tags: ["python", "telegram", "openai", "elevenlabs"],
    },
    {
      title: "Frozen Food Factory",
      year: "2025",
      description: "a rework of an existing website for a canadian frozen food store",
      details: [
        {
          label: "rebuild",
          text: "fixed and rebuilt the store's site on the creatium website builder",
        },
        { label: "catalogue", text: "displays products and prices loaded from a csv file" },
        { label: "orders", text: "added a cart and order placement" },
      ],
      tags: ["creatium", "csv"],
      liveUrl: "https://frozenfoodfactory.com",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {projects.map(({ title, year, description, details, tags, liveUrl }) => (
        <ProfessionalCard
          title={title}
          year={year}
          description={description}
          details={details}
          tags={tags}
          key={title}
          liveUrl={liveUrl}
        />
      ))}
    </div>
  );
}
