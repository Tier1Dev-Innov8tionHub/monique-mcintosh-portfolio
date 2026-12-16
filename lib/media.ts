export type VideoConfig = {
  /** Public URL of the compressed workshop clip (mp4/webm). Empty until a hosted file is available. */
  src: string;
  poster: string;
  posterWidth: number;
  posterHeight: number;
  title: string;
  caption: string;
  duration?: string;
};

export const workshopVideo: VideoConfig = {
  src: process.env.NEXT_PUBLIC_WORKSHOP_VIDEO_URL ?? "",
  poster: "/media/workshop-poster.jpg",
  posterWidth: 720,
  posterHeight: 1280,
  title: "In the room: a digital marketing workshop",
  caption:
    "A classroom session on social media, personal branding, and finding a niche, co-taught with two colleagues.",
};
