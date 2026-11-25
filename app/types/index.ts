export type Project = {
  title: string;
  alt: string;
  description: string;
  tags: string[];
  github?: string;
  liveUrl: string;
  image_url: string;
};

export type Achievement = {
  issuer: string;
  year: string;
  title: string;
  liveUrl: string;
};
