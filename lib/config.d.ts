export interface PhotoCard {
  src: string;
  caption: string;
  alt: string;
}

export interface BalloonWish {
  color: string;
  highlight: string;
  label: string;
  wish: string;
}

export interface CousinConfig {
  slug: string;
  name: string;
  welcomeTitle: string;
  sparkleLine1: string;
  sparkleLine2: string;
  message: string;
  signOff: string;
  from: string;
  finaleLine: string;
  photos: PhotoCard[];
  balloonWishes: BalloonWish[];
}

export const SITE_CONFIG: {
  year: string;
  festivalLabel: string;
  sender: string;
  audio: {
    src: string;
    volume: number;
    loop: boolean;
  };
  palette: {
    marigold: string;
    marigoldLight: string;
    deepPink: string;
    rosePink: string;
    gold: string;
    goldBright: string;
    midnight: string;
    midnightSoft: string;
    cream: string;
  };
};

export const COUSINS: Record<string, CousinConfig>;

export function getCousinSlugs(): string[];
export function getCousinBySlug(slug: string): CousinConfig | null;
