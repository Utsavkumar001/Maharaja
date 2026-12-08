
/**
 * THE MAHARAJA — central wedding configuration.
 *
 * Everything a client needs to personalise lives in this one file:
 * names, dates, events, photographs, venue, RSVP and music.
 *
 * All media is now served locally from the public directory.
 *
 * Images: public/images/
 * Music: public/audio/
 */

export interface WeddingImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface WeddingEvent {
  id: string;
  title: string;
  /** Calendar date as YYYY-MM-DD. The weekday is worked out from it. */
  date: string;
  time: string;
  venue: string;
  description: string;
  image: WeddingImage;
  /** Set to true to hide the event. Events with no date or venue are hidden as well. */
  hidden?: boolean;
}

export interface GalleryPhoto extends WeddingImage {
  caption: string;
}

export const weddingData = {
  couple: {
    brideName: "Aadhya",
    brideFullName: "Aadhya Rathore",
    groomName: "Vikram",
    groomFullName: "Vikram Singh Shekhawat",
    initials: { bride: "A", groom: "V" },
    brideIntro:
      "A classical Kathak dancer and textile conservator from Jaipur, Aadhya carries the grace of old courtyards and a laugh that fills every room she enters.",
    groomIntro:
      "An architect from Jodhpur who restores heritage havelis, Vikram believes the finest things are built slowly, with patience and with love.",
    story: [
      "They met beneath the lamps of a restored haveli in Jodhpur, where she had come to study its faded frescoes and he to save its crumbling arches.",
      "What began as a debate over the right shade of indigo became long walks along the ramparts, letters between two cities, and a quiet certainty neither of them could explain.",
      "Three winters later, on the steps of a lakeside ghat at sunset, he asked. She said yes before he had finished the question.",
    ],
  },

  families: {
    brideParents: "Smt. Meenakshi & Shri Raghuveer Singh Rathore",
    brideFamilyLine: "Daughter of",
    groomParents: "Smt. Devika & Shri Mahendra Singh Shekhawat",
    groomFamilyLine: "Son of",
    signature: "With Love, The Families",
  },

  invitation: {
    blessing: "॥ श्री गणेशाय नमः ॥",
    opening: "Together with their families",
    message:
      "With the blessings of our elders and the grace of the Almighty, we request the honour of your presence as our children begin their journey together.",
    entranceLine: "A Royal Celebration Awaits",
    entranceButton: "Enter the Invitation",
    farewellLine: "Your Presence Would Make Our Celebration Complete.",
    farewellMessage:
      "We await you with open doors and full hearts. Come, celebrate with us, and let these days become memories we treasure for a lifetime.",
  },

  /** The wedding ceremony moment, with time zone offset. The countdown runs to this. */
  weddingDateTime: "2027-02-14T19:00:00+05:30",

  /** Time zone used to display the wedding date. */
  timeZone: "Asia/Kolkata",

  events: [
    {
      id: "haldi",
      title: "Haldi",
      date: "2027-02-12",
      time: "10:00 AM",
      venue: "Zenana Courtyard",
      description:
        "A sunlit morning of turmeric, marigolds and blessings from the women of both families.",
      image: {
        src: "/images/haldi.webp",
        alt: "Miniature painting of women applying turmeric to a bride in a palace courtyard",
        width: 1472,
        height: 1104,
      },
    },
    {
      id: "mehendi",
      title: "Mehendi",
      date: "2027-02-12",
      time: "4:30 PM",
      venue: "Mor Bagh Gardens",
      description:
        "Henna, folk songs and the beat of the dholak beneath flowering trees and wandering peacocks.",
      image: {
        src: "/images/mehendi.webp",
        alt: "Miniature painting of a henna artist decorating a bride's hands in a palace garden",
        width: 1472,
        height: 1104,
      },
    },
    {
      id: "sangeet",
      title: "Sangeet",
      date: "2027-02-13",
      time: "7:30 PM",
      venue: "Durbar Hall",
      description:
        "An evening of music and dance under a crescent moon, with performances by family and friends.",
      image: {
        src: "/images/sangeet.webp",
        alt: "Miniature painting of dancers and musicians in a lamp-lit durbar hall",
        width: 1472,
        height: 1104,
      },
    },
    {
      id: "wedding",
      title: "Wedding Ceremony",
      date: "2027-02-14",
      time: "7:00 PM",
      venue: "Lakeside Mandap",
      description:
        "The baraat arrives at dusk, followed by the pheras around the sacred fire as the lake turns to gold.",
      image: {
        src: "/images/wedding.webp",
        alt: "Miniature painting of a bride and groom at the sacred fire beneath a floral mandap",
        width: 1472,
        height: 1104,
      },
    },
    {
      id: "reception",
      title: "Reception",
      date: "2027-02-15",
      time: "8:00 PM",
      venue: "Palace Terrace",
      description:
        "A royal banquet under the stars to bless the newlyweds, with dinner, music and fireworks over the water.",
      image: {
        src: "/images/reception.webp",
        alt: "Miniature painting of newlyweds receiving guests at a banquet on a palace terrace",
        width: 1472,
        height: 1104,
      },
    },
  ] as WeddingEvent[],

  venue: {
    name: "Sarovar Mahal Palace",
    address: "Lake Palace Road, Old City, Udaipur, Rajasthan 313001",
    description:
      "An eighteenth-century lakeside palace of ivory domes, carved jharokhas and lamp-lit ghats, opened to our guests for three days of celebration.",
    ceremonyLocation: "Lakeside Mandap, East Ghat",
    receptionLocation: "Palace Terrace, Upper Courtyard",

    /** Address or place name handed to Google Maps for directions. */
    mapsDestination: "City Palace, Udaipur, Rajasthan",

    image: {
      src: "/images/venue.webp",
      alt: "A lakeside Rajasthani palace glowing with lamps at dusk",
      width: 1600,
      height: 900,
    } as WeddingImage,
  },

  photos: {
    door: {
      src: "/images/door.webp",
      alt: "",
      width: 800,
      height: 1600,
    } as WeddingImage,

    couple: {
      src: "/images/couple.webp",
      alt: "Aadhya and Vikram in their wedding attire beneath a carved palace arch",
      width: 1152,
      height: 1440,
    } as WeddingImage,

    bride: {
      src: "/images/bride.webp",
      alt: "Portrait of Aadhya seated by a jharokha window",
      width: 896,
      height: 1200,
    } as WeddingImage,

    groom: {
      src: "/images/groom.webp",
      alt: "Portrait of Vikram in a palace colonnade",
      width: 896,
      height: 1200,
    } as WeddingImage,

    farewell: {
      src: "/images/farewell.webp",
      alt: "",
      width: 1600,
      height: 900,
    } as WeddingImage,
  },

  gallery: [
    {
      src: "/images/g-engagement.webp",
      alt: "The couple laughing together on the steps of a lakeside ghat",
      caption: "The engagement, at sunset on the ghats",
      width: 1264,
      height: 848,
    },
    {
      src: "/images/g-walk.webp",
      alt: "The couple walking hand in hand through a lamp-lit colonnade",
      caption: "An evening walk through the colonnade",
      width: 928,
      height: 1152,
    },
    {
      src: "/images/g-hands.webp",
      alt: "A bride's hennaed hands with gold bangles on emerald silk",
      caption: "Mehendi and heirloom bangles",
      width: 1152,
      height: 1440,
    },
    {
      src: "/images/g-family.webp",
      alt: "The couple with both sets of parents in a durbar hall",
      caption: "Two families, one celebration",
      width: 1264,
      height: 848,
    },
    {
      src: "/images/couple.webp",
      alt: "The couple beneath a carved palace arch at golden hour",
      caption: "Beneath the palace arch",
      width: 1152,
      height: 1440,
    },
    {
      src: "/images/g-details.webp",
      alt: "An invitation with a wax seal beside wedding jewellery and rings",
      caption: "Heirlooms and invitations",
      width: 1024,
      height: 1024,
    },
    {
      src: "/images/g-mandap.webp",
      alt: "A floral wedding mandap in a palace courtyard at twilight",
      caption: "The mandap, dressed in jasmine",
      width: 1536,
      height: 1024,
    },
  ] as GalleryPhoto[],

  rsvp: {
    /** WhatsApp number that receives RSVPs: country code and number, digits only. */
    whatsappNumber: "919800000000",

    /** Last day to respond, as YYYY-MM-DD. */
    closingDate: "2027-01-20",

    maxGuests: 6,
  },

  music: {
    /** Leave empty to remove the music controls. */
    url: "/audio/wedding-theme.mp3",
    title: "Wedding theme",
  },

  credit: "Designed by Gestalter Studio",
};

export type WeddingData = typeof weddingData;
