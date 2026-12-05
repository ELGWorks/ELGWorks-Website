import type { Couple } from "../types";
import { demoGallery, demoPhotos } from "./demo-photos";

/** Demo for brown_classic. Copy this file for each new order and fill it in from the couple's Google Form. */
const couple: Couple = {
  slug: "brown_classic",
  design: "brown_classic",

  partner1: { first: "Juan", last: "Dela Cruz" },
  partner2: { first: "Maria", last: "Santos" },

  date: "2027-02-14T15:00:00+08:00",
  timeZone: "Asia/Manila",

  intro: "joyfully invite you to share in the beginning of our forever.",

  photos: demoPhotos,
  gallery: demoGallery,

  music: { src: "/music/canon-in-d.mp3", title: "Canon in D", artist: "Johann Pachelbel" },

  ceremony: {
    name: "San Agustin Church",
    address: "General Luna St, Intramuros, Manila",
    mapUrl: "https://maps.google.com/?q=San+Agustin+Church+Intramuros",
  },
  reception: {
    name: "The Manila Hotel, Fiesta Pavilion",
    address: "One Rizal Park, Ermita, Manila",
    mapUrl: "https://maps.google.com/?q=The+Manila+Hotel",
  },

  dressCode: {
    sponsors: "Ninongs: Black barong · Ninangs: Burgundy gown",
    guests: "Formal attire in shades of wine, cream or gold",
  },
  palette: [
    { name: "Wine", hex: "#5B0F1A" },
    { name: "Rosewood", hex: "#8E3B46" },
    { name: "Cream", hex: "#F3E9DC" },
    { name: "Gold", hex: "#B8925A" },
  ],
  giftNote:
    "Your presence is the greatest gift. If you wish to give, a monetary gift would be warmly appreciated as we start our new home.",
  gifts: [
    { name: "Juan Dela Cruz", number: "0917 000 0001" },
    { name: "Maria Santos", number: "0917 000 0002" },
  ],
  hashtag: "#JuanForMaria",

  entourage: {
    parents: {
      groom: ["Mr. Pedro Dela Cruz", "Mrs. Ana Dela Cruz"],
      bride: ["Mr. Jose Santos", "Mrs. Liza Santos"],
    },
    principalSponsors: [
      ["Mr. Ramon Reyes", "Mrs. Carmen Reyes"],
      ["Mr. Luis Garcia", "Mrs. Teresa Garcia"],
      ["Mr. Mario Lim", "Mrs. Grace Lim"],
      ["Mr. Antonio Cruz", "Mrs. Elena Cruz"],
    ],
    roles: [
      { title: "Best Man", names: ["Miguel Dela Cruz"] },
      { title: "Maid of Honor", names: ["Sofia Santos"] },
      { title: "Groomsmen", names: ["Paolo Reyes", "Carlo Garcia", "Marco Lim"] },
      { title: "Bridesmaids", names: ["Bea Cruz", "Nina Lopez", "Andrea Tan"] },
      { title: "Candle", names: ["Rico & Joy Mendoza"] },
      { title: "Veil", names: ["Ben & Kris Aquino"] },
      { title: "Cord", names: ["Leo & Mae Navarro"] },
      { title: "Ring Bearer", names: ["Lucas Reyes"] },
      { title: "Coin Bearer", names: ["Ethan Garcia"] },
      { title: "Bible Bearer", names: ["Noah Lim"] },
      { title: "Flower Girls", names: ["Mia Cruz", "Ella Tan"] },
    ],
  },

  rsvp: {
    deadline: "January 20, 2027",
    endpoint: "", // paste the Apps Script web app URL here
  },
};

export default couple;
