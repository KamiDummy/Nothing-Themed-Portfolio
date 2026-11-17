export type Project = {
  title: string;
  description: string;
  tags: string[];
  github?: string; // the ? makes it optional
  liveUrl?: string;
  image_url: string;
};
