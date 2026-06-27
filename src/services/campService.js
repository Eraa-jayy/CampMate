const mockCampsites = [
  {
    id: "1",
    name: "Pine Whisper Valley",
    description: "Secluded ridge camping with scenic views and easy access to hiking trails.",
    rating: 4.9,
    reviewCount: 124,
    price: 45,
    image:
      "https://images.unsplash.com/photo-1542202229-7d93c33f5d07?w=900&q=80",
    tags: ["FIRE PIT", "PET FRIENDLY"],
    distance: "12 miles away",
    type: "Forest & River",
  },
  {
    id: "2",
    name: "Sunset Dunes",
    description: "Beachfront campsite with golden sand and sunset views.",
    rating: 4.7,
    reviewCount: 82,
    price: 62,
    image:
      "https://images.unsplash.com/photo-1510312305653-8ed496efae75?w=600&q=80",
    tags: ["SHOWERS", "WIFI"],
    distance: "24 miles away",
    type: "Beachfront",
  },
];

export function fetchCampsites() {
  return Promise.resolve(mockCampsites);
}

export function fetchCampsiteById(id) {
  const campsite = mockCampsites.find((item) => item.id === id);
  return Promise.resolve(campsite || null);
}
