// =====================================================
//  EDIT THIS FILE ONLY. This is where your shop details
//  and shoes live. Keep the commas and quotes as shown.
// =====================================================

const STORE = {
  name: "Prayash Collection(प्रयास कलेक्सन)",           // <- your shop name
  whatsapp: "9779843144746",            // <- WhatsApp number: country code + number, NO + or spaces (Nepal = 977)
  phone: "+977 9843144746",             // <- number shown to customers / used for Call button
  address: "NBTC Mall, Floor -1, Shop no: 2067, Kalanki-14, Kathmandu",
  hours: "Open daily 10:00 AM - 7:00 PM",
  facebook: "https://www.facebook.com/profile.php?id=61591727830972",
  tiktok: "https://www.tiktok.com/@prayashcollection",
  currency: "NPR"
};

// One block per shoe. Copy a block, paste it below, change the details.
// image: put the photo file in the "images" folder and write its name, e.g. "images/nike-air.jpg"
// If the image is missing, a placeholder is shown automatically.
// inStock: true or false (false shows "Sold out" and disables ordering)

const PRODUCTS = [
  {
    id: 1,
    name: "Classic Running Shoes",
    category: "Sports",
    price: 3500,
    sizes: [40, 41, 42, 43, 44],
    colors: ["Black", "White"],
    image: "images/shoe1.jpg",
    description: "Lightweight running shoes with cushioned sole for all-day comfort.",
    inStock: true
  },
  {
    id: 2,
    name: "Leather Formal Shoes",
    category: "Formal",
    price: 4800,
    sizes: [40, 41, 42, 43],
    colors: ["Black", "Brown"],
    image: "images/shoe2.jpg",
    description: "Genuine-look leather formal shoes for office and occasions.",
    inStock: true
  },
  {
    id: 3,
    name: "Casual Canvas Sneakers",
    category: "Casual",
    price: 2200,
    sizes: [38, 39, 40, 41, 42],
    colors: ["White", "Navy"],
    image: "images/shoe3.jpg",
    description: "Everyday canvas sneakers that go with anything.",
    inStock: true
  },
  {
    id: 4,
    name: "Women's Block Heels",
    category: "Women",
    price: 3000,
    sizes: [36, 37, 38, 39],
    colors: ["Beige", "Black"],
    image: "images/shoe4.jpg",
    description: "Comfortable block heels, easy to walk in for hours.",
    inStock: true
  },
  {
    id: 5,
    name: "Kids School Shoes",
    category: "Kids",
    price: 1800,
    sizes: [28, 29, 30, 31, 32, 33],
    colors: ["Black"],
    image: "images/shoe5.jpg",
    description: "Durable and comfortable school shoes for kids.",
    inStock: true
  },
  {
    id: 6,
    name: "Trekking Boots",
    category: "Sports",
    price: 5500,
    sizes: [41, 42, 43, 44, 45],
    colors: ["Brown", "Grey"],
    image: "images/shoe6.jpg",
    description: "Strong grip and ankle support for trails and hills.",
    inStock: false
  }
  // ...add the rest of your ~20 shoes here, one block each, separated by commas
];
