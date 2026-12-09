const spaces = [
  {
    "id": "1",
    "name": "Shoreline Study Loft",
    "area": "Stanley",
    "price": 85,
    "location": "El Geish Road, near Stanley Bridge",
    "description": "A bright upstairs workspace with wide desks, sea-facing windows, and a quiet zone for individual study.",
    "alt": "Shared desks in a bright workspace with broad windows",
    "amenities": [
      "Wi-Fi",
      "Power outlets",
      "Quiet zone"
    ],
    "photo": "assets/shoreline.jpg"
  },
  {
    "id": "2",
    "name": "The Reading Margin",
    "area": "Shatby",
    "price": 55,
    "location": "Port Said Street, near the university campus",
    "description": "A small reading room with individual desks and shelves along the walls. It is a short walk from the university campus.",
    "alt": "Tall library shelves surrounding a reading area",
    "amenities": [
      "Wi-Fi",
      "Task lighting",
      "Quiet zone"
    ],
    "photo": "assets/margin.jpg"
  },
  {
    "id": "3",
    "name": "Tramline Project Room",
    "area": "Smouha",
    "price": 120,
    "location": "Fawzy Moaz Street, near Sidi Gaber Station",
    "description": "A private room for up to six students with a whiteboard and a large table for group assignments and presentation practice.",
    "alt": "Long tables and chairs in a modern workspace",
    "amenities": [
      "Wi-Fi",
      "Whiteboard",
      "Group seating"
    ],
    "photo": "assets/tramline.jpg"
  },
  {
    "id": "4",
    "name": "Courtyard Study Room",
    "area": "Smouha",
    "price": 70,
    "location": "Victor Emanuel Square, near Green Plaza",
    "description": "A relaxed study room with a shared table and bench seating for solo work or a session with a classmate.",
    "alt": "Students gathered around a shared work table",
    "amenities": [
      "Wi-Fi",
      "Power outlets",
      "Group seating"
    ],
    "photo": "assets/courtyard.jpg"
  }
];

spaces.push({
  "id": "5",
  "name": "Gleem Desk House",
  "area": "Gleem",
  "price": 65,
  "location": "Ahmed Yehia Street",
  "description": "Individual desks for revision between lectures.",
  "photo": "assets/margin.jpg",
  "alt": "Individual desks for revision between lectures.",
  "amenities": [
    "Wi-Fi",
    "Power outlets",
    "Quiet zone"
  ]
});

spaces.push({
  "id": "6",
  "name": "Canal View Commons",
  "area": "Moharram Bey",
  "price": 90,
  "location": "Canal Mahmoudia Road",
  "description": "A shared workspace with broad tables for engineering drawings.",
  "photo": "assets/courtyard.jpg",
  "alt": "A shared workspace with broad tables for engineering drawings.",
  "amenities": [
    "Wi-Fi",
    "Power outlets",
    "Group seating"
  ]
});

spaces.push({
  "id": "7",
  "name": "Mandara Workshop",
  "area": "Mandara",
  "price": 100,
  "location": "Malak Hefni Street",
  "description": "A bright project room for teams preparing presentations.",
  "photo": "assets/tramline.jpg",
  "alt": "A bright project room for teams preparing presentations.",
  "amenities": [
    "Wi-Fi",
    "Power outlets",
    "Quiet zone"
  ]
});

spaces.push({
  "id": "8",
  "name": "San Stefano Desk Club",
  "area": "San Stefano",
  "price": 95,
  "location": "El Geish Road",
  "description": "Window seats with outlets for long laptop sessions.",
  "photo": "assets/shoreline.jpg",
  "alt": "Window seats with outlets for long laptop sessions.",
  "amenities": [
    "Wi-Fi",
    "Power outlets",
    "Group seating"
  ]
});

spaces.push({
  "id": "9",
  "name": "Ibrahimia Bookroom",
  "area": "Ibrahimia",
  "price": 50,
  "location": "Omar Lotfy Street",
  "description": "A compact reading room close to the tram stop.",
  "photo": "assets/margin.jpg",
  "alt": "A compact reading room close to the tram stop.",
  "amenities": [
    "Wi-Fi",
    "Power outlets",
    "Quiet zone"
  ]
});

spaces.push({
  "id": "10",
  "name": "Bolkly Study Hall",
  "area": "Bolkly",
  "price": 75,
  "location": "Mostafa Kamel Street",
  "description": "Spacious shared tables and adjustable task lighting.",
  "photo": "assets/hero.jpg",
  "alt": "Spacious shared tables and adjustable task lighting.",
  "amenities": [
    "Wi-Fi",
    "Power outlets",
    "Group seating"
  ]
});

const sampleSlots = [
  { dayOffset: 1, hour: 10 },
  { dayOffset: 1, hour: 12 },
  { dayOffset: 1, hour: 15 },
  { dayOffset: 2, hour: 11 },
  { dayOffset: 2, hour: 14 },
  { dayOffset: 3, hour: 16 }
];

module.exports = { spaces, sampleSlots };
