export type Track = {
  number: string;
  title: string;
  titleEmphasis: string;
  genre: string;
  description: string;
  isUpcoming: boolean;
  listenLabel?: string;
  links: {
    spotify?: string;
    appleMusic?: string;
    youtube?: string;
  };
};

export const tracks: Track[] = [
  {
    number: "01",
    title: "Goddess Of My Heart",
    titleEmphasis: "Heart",
    genre: "Soul · Devotional",
    description: "a confession in melody",
    isUpcoming: false,
    links: {
      spotify: "https://open.spotify.com/artist/0SJVRRmI4GLbi2BDFrTLfi",
    },
  },
  {
    number: "02",
    title: "Victorious Love",
    titleEmphasis: "Victorious",
    genre: "Romantic Ballad",
    description: "love that conquers",
    isUpcoming: false,
    links: {
      spotify: "https://open.spotify.com/artist/0SJVRRmI4GLbi2BDFrTLfi",
    },
  },
  {
    number: "03",
    title: "Perfectly Imperfect",
    titleEmphasis: "Imperfect",
    genre: "Soul · Ballad",
    description: "the courage to love imperfectly",
    isUpcoming: false,
    links: {
      spotify: "https://open.spotify.com/artist/0SJVRRmI4GLbi2BDFrTLfi",
    },
  },
  {
    number: "04",
    title: "Toujours Avec Toi",
    titleEmphasis: "Toi",
    genre: "Romantic Ballad · Français",
    description: "une promesse intemporelle",
    isUpcoming: false,
    listenLabel: "Écouter",
    links: {
      spotify: "https://open.spotify.com/artist/0SJVRRmI4GLbi2BDFrTLfi",
    },
  },
  {
    number: "05",
    title: "Always With You",
    titleEmphasis: "You",
    genre: "Romantic Ballad · English",
    description: "a timeless promise",
    isUpcoming: false,
    links: {
      spotify: "https://open.spotify.com/artist/0SJVRRmI4GLbi2BDFrTLfi",
    },
  },
  {
    number: "06",
    title: "Through Your Eyes",
    titleEmphasis: "Eyes",
    genre: "Soul · Intimate",
    description: "seeing love as it sees you",
    isUpcoming: false,
    links: {
      spotify: "https://open.spotify.com/artist/0SJVRRmI4GLbi2BDFrTLfi",
    },
  },
  {
    number: "07",
    title: "Under Your Spell",
    titleEmphasis: "Spell",
    genre: "Soul · Romantic",
    description: "surrender, suspended in melody",
    isUpcoming: false,
    links: {
      spotify: "https://open.spotify.com/artist/0SJVRRmI4GLbi2BDFrTLfi",
    },
  },
  {
    number: "08",
    title: "Come What May",
    titleEmphasis: "May",
    genre: "Romantic Ballad",
    description: "a vow against the unknown",
    isUpcoming: false,
    links: {
      spotify: "https://open.spotify.com/artist/0SJVRRmI4GLbi2BDFrTLfi",
    },
  },
  {
    number: "/ 09",
    title: "Strangers In Sync",
    titleEmphasis: "Sync",
    genre: "Upcoming Release",
    description: "when two souls find the same rhythm",
    isUpcoming: true,
    listenLabel: "Notify Me",
    links: {
      youtube: "https://www.youtube.com/@LunenMusic",
    },
  },
  {
    number: "/ 10",
    title: "Fleeting Moment",
    titleEmphasis: "Moment",
    genre: "Upcoming Release",
    description: "the eternity hidden inside an instant",
    isUpcoming: true,
    listenLabel: "Notify Me",
    links: {
      youtube: "https://www.youtube.com/@LunenMusic",
    },
  },
];
