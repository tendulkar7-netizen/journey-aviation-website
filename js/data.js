const CATEGORIES = [
  { id: "rc", name: "RC Aircraft" },
  { id: "stunt", name: "RC Stunt Aircraft" },
  { id: "gliders", name: "RC Gliders" },
  { id: "helicopters", name: "RC Helicopters" },
  { id: "trainers", name: "RC Trainers" },
  { id: "models", name: "Aircraft Models" },
  { id: "collectibles", name: "Collectibles" },
  { id: "simulators", name: "Flight Simulators" }
];

// First 21 aircraft photographs already uploaded to GitHub.
const initialAircraft = Array.from({ length: 21 }, (_, i) => {
  const number = String(i + 1).padStart(2, "0");

  return {
    id: `ja-rc-${number}`,
    name: `RC Stunt Aircraft ${number}`,
    category: "stunt",
    price: 599 + i * 25,
    image: `images/aircraft/rc-aircraft/RC_Stunt_${number}.jpg`,
    imageIndex: i,
    tag: "RC Stunt Collection",
    short: "Colorful remote-control aerobatic aircraft.",
    description:
      "Explore this RC aircraft from the Journey Aviation collection. Please confirm specifications and availability before ordering.",
    specs: {
      Collection: "RC Aircraft",
      Type: "Stunt Aircraft",
      Model: `RC Stunt ${number}`,
      Availability: "To be confirmed"
    }
  };
});

// Reserved catalogue capacity for future products.
const futureAircraft = Array.from({ length: 129 }, (_, i) => {
  const number = String(i + 22).padStart(3, "0");

  return {
    id: `ja-future-${number}`,
    name: `Aircraft Collection ${number}`,
    category: "rc",
    price: 599,
    image: "images/aircraft/rc-aircraft/RC_Stunt_08.jpg",
    imageIndex: 0,
    tag: "Coming Soon",
    short: "New aircraft collection entry.",
    description:
      "This catalogue position is reserved for a future aircraft. Product details and availability will be announced later.",
    specs: {
      Collection: "Future Collection",
      Availability: "Coming Soon"
    },
    comingSoon: true
  };
});

// Exclude aircraft 01, 06 and 07 from the public catalogue.
const PRODUCTS = [
  ...initialAircraft.filter(product =>
    !["ja-rc-01", "ja-rc-06", "ja-rc-07"].includes(product.id)
  ),
  ...futureAircraft
];
