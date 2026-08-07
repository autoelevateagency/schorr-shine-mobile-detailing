export type ShowcaseMedia =
  | { type: "image"; src: string; alt: string }
  | { type: "video"; src: string; poster?: string; alt: string };

export type ShowcasePanel = {
  id: string;
  media: ShowcaseMedia;
};

export const heroBackground = {
  src: "/assets/vid-03.mp4",
  poster: "/assets/img-11.jpg",
} as const;

export const ctaBackground = {
  src: "/assets/vid-01.mp4",
  poster: "/assets/img-07.jpg",
} as const;

export const showcasePanels: ShowcasePanel[] = [
  {
    id: "before",
    media: {
      type: "image",
      src: "/assets/img-01.jpg",
      alt: "Vehicle before detailing",
    },
  },
  {
    id: "after",
    media: {
      type: "video",
      src: "/assets/vid-01.mp4",
      poster: "/assets/img-02.jpg",
      alt: "Vehicle after detailing",
    },
  },
  {
    id: "interior",
    media: {
      type: "image",
      src: "/assets/img-03.jpg",
      alt: "Restored interior detailing",
    },
  },
  {
    id: "foam",
    media: {
      type: "video",
      src: "/assets/vid-02.mp4",
      poster: "/assets/img-04.jpg",
      alt: "Foam wash process",
    },
  },
  {
    id: "paint",
    media: {
      type: "image",
      src: "/assets/img-05.jpg",
      alt: "Paint reflection after polish",
    },
  },
  {
    id: "luxury",
    media: {
      type: "video",
      src: "/assets/vid-03.mp4",
      poster: "/assets/img-06.jpg",
      alt: "Luxury finish result",
    },
  },
];
