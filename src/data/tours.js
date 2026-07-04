// this is just a plain array of tour packages, in a real app this would
// come from an api or a cms but for this project we keep it simple

const tours = [
  {
    id: "himalayan-trail",
    title: "Himalayan Foothills Trek",
    location: "Manali, India",
    price: 449,
    days: 6,
    people: 12,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1602088113235-229c19758e9d?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1200&auto=format&fit=crop",
    ],
    summary:
      "A slow walk through pine forests and valley towns, ending at a ridge with a full view of the range.",
    description:
      "This trek starts in old apple orchard country and climbs gently for three days before reaching the high meadows. Evenings are spent at small guesthouses run by local families, and the last morning is kept free just for watching the sun hit the snow line. Good for a first-time trekker who still wants a real climb.",
    itinerary: [
      "Day 1 - arrival in Manali, short walk to old town, briefing over dinner",
      "Day 2 - drive to trailhead, walk through cedar forest to first camp",
      "Day 3 - climb to the meadow camp, tea break at a shepherd hut",
      "Day 4 - ridge walk and viewpoint, free afternoon",
      "Day 5 - descend to the village, hot spring stop",
      "Day 6 - drive back, departure",
    ],
  },
  {
    id: "azure-coast",
    title: "Azure Coast Sailing Week",
    location: "Amalfi, Italy",
    price: 890,
    days: 7,
    people: 8,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1533104816931-20fa691ff6ca?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1200&auto=format&fit=crop",
    ],
    summary:
      "A small sailboat, a rotating list of cliffside towns, and no set schedule beyond the wind.",
    description:
      "We keep this one loose on purpose. The boat holds eight people plus a two person crew, and each morning the route gets decided based on the weather and how everyone is feeling. Expect long lunches in small harbor towns, swimming stops in quiet coves, and one night anchored away from any town at all.",
    itinerary: [
      "Day 1 - boarding in Salerno, safety briefing, short evening sail",
      "Day 2 - Positano and a cliffside lunch",
      "Day 3 - swim stop at a hidden cove, sail to Amalfi",
      "Day 4 - free day in Amalfi, walking tour optional",
      "Day 5 - Capri, evening anchor away from shore",
      "Day 6 - Ravello and terraced gardens",
      "Day 7 - return to Salerno, disembark",
    ],
  },
  {
    id: "kyoto-lanterns",
    title: "Kyoto Backstreets and Lanterns",
    location: "Kyoto, Japan",
    price: 690,
    days: 5,
    people: 10,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1493780474015-ba834fd0ce2f?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?q=80&w=1200&auto=format&fit=crop",
    ],
    summary:
      "Quiet mornings at temples before the crowds, and evenings spent wandering neighborhoods most visitors skip.",
    description:
      "This one is built around timing. We visit the famous spots early, before the tour buses arrive, and spend afternoons in neighborhoods that rarely make it onto a map. One evening is set aside for a small izakaya crawl with a local guide who has been doing this walk for years.",
    itinerary: [
      "Day 1 - arrival, evening walk through Gion",
      "Day 2 - Fushimi Inari at sunrise, free afternoon",
      "Day 3 - Arashiyama bamboo grove, river lunch",
      "Day 4 - backstreet neighborhoods, izakaya evening",
      "Day 5 - tea ceremony, departure",
    ],
  },
  {
    id: "sahara-nights",
    title: "Sahara Nights Under Canvas",
    location: "Merzouga, Morocco",
    price: 520,
    days: 4,
    people: 14,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1509316785289-025f5b846b35?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1509316785289-025f5b846b35?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1489493887464-892be6d1daae?q=80&w=1200&auto=format&fit=crop",
    ],
    summary:
      "Camel trekking into the dunes, a fireside dinner, and a sky with no city light anywhere near it.",
    description:
      "Short but the kind of trip that stays with you. You ride out in the late afternoon so the light is soft, reach camp as the dunes turn orange, and eat dinner around a fire while a local band plays. The tents are simple but comfortable, and the stars alone are worth the trip.",
    itinerary: [
      "Day 1 - pickup from Fes, drive through the Atlas mountains",
      "Day 2 - Dades gorge, drive to Merzouga, camel trek to camp",
      "Day 3 - sunrise over the dunes, Berber village visit",
      "Day 4 - drive back, departure",
    ],
  },
  {
    id: "patagonia-edge",
    title: "Patagonia Edge of the World",
    location: "El Chalten, Argentina",
    price: 990,
    days: 8,
    people: 10,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1531065208531-4036c0dba3ca?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1531065208531-4036c0dba3ca?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1520962922320-2038eebab146?q=80&w=1200&auto=format&fit=crop",
    ],
    summary:
      "Glacier hikes, wind-bent trees, and one very long stare at Fitz Roy from below.",
    description:
      "This trip is for people who don't mind changing plans around the weather, because in Patagonia the weather makes the plans. We build in extra days on purpose, so if a trail closes we just move to the next one. The reward is standing under Fitz Roy on a clear morning, which the guides say is worth every delay.",
    itinerary: [
      "Day 1 - arrival in El Calafate",
      "Day 2 - Perito Moreno glacier boat tour",
      "Day 3 - transfer to El Chalten",
      "Day 4 - Laguna de los Tres trail",
      "Day 5 - rest day, buffer for weather",
      "Day 6 - Cerro Torre viewpoint hike",
      "Day 7 - free day in town, gear return",
      "Day 8 - departure",
    ],
  },
  {
    id: "reef-and-rainforest",
    title: "Reef and Rainforest Crossing",
    location: "Cairns, Australia",
    price: 760,
    days: 6,
    people: 12,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1509233725247-49e657c54213?q=80&w=1200&auto=format&fit=crop",
    ],
    summary:
      "Three days on the Great Barrier Reef, three days in the Daintree rainforest right after.",
    description:
      "We split this trip in half on purpose so you get both sides of the region. The first three days are spent on a small liveaboard boat with two reef dives a day, and the second half moves inland to the Daintree for night walks and a river cruise where you'll probably see a crocodile from a very safe distance.",
    itinerary: [
      "Day 1 - board liveaboard, afternoon dive",
      "Day 2 - reef diving, night snorkel",
      "Day 3 - final reef dive, return to Cairns",
      "Day 4 - transfer to Daintree, afternoon river cruise",
      "Day 5 - rainforest night walk, waterfall swim",
      "Day 6 - return to Cairns, departure",
    ],
  },
];

export default tours;
