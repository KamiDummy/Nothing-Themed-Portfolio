export type OpenSourceProject = {
  title: string;
  alt: string;
  description: string;
  tags: string[];
  github?: string;
  liveUrl: string;
  image_url: string;
};

export type ProfessionalProject = {
  title: string;
  year: string;
  description: string;
  details: { label: string; text: string }[];
  tags: string[];
  liveUrl?: string;
};

export type Achievement = {
  issuer: string;
  year: string;
  title: string;
  liveUrl: string;
};
