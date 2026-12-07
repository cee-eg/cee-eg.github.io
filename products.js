// Edit this file to add your real products.
// image: main photo (the mockup). hoverImage: shown on hover. gallery: extra photos in the product view.
// oldPrice: set it for a sale (shows a -% badge), or leave it null.

const STORE = {
  currency: "EGP",
  whatsapp: "200000000000", // your WhatsApp number with country code, no + or spaces (chat button only)
  orderEndpoint: "https://formsubmit.co/ajax/yousefmazika428@gmail.com", // where orders are sent (email form service URL). Empty = demo mode
};

const COLLECTIONS = [
  { id: "tshirts", name: "T-Shirts" },
  { id: "hoodies", name: "Hoodies" },
  { id: "sweatpants", name: "Sweatpants" },
];

const IMG = "assets/products/";

const PRODUCTS = [
  {
    id: 1,
    name: "Camo Lion Tee — Black",
    collection: "tshirts",
    price: 750, // placeholder price
    oldPrice: null,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black"],
    image: IMG + "tee-black-front.png?v=18",
    hoverImage: IMG + "tee-black-back.png?v=18",
    gallery: [IMG + "tee-black-front.png?v=18", IMG + "tee-black-back.png?v=18", IMG + "photo-2.jpg", IMG + "photo-3.jpg", IMG + "photo-5.jpg", IMG + "photo-6.jpg"],
  },
  {
    id: 2,
    name: "Camo Lion Tee — White",
    collection: "tshirts",
    price: 750, // placeholder price
    oldPrice: null,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["White"],
    image: IMG + "tee-white-front.png?v=18",
    hoverImage: IMG + "tee-white-back.png?v=18",
    gallery: [IMG + "tee-white-front.png?v=18", IMG + "tee-white-back.png?v=18", IMG + "tee-white-flat.jpg", IMG + "photo-7.jpg", IMG + "photo-4.jpg"],
  },
  {
    id: 3,
    name: "Core Sweatpants — Black",
    collection: "sweatpants",
    price: 900, // placeholder price
    oldPrice: null,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black"],
    image: IMG + "pants-black.png?v=18",
    hoverImage: null,
    gallery: [IMG + "pants-black.png?v=18"],
  },
  {
    id: 4,
    name: "Core Sweatpants — Grey",
    collection: "sweatpants",
    price: 900, // placeholder price
    oldPrice: null,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Grey"],
    image: IMG + "pants-grey.png?v=22",
    hoverImage: null,
    gallery: [IMG + "pants-grey.png?v=22"],
  },
  {
    id: 5,
    name: "Core Hoodie — Black",
    collection: "hoodies",
    price: 1200, // placeholder price
    oldPrice: null,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black"],
    image: IMG + "hoodie-black.png?v=22",
    hoverImage: null,
    gallery: [IMG + "hoodie-black.png?v=22"],
  },
  {
    id: 6,
    name: "Core Hoodie — Grey",
    collection: "hoodies",
    price: 1200, // placeholder price
    oldPrice: null,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Grey"],
    image: IMG + "hoodie-grey.png?v=22",
    hoverImage: null,
    gallery: [IMG + "hoodie-grey.png?v=22"],
  },
];

