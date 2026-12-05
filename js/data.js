const aircraft = [
  "Boeing 737-800",
  "Boeing 737 MAX 8",
  "Boeing 747-400",
  "Boeing 747-8",
  "Boeing 777-300ER",
  "Boeing 787-9 Dreamliner",
  "Boeing 787-10 Dreamliner",
  "Airbus A320",
  "Airbus A320neo",
  "Airbus A321neo",
  "Airbus A330-300",
  "Airbus A330neo",
  "Airbus A350-900",
  "Airbus A350-1000",
  "Airbus A380",
  "Embraer E190",
  "Embraer E195-E2",
  "ATR 72-600",
  "Bombardier CRJ900",
  "Concorde",
  "McDonnell Douglas MD-11",
  "Boeing 767-300",
  "Boeing 757-200",
  "Airbus A300",
  "Boeing 727",
  "Lockheed L-1011",
  "Antonov An-124",
  "Boeing 747 Cargo",
  "Airbus A330 Freighter",
  "Douglas DC-3"
];

const editions = [
  "Classic White",
  "Airline Livery Edition",
  "Premium Collector Edition",
  "Airport Display Edition",
  "Heritage Edition"
];

const PRODUCTS = aircraft.flatMap((model, i) =>
  editions.map((edition, j) => ({
    id: `ja-${String(i * 5 + j + 1).padStart(3, "0")}`,
    name: `${model} ${edition} Aircraft Model`,
    category: "models",
    price: 39 + ((i * 7 + j * 13) % 15) * 10,
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05",
    tag: j === 2 ? "Collector Edition" : "Aircraft Model",
    short: `Miniature ${model} display model`,
    description: `Illustrative miniature aircraft model inspired by the ${model}. This catalogue listing is a concept and is not a verified product for sale.`,
    specs: {
      Aircraft: model,
      Edition: edition,
      Category: "Miniature aircraft model",
      Availability: "To be confirmed"
    }
  }))
);

const CATEGORIES = [
  { id: "models", name: "Aircraft Models" },
  { id: "rc", name: "RC Aircraft" },
  { id: "simulators", name: "Flight Simulators" },
  { id: "collectibles", name: "Collectibles" }
];const aircraft = [
  "Boeing 737-800",
  "Boeing 737 MAX 8",
  "Boeing 747-400",
  "Boeing 747-8",
  "Boeing 777-300ER",
  "Boeing 787-9 Dreamliner",
  "Boeing 787-10 Dreamliner",
  "Airbus A320",
  "Airbus A320neo",
  "Airbus A321neo",
  "Airbus A330-300",
  "Airbus A330neo",
  "Airbus A350-900",
  "Airbus A350-1000",
  "Airbus A380",
  "Embraer E190",
  "Embraer E195-E2",
  "ATR 72-600",
  "Bombardier CRJ900",
  "Concorde",
  "McDonnell Douglas MD-11",
  "Boeing 767-300",
  "Boeing 757-200",
  "Airbus A300",
  "Boeing 727",
  "Lockheed L-1011",
  "Antonov An-124",
  "Boeing 747 Cargo",
  "Airbus A330 Freighter",
  "Douglas DC-3"
];

const editions = [
  "Classic White",
  "Airline Livery Edition",
  "Premium Collector Edition",
  "Airport Display Edition",
  "Heritage Edition"
];

const PRODUCTS = aircraft.flatMap((model, i) =>
  editions.map((edition, j) => ({
    id: `ja-${String(i * 5 + j + 1).padStart(3, "0")}`,
    name: `${model} ${edition} Aircraft Model`,
    category: "models",
    price: 39 + ((i * 7 + j * 13) % 15) * 10,
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05",
    tag: j === 2 ? "Collector Edition" : "Aircraft Model",
    short: `Miniature ${model} display model`,
    description: `Illustrative miniature aircraft model inspired by the ${model}. This catalogue listing is a concept and is not a verified product for sale.`,
    specs: {
      Aircraft: model,
      Edition: edition,
      Category: "Miniature aircraft model",
      Availability: "To be confirmed"
    }
  }))
);

const CATEGORIES = [
  { id: "models", name: "Aircraft Models" },
  { id: "rc", name: "RC Aircraft" },
  { id: "simulators", name: "Flight Simulators" },
  { id: "collectibles", name: "Collectibles" }
];
