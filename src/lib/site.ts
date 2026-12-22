// All editable site content lives here.
import type { StaticImageData } from "next/image";
import kalakarCrew from "@/assets/photos/kalakar-crew.jpg";
import kalakarDuo from "@/assets/photos/kalakar-duo.jpg";
import kalakarHall from "@/assets/photos/kalakar-hall.jpg";
import kalakarLounge from "@/assets/photos/kalakar-lounge.jpg";
import kalakarWomen from "@/assets/photos/kalakar-women.jpg";
import riverCafe from "@/assets/photos/river-cafe.jpg";
import riverCrew from "@/assets/photos/river-crew.jpg";
import riverGroup from "@/assets/photos/river-group.jpg";
import riverGuides from "@/assets/photos/river-guides.jpg";
import riverSelfie from "@/assets/photos/river-selfie.jpg";
import riverStalls from "@/assets/photos/river-stalls.jpg";
import riverSunset from "@/assets/photos/river-sunset.jpg";
import riverTents from "@/assets/photos/river-tents.jpg";
import utsavCooks from "@/assets/photos/utsav-cooks.jpg";
import utsavCrowd from "@/assets/photos/utsav-crowd.jpg";
import utsavDance from "@/assets/photos/utsav-dance.jpg";
import utsavLoom from "@/assets/photos/utsav-loom.jpg";
import utsavMarket from "@/assets/photos/utsav-market.jpg";
import utsavStage from "@/assets/photos/utsav-stage.jpg";
import utsavStreet from "@/assets/photos/utsav-street.jpg";

export type Photo = { src: StaticImageData; alt: string };

export const site = {
  name: "Headquarter",
  tagline: "Built different. From here.",
  description:
    "Headquarter is a full-service media house from Gangtok, Sikkim: PR, social media, brand campaigns, creators and events for Sikkim and the Northeast.",
  url: "https://headquarter-core.vercel.app", // change this when a custom domain is connected
  email: "headquarterwork@gmail.com",
  phone: "+91 78649 52058",
  phoneRaw: "917864952058",
  contact: "Aava Rai, Creative Head",
  location: "Gangtok, Sikkim",
  instagram: "https://www.instagram.com/headquarters_core/",
  instagramHandle: "@headquarters_core",
};

export const whatsappLink = (text: string) => `https://wa.me/${site.phoneRaw}?text=${encodeURIComponent(text)}`;

// Snow falls on the site until this moment, then stops by itself
export const snowUntil = "2027-01-07T00:00:00+05:30";

export const eventPath = "/very-merry-very-demure";

export const services: { name: string; text: string; photo: Photo }[] = [
  {
    name: "PR & Media Relations",
    text: "Press mandates, media outreach and public-facing narrative management.",
    photo: { src: kalakarLounge, alt: "The Headquarter team at the Sikkim Kalakar Bharosa Sammelan" },
  },
  {
    name: "Social Media Management",
    text: "Full-funnel content calendars, community management and reporting.",
    photo: { src: riverSelfie, alt: "The crew taking a group selfie at night" },
  },
  {
    name: "Brand Campaigns",
    text: "End-to-end campaign strategy, creative and execution.",
    photo: { src: riverCafe, alt: "Visitors sitting at stalls during Chirbirey River Fest" },
  },
  {
    name: "Influencer & Creator Partnerships",
    text: "Access to a curated in-house roster of 30+ regional creators.",
    photo: { src: kalakarWomen, alt: "Creators wearing event passes in a hallway" },
  },
  {
    name: "Event Production & Coverage",
    text: "Planning, on-ground crew and full content coverage for events.",
    photo: { src: utsavStreet, alt: "Sikkim Utsav stalls under string lights at night" },
  },
  {
    name: "Analytics & Reporting",
    text: "Clear, regular reporting tied to the goals that matter to you.",
    photo: { src: utsavMarket, alt: "Visitors walking between stalls at Sikkim Utsav" },
  },
];

// `lead` fills the screen. Tall phone photos go in threes so none is stretched; a wide photo can stand alone.
export const events: { name: string; text: string; lead: Photo[]; side: Photo[] }[] = [
  {
    name: "Chirbirey River Fest",
    text: "The full marketing for the river festival, from concept and promotion to on-ground production, plus its social media before and during the event.",
    lead: [
      { src: riverSunset, alt: "The festival crew celebrating at sunset on the riverbank" },
      { src: riverStalls, alt: "Stalls and visitors under the trees" },
      { src: riverGuides, alt: "River guides at the festival" },
    ],
    side: [
      { src: riverCrew, alt: "The Headquarter crew at their festival booth" },
      { src: riverTents, alt: "Tents pitched in the forest for the festival" },
      { src: riverGroup, alt: "The organising team under the Chirbirey sign" },
    ],
  },
  {
    name: "Sikkim Utsav",
    text: "Campaign, production and coverage for one of Sikkim’s major cultural celebrations, documented in photo and video for digital and media audiences.",
    lead: [{ src: utsavDance, alt: "Folk dancers in traditional dress on stage" }],
    side: [
      { src: utsavLoom, alt: "A weaver and a painter at work" },
      { src: utsavCrowd, alt: "Guests dancing on stage" },
      { src: utsavCooks, alt: "Cooks preparing food at a stall" },
    ],
  },
  {
    name: "Sikkim Kalakar Bharosa Sammelan",
    text: "PR and social media for a gathering of Sikkim’s artists: content planning, creator coordination and storytelling that put the artists’ voices first.",
    lead: [{ src: kalakarCrew, alt: "Artists and crew posing in the exhibition gallery" }],
    side: [
      { src: kalakarLounge, alt: "The team with organisers" },
      { src: kalakarHall, alt: "The team in the venue hall" },
      { src: kalakarDuo, alt: "Two members of the team at the venue" },
    ],
  },
];

