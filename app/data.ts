export type Room = {
  slug: string;
  name: string;
  numbers: string;
  floor: string;
  view: string;
  beds: string;
  capacity: string;
  kitchen: string;
  fireplace: string;
  outdoor: string;
  policy: string;
};

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const rooms: Room[] = [
  { slug: "full-suites", name: "Full Suites", numbers: "Rooms 1 & 3", floor: "Ground level", view: "Oceanfront", beds: "Queen + twin; sofa bed", capacity: "Family-oriented; confirm maximum", kitchen: "Full kitchen", fireplace: "Yes", outdoor: "Private deck + lawn", policy: "Policies require confirmation" },
  { slug: "fireplace-suites", name: "Deluxe Fireplace Suites", numbers: "Rooms 4 & 6", floor: "Ground level", view: "Oceanfront", beds: "Queen; sofa bed", capacity: "Confirm with property", kitchen: "Kitchenette", fireplace: "Yes", outdoor: "Private deck + lawn", policy: "Pet eligibility requires confirmation" },
  { slug: "mini-suites", name: "Mini Suites", numbers: "Rooms 9, 10 & 11", floor: "Second level", view: "Oceanfront", beds: "Queen or king", capacity: "Confirm with property", kitchen: "Snack setup", fireplace: "Gas fireplace", outdoor: "Private balcony", policy: "Age policy requires confirmation" },
  { slug: "kitchenette-studios", name: "Kitchenette Studios", numbers: "Rooms 2 & 5", floor: "Ground level", view: "Oceanfront", beds: "Queen; twin in Room 2", capacity: "Legacy: 2–3; confirm", kitchen: "Kitchenette", fireplace: "No claim", outdoor: "Private deck", policy: "Pet eligibility requires confirmation" },
  { slug: "deluxe-studios", name: "Deluxe Studios", numbers: "Rooms 7 & 8", floor: "Second level", view: "Ocean view", beds: "Queen; sofa bed", capacity: "Confirm with property", kitchen: "Small kitchen", fireplace: "No claim", outdoor: "Private balcony", policy: "Policies require confirmation" },
  { slug: "oceanfront-studios", name: "Oceanfront Studios", numbers: "Rooms 12, 13 & 14", floor: "Second level", view: "Oceanfront", beds: "Queen", capacity: "Confirm with property", kitchen: "Snack setup", fireplace: "No claim", outdoor: "Shared balcony + sun deck", policy: "Age policy requires confirmation" },
];

export const galleryImages = [
  { src: `${basePath}/images/reference-01.jpg`, alt: "Pacific Ocean and beach viewed across the property lawn", width: 800, height: 600 },
  { src: `${basePath}/images/reference-02.jpg`, alt: "Legacy reference view of the Pacific coastline", width: 800, height: 600 },
  { src: `${basePath}/images/reference-03.jpg`, alt: "Legacy reference view from the property toward the shore", width: 800, height: 596 },
  { src: `${basePath}/images/reference-04.jpg`, alt: "Cannon Beach shoreline with Crescent Rocks in the distance", width: 700, height: 525 },
  { src: `${basePath}/images/reference-05.jpg`, alt: "Legacy exterior reference near an ocean-view room", width: 700, height: 523 },
  { src: `${basePath}/images/reference-06.jpg`, alt: "Legacy exterior reference near an ocean-view balcony", width: 700, height: 519 },
  { src: `${basePath}/images/reference-07.jpg`, alt: "Legacy room interior reference with bed and kitchenette", width: 500, height: 377 },
  { src: `${basePath}/images/reference-08.jpg`, alt: "Legacy room interior reference with bed and sitting area", width: 500, height: 372 },
];
