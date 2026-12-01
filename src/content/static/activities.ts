export interface SeedActivity {
  slug: string
  title: string
  emirateSlug: string
  category: 'Adventure' | 'Desert' | 'Water' | 'Culture' | 'Family' | 'Attractions' | 'Food'
  shortDescription: string
  price: { priceType: 'from' | 'onRequest'; amountAED?: number; priceNote?: string }
}

export const seedActivities: SeedActivity[] = [
  {
    "slug": "dubai-half-day-city-tour",
    "title": "Dubai Half Day City Tour",
    "emirateSlug": "dubai",
    "category": "Culture",
    "shortDescription": "Dubai Half Day City Tour in Dubai.",
    "price": {
      "priceType": "from",
      "amountAED": 55,
      "priceNote": "per person"
    }
  },
  {
    "slug": "heritage-express",
    "title": "Heritage Express",
    "emirateSlug": "dubai",
    "category": "Culture",
    "shortDescription": "Heritage Express in Dubai.",
    "price": {
      "priceType": "from",
      "amountAED": 147,
      "priceNote": "per person"
    }
  },
  {
    "slug": "dhow-cruise-creek-al-seef",
    "title": "Dhow Cruise – Creek / Al Seef",
    "emirateSlug": "dubai",
    "category": "Water",
    "shortDescription": "Dhow Cruise – Creek / Al Seef in Dubai.",
    "price": {
      "priceType": "from",
      "amountAED": 40,
      "priceNote": "per person"
    }
  },
  {
    "slug": "dhow-cruise-marina",
    "title": "Dhow Cruise – Marina",
    "emirateSlug": "dubai",
    "category": "Water",
    "shortDescription": "Dhow Cruise – Marina in Dubai.",
    "price": {
      "priceType": "from",
      "amountAED": 74,
      "priceNote": "per person"
    }
  },
  {
    "slug": "desert-safari-with-bbq-dinner",
    "title": "Desert Safari with BBQ Dinner",
    "emirateSlug": "dubai",
    "category": "Desert",
    "shortDescription": "Desert Safari with BBQ Dinner in Dubai.",
    "price": {
      "priceType": "from",
      "amountAED": 74,
      "priceNote": "per person"
    }
  },
  {
    "slug": "desert-safari-with-bbq-dinner-premium-sic",
    "title": "Desert Safari with BBQ Dinner",
    "emirateSlug": "dubai",
    "category": "Desert",
    "shortDescription": "Desert Safari with BBQ Dinner in Dubai.",
    "price": {
      "priceType": "from",
      "amountAED": 135,
      "priceNote": "per person"
    }
  },
  {
    "slug": "jet-ski-experience-dubai-harbour-60-minutes",
    "title": "Jet Ski Experience Dubai Harbour - 60 Minutes",
    "emirateSlug": "dubai",
    "category": "Water",
    "shortDescription": "Jet Ski Experience Dubai Harbour - 60 Minutes in Dubai.",
    "price": {
      "priceType": "from",
      "amountAED": 199,
      "priceNote": "per person"
    }
  },
  {
    "slug": "kayaking",
    "title": "Kayaking",
    "emirateSlug": "dubai",
    "category": "Water",
    "shortDescription": "Kayaking in Dubai.",
    "price": {
      "priceType": "from",
      "amountAED": 44,
      "priceNote": "per person"
    }
  },
  {
    "slug": "helicopter-tour-dubai",
    "title": "Helicopter Tour Dubai",
    "emirateSlug": "dubai",
    "category": "Adventure",
    "shortDescription": "Helicopter Tour Dubai in Dubai.",
    "price": {
      "priceType": "from",
      "amountAED": 635,
      "priceNote": "per person"
    }
  },
  {
    "slug": "hot-air-balloon-flights-exotic-sunrise",
    "title": "Hot Air Balloon Flights -Exotic Sunrise",
    "emirateSlug": "dubai",
    "category": "Desert",
    "shortDescription": "Hot Air Balloon Flights -Exotic Sunrise in Dubai.",
    "price": {
      "priceType": "from",
      "amountAED": 685,
      "priceNote": "per person"
    }
  },
  {
    "slug": "abu-dhabi-city-tour-full-day-sic",
    "title": "Abu Dhabi City Tour - Full Day - SIC",
    "emirateSlug": "abu-dhabi",
    "category": "Culture",
    "shortDescription": "Abu Dhabi City Tour - Full Day - SIC in Abu Dhabi.",
    "price": {
      "priceType": "from",
      "amountAED": 114,
      "priceNote": "per person"
    }
  },
  {
    "slug": "desert-safari-with-bbq-dinner-standard-sic",
    "title": "Desert Safari with BBQ Dinner",
    "emirateSlug": "abu-dhabi",
    "category": "Desert",
    "shortDescription": "Desert Safari with BBQ Dinner in Abu Dhabi.",
    "price": {
      "priceType": "from",
      "amountAED": 70,
      "priceNote": "per person"
    }
  },
  {
    "slug": "desert-safari-with-bbq-dinner-premium-sic-13",
    "title": "Desert Safari with BBQ Dinner",
    "emirateSlug": "abu-dhabi",
    "category": "Desert",
    "shortDescription": "Desert Safari with BBQ Dinner in Abu Dhabi.",
    "price": {
      "priceType": "from",
      "amountAED": 185,
      "priceNote": "per person"
    }
  },
  {
    "slug": "yellow-boats",
    "title": "Yellow Boats",
    "emirateSlug": "abu-dhabi",
    "category": "Attractions",
    "shortDescription": "Yellow Boats in Abu Dhabi.",
    "price": {
      "priceType": "from",
      "amountAED": 157,
      "priceNote": "per person"
    }
  },
  {
    "slug": "jet-ski-experience-in-abu-dhabi",
    "title": "Jet ski Experience in Abu Dhabi",
    "emirateSlug": "abu-dhabi",
    "category": "Water",
    "shortDescription": "Jet ski Experience in Abu Dhabi in Abu Dhabi.",
    "price": {
      "priceType": "from",
      "amountAED": 180,
      "priceNote": "per person"
    }
  },
  {
    "slug": "rose-royale-mega-yacht-dinner-cruise",
    "title": "Rose Royale Mega Yacht Dinner Cruise",
    "emirateSlug": "abu-dhabi",
    "category": "Water",
    "shortDescription": "Rose Royale Mega Yacht Dinner Cruise in Abu Dhabi.",
    "price": {
      "priceType": "from",
      "amountAED": 265,
      "priceNote": "per person"
    }
  },
  {
    "slug": "kayaking-experience-in-abu-dhabi",
    "title": "Kayaking Experience in Abu Dhabi",
    "emirateSlug": "dubai",
    "category": "Water",
    "shortDescription": "Kayaking Experience in Abu Dhabi in Dubai.",
    "price": {
      "priceType": "from",
      "amountAED": 72,
      "priceNote": "per person"
    }
  },
  {
    "slug": "donut-ride-abu-dhabi-15min",
    "title": "Donut Ride Abu Dhabi 15min",
    "emirateSlug": "abu-dhabi",
    "category": "Attractions",
    "shortDescription": "Donut Ride Abu Dhabi 15min in Abu Dhabi.",
    "price": {
      "priceType": "from",
      "amountAED": 85,
      "priceNote": "per person"
    }
  },
  {
    "slug": "banana-boat-abu-dhabi",
    "title": "Banana Boat Abu Dhabi",
    "emirateSlug": "abu-dhabi",
    "category": "Attractions",
    "shortDescription": "Banana Boat Abu Dhabi in Abu Dhabi.",
    "price": {
      "priceType": "from",
      "amountAED": 85,
      "priceNote": "per person"
    }
  },
  {
    "slug": "jet-ski-abu-dhabi-corniche-30-min",
    "title": "Jet Ski Abu Dhabi Corniche 30 min",
    "emirateSlug": "abu-dhabi",
    "category": "Water",
    "shortDescription": "Jet Ski Abu Dhabi Corniche 30 min in Abu Dhabi.",
    "price": {
      "priceType": "from",
      "amountAED": 178,
      "priceNote": "per person"
    }
  },
  {
    "slug": "desert-safari-with-dinner-in-ras-al-khaimah",
    "title": "Desert Safari with Dinner In Ras Al Khaimah",
    "emirateSlug": "ras-al-khaimah",
    "category": "Desert",
    "shortDescription": "Desert Safari with Dinner In Ras Al Khaimah in Ras Al Khaimah.",
    "price": {
      "priceType": "from",
      "amountAED": 140,
      "priceNote": "per person"
    }
  },
  {
    "slug": "hot-air-balloon-ras-al-khaimah",
    "title": "HOT AIR BALLOON RAS AL KHAIMAH",
    "emirateSlug": "ras-al-khaimah",
    "category": "Desert",
    "shortDescription": "HOT AIR BALLOON RAS AL KHAIMAH in Ras Al Khaimah.",
    "price": {
      "priceType": "from",
      "amountAED": 1150,
      "priceNote": "per person"
    }
  },
  {
    "slug": "g-force-aerobatic-flight",
    "title": "G-force Aerobatic Flight",
    "emirateSlug": "ras-al-khaimah",
    "category": "Attractions",
    "shortDescription": "G-force Aerobatic Flight in Ras Al Khaimah.",
    "price": {
      "priceType": "from",
      "amountAED": 4730,
      "priceNote": "per person"
    }
  },
  {
    "slug": "house-of-pearls",
    "title": "House of Pearls",
    "emirateSlug": "ras-al-khaimah",
    "category": "Attractions",
    "shortDescription": "House of Pearls in Ras Al Khaimah.",
    "price": {
      "priceType": "from",
      "amountAED": 210,
      "priceNote": "per person"
    }
  }
]
