/**
 * ──────────────────────────────────────────────────────────────────────────────
 *  Easy Customization Config — Happy New Year 2027
 * ──────────────────────────────────────────────────────────────────────────────
 *
 *  WHERE TO ADD PHOTOS:
 *    1. Replace or add image files inside:
 *         public/photos/chandana/
 *         public/photos/chaitra/
 *       (Recommended: JPG or PNG, 3:4 portrait or 1:1 square, under 1 MB each)
 *    2. Update the `photos` arrays below with the matching filenames and captions.
 *
 *  WHERE TO ADD MUSIC:
 *    1. Place a soft festive MP3 file at:
 *         public/music/festive.mp3
 *    2. Keep `audio.src` set to "/music/festive.mp3" below.
 *       (If no MP3 file is found, a soft built-in festive chime melody plays automatically!)
 *
 *  Remember to run `npm run build` after any changes, then drag the `out/` folder
 *  onto Netlify Drop to publish.
 */

export const SITE_CONFIG = {
  year: "2027",
  festivalLabel: "New Year Festival Welcome",
  sender: "Abhishek",
  audio: {
    // Drop your own MP3 at public/music/festive.mp3 and change src to "/music/festive.mp3"
    src: "",
    volume: 0.42,
    loop: true,
  },
  palette: {
    marigold: "#F58A07",
    marigoldLight: "#FFB347",
    deepPink: "#D81B60",
    rosePink: "#F06292",
    gold: "#F6C453",
    goldBright: "#FFE49E",
    midnight: "#09102B",
    midnightSoft: "#141D46",
    cream: "#FFF6E5",
  },
};

export const COUSINS = {
  chandana: {
    slug: "chandana",
    name: "My dear Friend",
    welcomeTitle: "Welcome, My dear Friend!",
    sparkleLine1: "Happy New Year,",
    sparkleLine2: "My dear Friend!",
    message:
      "My dear Friend, may 2027 bring you big smiles, good health, sweet surprises and every dream you're working for. Thank you for being such a wonderful friend and my built-in family. Keep shining!",
    signOff: "Sending you warmth, laughter & festive sparkles",
    from: "Abhishek",
    finaleLine: "May every month of 2027 feel bright, cozy and full of joy.",
    photos: [
      {
        src: "/photos/chandana/diyas-courtyard.jpg",
        caption: "Warm lights & cozy evenings",
        alt: "Brass diyas and marigold garlands glowing at twilight",
      },
      {
        src: "/photos/chandana/sparklers-night.jpg",
        caption: "Sparkles & loud laughter",
        alt: "Glowing golden sparklers held together at night",
      },
      {
        src: "/photos/chandana/rangoli-petals.jpg",
        caption: "Colorful festival mornings",
        alt: "Vibrant marigold and pink rose petal rangoli with diyas",
      },
      {
        src: "/photos/chandana/sweets-lights.jpg",
        caption: "Sweet treats & memories",
        alt: "Brass platter of festive sweets with fairy lights and rose petals",
      },
    ],
    balloonWishes: [
      {
        color: "#F58A07",
        highlight: "#FFD08A",
        label: "Joy",
        wish: "Non-stop giggles & happy chaos!",
      },
      {
        color: "#D81B60",
        highlight: "#FF8CB4",
        label: "Magic",
        wish: "Random sweet surprises all year!",
      },
      {
        color: "#E8B02B",
        highlight: "#FFF0B3",
        label: "Glow",
        wish: "Big dreams turning into real wins!",
      },
      {
        color: "#EC407A",
        highlight: "#FFA6C9",
        label: "Health",
        wish: "Sunny mornings & great energy!",
      },
      {
        color: "#FB8C00",
        highlight: "#FFE0A3",
        label: "Travel",
        wish: "Fun trips & favorite playlists!",
      },
      {
        color: "#F6C453",
        highlight: "#FFF6D1",
        label: "Love",
        wish: "Forever your built-in friend!",
      },
    ],
  },
  chaitra: {
    slug: "chaitra",
    name: "My dear Friend",
    welcomeTitle: "Welcome, My dear Friend!",
    sparkleLine1: "Happy New Year,",
    sparkleLine2: "My dear Friend!",
    message:
      "My dear Friend, may 2027 bring you big smiles, good health, sweet surprises and every dream you're working for. Thank you for being such a wonderful friend and my built-in family. Keep shining!",
    signOff: "Sending you warmth, laughter & festive sparkles",
    from: "Abhishek",
    finaleLine: "May every month of 2027 feel bright, cozy and full of joy.",
    photos: [
      {
        src: "/photos/chaitra/rangoli-petals.jpg",
        caption: "Bright petals & fresh starts",
        alt: "Vibrant marigold and pink rose petal rangoli with diyas",
      },
      {
        src: "/photos/chaitra/sweets-lights.jpg",
        caption: "Extra laddoos just for you",
        alt: "Brass platter of festive sweets with fairy lights and rose petals",
      },
      {
        src: "/photos/chaitra/diyas-courtyard.jpg",
        caption: "Golden glow & happy hearts",
        alt: "Brass diyas and marigold garlands glowing at twilight",
      },
      {
        src: "/photos/chaitra/sparklers-night.jpg",
        caption: "Shining brighter every year",
        alt: "Glowing golden sparklers held together at night",
      },
    ],
    balloonWishes: [
      {
        color: "#D81B60",
        highlight: "#FF8CB4",
        label: "Smiles",
        wish: "Endless reasons to laugh out loud!",
      },
      {
        color: "#F58A07",
        highlight: "#FFD08A",
        label: "Luck",
        wish: "Green lights & lucky breaks in 2027!",
      },
      {
        color: "#F6C453",
        highlight: "#FFF6D1",
        label: "Shine",
        wish: "Zero stress & maximum sparkle!",
      },
      {
        color: "#FB8C00",
        highlight: "#FFE0A3",
        label: "Treats",
        wish: "Unlimited snacks & happy dinners!",
      },
      {
        color: "#EC407A",
        highlight: "#FFA6C9",
        label: "Dreams",
        wish: "Every wish you work for comes true!",
      },
      {
        color: "#E8B02B",
        highlight: "#FFF0B3",
        label: "Cheers",
        wish: "Always cheering for you, friend!",
      },
    ],
  },
};

export function getCousinSlugs() {
  return Object.keys(COUSINS);
}

export function getCousinBySlug(slug) {
  return COUSINS[slug] ?? null;
}
