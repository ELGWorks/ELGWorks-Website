/** Everything one couple's invitation needs. One file per couple in content/. */
export interface Couple {
  /** URL of the invitation: /red_soft */
  slug: string;
  /** Which design to render. Must exist in designs/index.ts. */
  design: DesignId;

  partner1: Person;
  partner2: Person;

  /** Wedding start, with the UTC offset, e.g. "2027-02-14T15:00:00+08:00". */
  date: string;
  /** Time zone used to show the date, e.g. "Asia/Manila". */
  timeZone: string;

  /** One or two lines under the names. */
  intro: string;

  /** Couple photos (paths in /public). Leave one out to show a placeholder. */
  photos: {
    hero?: string;
    countdown?: string;
    rsvp?: string;
    saveTheDate?: string;
  };

  /** Gallery photos (paths in /public), shown two per row. Six looks best. */
  gallery?: string[];

  music?: { src: string; title: string; artist?: string };

  ceremony: Venue;
  reception: Venue;

  dressCode: { sponsors: string; guests: string };
  palette: { name: string; hex: string }[];
  giftNote: string;
  /** GCash accounts shown with a QR code. `qr` is the couple's real QR image; leave it out to show a sample code. */
  gifts?: { name: string; number: string; qr?: string }[];
  hashtag?: string;

  entourage: {
    parents: { groom: string[]; bride: string[] };
    /** Pairs, shown side by side: [left, right]. */
    principalSponsors: [string, string][];
    /** Best man, bridesmaids, flower girls... in display order. */
    roles: { title: string; names: string[] }[];
  };

  rsvp: {
    /** e.g. "January 20, 2027" */
    deadline: string;
    /** Google Apps Script web app URL (see apps-script/Code.gs). */
    endpoint: string;
  };
}

export interface Person {
  first: string;
  last: string;
}

export interface Venue {
  name: string;
  address: string;
  mapUrl: string;
}

/** color_style: soft = pastel, classic = elegant and formal, vibrant = bold colors and oversized flowers. */
export type DesignId =
  | "red_soft"
  | "red_classic"
  | "red_vibrant"
  | "green_soft"
  | "green_classic"
  | "green_vibrant"
  | "blue_soft"
  | "blue_classic"
  | "blue_vibrant"
  | "brown_soft"
  | "brown_classic"
  | "brown_vibrant"
  | "white_soft"
  | "white_classic"
  | "white_vibrant";