export const clients = [
  { name: "Decathlon", sector: "Retail" },
  { name: "KFC", sector: "Food and beverage" },
  { name: "Agapi Sikkim", sector: "Hospitality" },
  { name: "Medhavi Skills University", sector: "Education" },
];

// Two lanes that never stop moving, each word followed by a photo from the field
export const niches: { name: string; photo: StaticImageData; focus: string }[][] = [
  [
    { name: "Comedy", photo: riverSelfie, focus: "50% 43%" },
    { name: "Lifestyle", photo: riverCafe, focus: "50% 70%" },
    { name: "Fashion", photo: kalakarWomen, focus: "50% 50%" },
    { name: "Food", photo: utsavCooks, focus: "50% 45%" },
  ],
  [
    { name: "Travel", photo: riverTents, focus: "50% 72%" },
    { name: "Culture", photo: utsavStage, focus: "50% 52%" },
    { name: "Fitness", photo: riverGuides, focus: "50% 47%" },
    { name: "Music", photo: utsavCrowd, focus: "50% 45%" },
  ],
];

export const states = ["Arunachal Pradesh", "Assam", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Sikkim", "Tripura"];

export const whyUs =
  "Why us? We know the audiences, platforms and culture of Sikkim and the Northeast first-hand. Our creators are in-house, so we can move quickly at any scale. PR, social, campaigns and event coverage sit with one accountable team. We have done it for retail, food, hospitality, education, government and cultural institutions. And you get regular reporting from a partner, not just a vendor.";

export const needs = ["PR", "Social media", "Brand campaign", "Creators", "Event", "Something else"];

// The Christmas evening. `minutes` is the start time counted from noon; it drives the clock and the candles.
export const evening = {
  day: "2026-12-22T00:00:00+05:30",
  startsAt: "2026-12-22T15:00:00+05:30",
  endsAt: "2026-12-22T20:00:00+05:30",
  dateLabel: "22 December 2026",
  moments: [
    { minutes: 180, time: "3:00 to 4:00", name: "Guests arrive", text: "Cranberry Soda Punch at the door, Santa handing out candies, name cards at the table and the first photos at the backdrops." },
    { minutes: 240, time: "4:00 to 4:10", name: "Welcome", text: "The hosts open the evening." },
    { minutes: 255, time: "4:15 to 4:45", name: "Live music", text: "A live Christmas set: carols and favourites everyone can sing along to." },
    { minutes: 300, time: "5:00 to 6:00", name: "Games and cake", text: "Christmas Fan-atic, the gift-stealing game, then everyone gathers to cut the Christmas tree cake." },
    { minutes: 360, time: "6:00 to 7:00", name: "Dinner", text: "One long table, lit entirely by candles, with a strawberry tree shared for dessert." },
    { minutes: 420, time: "7:00 to 8:00", name: "Closing and celebration", text: "A closing toast, photos, music, and hampers for the special guests and performing artists." },
  ],
  table: [
    { name: "Hand-lettered name cards", text: "Each tied with a velvet bow, with a sealed secret mission tucked underneath." },
    { name: "A menu on every plate", text: "Printed cream cards, one at each place." },
    { name: "Brass and red tapers", text: "Candlesticks along the full length of the table, lit as daylight fades." },
    { name: "Pine garland runner", text: "Fresh greenery, velvet bows and ribbons down the middle." },
  ],
  games: [
    { name: "Christmas Fan-atic", text: "A fast, noisy team challenge with paper plates and candles. Quick rounds, big cheers." },
    { name: "The gift-stealing game", text: "Open a wrapped gift, or steal one that is already open." },
    { name: "Cutting the cake", text: "A Christmas tree cake, a toast with the punch and the group photo of the night." },
  ],
  missions: [
    "Say the word “demure” five times before dessert. Don’t get caught.",
    "Get three people to wish you Merry Christmas, without asking.",
    "Find out everyone’s favourite Christmas song.",
  ],
  partners: [
    { name: "In every photo", text: "Your logo on the welcome poster and the photo walls, the most-photographed spots of the night." },
    { name: "In every glass", text: "The signature punch, served under your name." },
    { name: "On stage, twice", text: "Thanked by name in the welcome speech and again at the close." },
    { name: "In every hand", text: "Branded hampers with your products for the special guests and performing artists." },
    { name: "On every table", text: "Your mark on menu cards, tree ornaments and the gift-game prizes." },
    { name: "Content to keep", text: "All event photos and videos shared with you, plus posts that tag you." },
  ],
};
